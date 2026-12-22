'use strict';
// Reproduce the exact public-point geometry paths in Ecc/eth.js without exposing or
// searching for a scalar. A deterministic synthetic scalar is used only as a fixture.
const fs = require('node:fs');
const crypto = require('node:crypto');
const { add, mul, N, P } = require('./ecc-coordinate-leakage-audit');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');
const WIDTH = 6, ROUNDS = 43;

function extractArray(source, declaration) {
  const match = source.match(new RegExp('(?:const|let|var)\\s+' + declaration + '\\s*=\\s*\\['));
  if (!match) throw new Error('missing array declaration: ' + declaration);
  const start = match.index + match[0].length - 1;
  let depth = 0, quote = null, escaped = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (quote) { if (escaped) escaped = false; else if (ch === '\\') escaped = true; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '[') depth++;
    if (ch === ']') { depth--; if (depth === 0) return source.slice(start, i + 1); }
  }
  throw new Error('unterminated array: ' + declaration);
}
function parsePoints(arrayText) {
  return [...arrayText.matchAll(/x:\s*BigInt\(["'](0x[0-9a-f]+)["']\)\s*,\s*y:\s*BigInt\(["'](0x[0-9a-f]+)["']\)/gi)]
    .map(m => ({ x: BigInt(m[1]), y: BigInt(m[2]) }));
}
function makeScalar(seed) {
  const digest = crypto.createHash('sha256').update(String(seed) + ':eth-source-provenance-fixture-v1').digest('hex');
  let state = BigInt('0x' + digest) || 1n;
  const mask = (1n << 256n) - 1n;
  while (true) {
    state ^= state << 13n; state &= mask;
    state ^= state >> 7n;
    state ^= state << 17n; state &= mask;
    if (state > 0n && state < N) return state;
  }
}
function sourceDigits(scalar) {
  // Literal reproduction of eth.js: top=257, d=43, six bits appended
  // from high j to low j. Do not reverse this sequence or substitute the
  // separate research helper's digit convention.
  const d = Math.ceil(256 / WIDTH);
  const fullComb = d * WIDTH;
  const words = [];
  let x = scalar;
  for (let i = 0; i < Math.ceil(fullComb / 32); i++) {
    words.push(Number(x & 0xffffffffn));
    x >>= 32n;
  }
  const top = fullComb - 1;
  const out = [];
  for (let i = 0; i < d; i++) {
    let secretIndex = 0;
    for (let j = top - i; j >= 0; j -= d) {
      const secretBit = (words[j >>> 5] >>> (j & 0x1f));
      secretIndex ^= secretBit >>> 1;
      secretIndex <<= 1;
      secretIndex ^= secretBit;
    }
    out.push(secretIndex);
  }
  return out;
}
function sourceCombTrajectory(digits, table) {
  let point = null;
  const points = [];
  for (let i = 0; i < ROUNDS; i++) {
    point = add(point, point);
    point = add(point, table[digits[i]]);
    points.push(point);
  }
  return { points, preOffsetPoint: point, finalPoint: add(point, table[64]) };
}
const neg = q => q ? ({ x: q.x, y: (P - q.y) % P }) : null;
const eq = (a,b) => (!a || !b) ? a === b : a.x === b.x && a.y === b.y;
function buildPnDecomposition(preOffsetPoint, digits, table) {
  let residual = preOffsetPoint;
  const displaySequence = [];
  const residualStates = [residual];
  const summands = [];
  for (let i = 1; i < 43; i++) {
    const tableIndex = digits[43 - i];
    const term = mul(1n << BigInt(i - 1), table[tableIndex]);
    displaySequence.push({ role: 'residual-before-subtraction', round: i, point: residual });
    displaySequence.push({ role: 'summand-removed', round: i, tableIndex, point: term });
    summands.push(term);
    residual = add(residual, neg(term));
    residualStates.push(residual);
  }
  displaySequence.push({ role: 'final-residual', round: 42, point: residual });
  const expectedResidual = mul(1n << 42n, table[digits[0]]);
  if (!eq(residual, expectedResidual)) throw new Error('decomposition residual identity failed');
  let reconstructed = residual;
  for (const term of summands) reconstructed = add(reconstructed, term);
  if (!eq(reconstructed, preOffsetPoint)) throw new Error('summand reconstruction failed');
  return { displaySequence, residualStates, summands, finalResidual: residual };
}
function audit({ seed = '20261222' } = {}) {
  const eth = fs.readFileSync('Ecc/eth.js', 'utf8');
  const pointsSource = fs.readFileSync('Ecc/points.js', 'utf8');
  const ethTable = parsePoints(extractArray(eth, 'lookTables'));
  const p0 = parsePoints(extractArray(pointsSource, 'p0'));
  if (ethTable.length !== 65 || p0.length !== 65) throw new Error('expected 65 entries in both source tables');
  const tableMismatch = ethTable.findIndex((p,i) => !eq(p,p0[i]));
  if (tableMismatch !== -1) throw new Error('eth.js lookTables differs from points.js p0 at index ' + tableMismatch);

  const scalar = makeScalar(seed);
  const digits = sourceDigits(scalar);
  if (digits.length !== 43 || digits.some(d => !Number.isInteger(d) || d < 0 || d >= 64)) throw new Error('source produced invalid 6-bit lookup indices');
  const trajectory = sourceCombTrajectory(digits, p0);
  if (!eq(trajectory.finalPoint, mul(scalar))) throw new Error('literal eth.js comb plus offset does not equal independent scalar multiplication');
  const legacy = buildTrajectory(scalarDigits(scalar));
  const legacyStateMatches = trajectory.points.reduce((n,p,i)=>n+(eq(p,legacy.points[i])?1:0),0);
  const legacyFinalMatches = eq(trajectory.finalPoint,legacy.finalPoint);
  let crosscheckMatches=0, crosscheckStates=0, fullyMatchingFixtures=0;
  const crosscheckSamples=32;
  for(let i=0;i<crosscheckSamples;i++){
    const fixtureScalar=makeScalar(String(seed)+':legacy-crosscheck:'+i);
    const sourceFixture=sourceCombTrajectory(sourceDigits(fixtureScalar),p0);
    const legacyFixture=buildTrajectory(scalarDigits(fixtureScalar));
    if(!eq(sourceFixture.finalPoint,mul(fixtureScalar))||!eq(legacyFixture.finalPoint,mul(fixtureScalar))) throw new Error('crosscheck fixture final-point validation failed at sample '+i);
    const matches=sourceFixture.points.reduce((n,p,j)=>n+(eq(p,legacyFixture.points[j])?1:0),0);
    crosscheckMatches+=matches;crosscheckStates+=ROUNDS;
    if(matches===ROUNDS)fullyMatchingFixtures++;
  }
  const decomposition = buildPnDecomposition(trajectory.preOffsetPoint, digits, p0);
  if (decomposition.displaySequence.length !== 85 || decomposition.residualStates.length !== 43 || decomposition.summands.length !== 42) {
    throw new Error('unexpected PnPoints decomposition cardinality');
  }
  return {
    sourceFiles: ['Ecc/eth.js', 'Ecc/points.js', 'research/ecc-trajectory-scale-audit.js'],
    curve: 'secp256k1',
    seed: String(seed),
    scalarPolicy: 'deterministic synthetic fixture; scalar is intentionally omitted from the report',
    sourceTable: { ethLookTablesEntries: ethTable.length, pointsP0Entries: p0.length, exactEntrywiseMatch: true },
    comb: { rounds: ROUNDS, width: WIDTH, sourceDigitExtraction: 'literal eth.js high-to-low bit assembly', intermediateRStates: trajectory.points.length, offsetPointMatchesIndependentScalarMultiplication: true },
    legacyTrajectoryComparison: { singleFixtureMatchingIntermediateStates: legacyStateMatches, singleFixtureTotalIntermediateStates: ROUNDS, sameFinalPoint: legacyFinalMatches, independentFixtures: crosscheckSamples, crosscheckMatchingIntermediateStates: crosscheckMatches, crosscheckTotalIntermediateStates: crosscheckStates, fullyMatchingFixtures, interpretation: legacyStateMatches===ROUNDS ? 'Prior research helper reproduces every original intermediate state.' : 'Prior research helper reaches the same final public point but does not reproduce every original intermediate state; prior geometric results must be treated as synthetic/alternate-state evidence until rerun on source-faithful states.' },
    decomposition: {
      sourcePnPointsEntries: decomposition.displaySequence.length,
      residualStateCount: decomposition.residualStates.length,
      removedSummandCount: decomposition.summands.length,
      finalResidualEqualsLastCombDigitTimes2Pow42: true,
      summandsPlusResidualReconstructPreOffsetPoint: true,
      interpretation: 'The original sketch2 polyline connects alternating residual points and removed summand points. That is the source display sequence, not a 43-vertex continuous R trajectory.'
    },
    combTrajectory: trajectory.points.map((p,i) => ({ round: i + 1, x: p.x.toString(16), y: p.y.toString(16) })),
    pnDisplaySequence: decomposition.displaySequence.map((v,i) => ({
      index: i, role: v.role, round: v.round,
      ...(v.tableIndex === undefined ? {} : { tableIndex: v.tableIndex }),
      x: v.point.x.toString(16), y: v.point.y.toString(16)
    })),
    residualStates: decomposition.residualStates.map((p,i) => ({ step: i, x: p.x.toString(16), y: p.y.toString(16) })),
    removedSummands: decomposition.summands.map((p,i) => ({ term: i + 1, x: p.x.toString(16), y: p.y.toString(16) }))
  };
}
if (require.main === module) {
  let input = {}; try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch {}
  const report = audit(input);
  fs.mkdirSync('artifacts/ecc-source-trajectory-provenance', { recursive: true });
  fs.writeFileSync('artifacts/ecc-source-trajectory-provenance/source-provenance.json', JSON.stringify(report, null, 2) + '\n');
  const compact = { ...report }; delete compact.combTrajectory; delete compact.pnDisplaySequence; delete compact.residualStates; delete compact.removedSummands;
  process.stdout.write(JSON.stringify(compact, null, 2) + '\n');
}
module.exports = { audit, sourceDigits, buildPnDecomposition };
