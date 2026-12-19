'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

// Matched Map-vs-Floyd Pollard-rho benchmark on E: y^2=x^3+x over F_800011.
// Both solvers receive identical Q points, walk partition, restart coefficients,
// and ECC-addition counters. This remains a small toy subgroup (prime order 200003).
const curve = { p: 800011n, a: 1n, b: 0n };
const G = { x: 645159n, y: 39812n };
const n = 200003;
let counters;

function mod(x) { return ((x % curve.p) + curve.p) % curve.p; }
function inv(x) {
  let a = mod(x), b = curve.p, u = 1n, v = 0n;
  while (b) { const q = a / b; [a, b] = [b, a - q * b]; [u, v] = [v, u - q * v]; }
  if (a !== 1n) throw new Error('non-invertible field element');
  return mod(u);
}
function add(P, Q) {
  if (counters) counters[counters.phase]++;
  if (P === null) return Q;
  if (Q === null) return P;
  if (P.x === Q.x && mod(P.y + Q.y) === 0n) return null;
  const slope = P.x === Q.x
    ? mod((3n * P.x * P.x + curve.a) * inv(2n * P.y))
    : mod((Q.y - P.y) * inv(Q.x - P.x));
  const x = mod(slope * slope - P.x - Q.x);
  return { x, y: mod(slope * (P.x - x) - P.y) };
}
function neg(P) { return P === null ? null : { x: P.x, y: mod(-P.y) }; }
function mul(k, P = G) {
  let R = null, A = P;
  while (k > 0) { if (k % 2) R = add(R, A); k = Math.floor(k / 2); if (k) A = add(A, A); }
  return R;
}
function key(P) { return P === null ? 'O' : P.x.toString() + ':' + P.y.toString(); }
function same(P, Q) { return key(P) === key(Q); }
function modN(x) { return ((x % n) + n) % n; }
function invN(x) {
  let a = modN(x), b = n, u = 1, v = 0;
  while (b) { const q = Math.floor(a / b); [a, b] = [b, a - q * b]; [u, v] = [v, u - q * v]; }
  if (a !== 1) throw new Error('non-invertible subgroup scalar');
  return modN(u);
}
function makeState(a, b, Q) { return { P: add(mul(a), mul(b, Q)), a, b }; }
function step(s, Q) {
  const part = s.P === null ? 0 : Number(s.P.x % 3n);
  if (part === 0) return { P: add(s.P, G), a: modN(s.a + 1), b: s.b };
  if (part === 1) return { P: add(s.P, s.P), a: modN(2 * s.a), b: modN(2 * s.b) };
  return { P: add(s.P, Q), a: s.a, b: modN(s.b + 1) };
}
function begin(Q) { counters = { phase: 'setup', setup: 0, search: 0, verify: 0 }; }
function verify(candidate, Q, memoryMetric, metricName, restart, iterations) {
  counters.phase = 'verify';
  assert.ok(same(mul(candidate), Q), 'candidate independently verifies against Q');
  return { scalar: candidate, setupOps: counters.setup, searchOps: counters.search,
    verifyOps: counters.verify, totalGroupOps: counters.setup + counters.search + counters.verify,
    memoryMetric, metricName, restarts: restart, iterations };
}
function initialCoefficients(restart) {
  return { a: (restart * 97 + 1) % n, b: (restart * 193 + 2) % n };
}
function solveMap(Q) {
  begin(Q);
  let peakEntries = 0;
  for (let restart = 0; restart < 200; restart++) {
    const { a: a0, b: b0 } = initialCoefficients(restart);
    let state = makeState(a0, b0, Q);
    counters.phase = 'search';
    const seen = new Map();
    for (let iteration = 0; iteration < 30000; iteration++) {
      const id = key(state.P), previous = seen.get(id);
      if (previous) {
        const denominator = modN(previous.b - state.b);
        peakEntries = Math.max(peakEntries, seen.size);
        if (denominator !== 0) {
          const candidate = modN((state.a - previous.a) * invN(denominator));
          return verify(candidate, Q, peakEntries, 'mapEntries', restart, iteration + 1);
        }
        break;
      }
      seen.set(id, { a: state.a, b: state.b });
      state = step(state, Q);
    }
    peakEntries = Math.max(peakEntries, seen.size);
    counters.phase = 'setup';
  }
  throw new Error('Map Pollard-rho restart/iteration limit reached');
}
function solveFloyd(Q) {
  begin(Q);
  for (let restart = 0; restart < 200; restart++) {
    const { a: a0, b: b0 } = initialCoefficients(restart);
    const initial = makeState(a0, b0, Q);
    counters.phase = 'search';
    let tortoise = step(initial, Q);
    let hare = step(step(initial, Q), Q);
    for (let iteration = 0; iteration < 30000; iteration++) {
      if (same(tortoise.P, hare.P)) {
        const denominator = modN(tortoise.b - hare.b);
        if (denominator !== 0) {
          const candidate = modN((hare.a - tortoise.a) * invN(denominator));
          return verify(candidate, Q, 3, 'pointStates', restart, iteration + 1);
        }
        break;
      }
      tortoise = step(tortoise, Q);
      hare = step(step(hare, Q), Q);
    }
    counters.phase = 'setup';
  }
  throw new Error('Floyd Pollard-rho restart/iteration limit reached');
}
function samples() {
  const boundary = [1, 2, 3, 7, 15, 31, 63, 64, 65, 127, 128, 129, 191, 255, 256, 300, 333, 336, 1023, 4095, 8191, 16383, 32767, 65535, 99999, 150000, 200002];
  let state = 20261220;
  function random32() {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return state >>> 0;
  }
  const random = new Set();
  while (random.size < 64) random.add(1 + (random32() % (n - 1)));
  return { boundary, random: [...random], scalars: [...new Set([...boundary, ...random])] };
}
function summarize(rows, metricName) {
  const sorted = rows.map(r => r.totalGroupOps).sort((a, b) => a - b);
  return {
    cases: rows.length,
    successRate: rows.length ? 1 : 0,
    meanTotalGroupOps: rows.reduce((s, r) => s + r.totalGroupOps, 0) / rows.length,
    medianTotalGroupOps: sorted[Math.floor(sorted.length / 2)],
    p95TotalGroupOps: sorted[Math.ceil(sorted.length * 0.95) - 1],
    meanSetupOps: rows.reduce((s, r) => s + r.setupOps, 0) / rows.length,
    meanSearchOps: rows.reduce((s, r) => s + r.searchOps, 0) / rows.length,
    meanVerifyOps: rows.reduce((s, r) => s + r.verifyOps, 0) / rows.length,
    maxMemoryMetric: Math.max(...rows.map(r => r.memoryMetric)),
    memoryMetric: metricName
  };
}

test('matched 200003-order toy subgroup: Map and Floyd Pollard-rho use identical public samples', () => {
  assert.ok(same(mul(n), null), '[n]G is identity');
  const { boundary, random, scalars } = samples();
  const mapRows = [], floydRows = [];
  for (const secret of scalars) {
    counters = { phase: 'setup', setup: 0, search: 0, verify: 0 };
    const Q = mul(secret); // Public-key construction excluded from both solver counters.
    const map = solveMap(Q);
    const floyd = solveFloyd(Q);
    assert.equal(map.scalar, secret, 'Map solver recovered wrong scalar');
    assert.equal(floyd.scalar, secret, 'Floyd solver recovered wrong scalar');
    assert.ok(same(mul(map.scalar), Q) && same(mul(floyd.scalar), Q));
    mapRows.push(map);
    floydRows.push(floyd);
  }
  const summary = {
    subgroupOrder: n,
    sampleCount: scalars.length,
    boundarySampleCount: boundary.length,
    deterministicRandomSampleCount: random.length,
    randomSeed: 20261220,
    identicalPublicSampleSet: true,
    map: summarize(mapRows, 'peak stored coefficient records in Map'),
    floyd: summarize(floydRows, 'three live point states (tortoise, hare, initial)'),
    comparison: {
      meanGroupOpsRatioFloydToMap:
        (floydRows.reduce((s, r) => s + r.totalGroupOps, 0) / floydRows.length) /
        (mapRows.reduce((s, r) => s + r.totalGroupOps, 0) / mapRows.length)
    }
  };
  console.log('MATCHED_POLLARD_RHO_200003_AUDIT=' + JSON.stringify(summary));
  assert.equal(mapRows.length, 91);
  assert.equal(floydRows.length, 91);
});
