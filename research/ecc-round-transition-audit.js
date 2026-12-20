'use strict';

// Diagnostic: recover Comb digits from the complete sequence of exact
// intermediate curve points. This is deliberately NOT an endpoint-only attack.
const { add, mul, N } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

function negate(point) {
  return point === null ? null : { x: point.x, y: (require('./ecc-coordinate-leakage-audit').P - point.y) % require('./ecc-coordinate-leakage-audit').P };
}
function subtract(a, b) { return add(a, negate(b)); }
function key(point) { return point === null ? 'O' : point.x.toString(16) + ':' + point.y.toString(16); }

const lookup = new Map(p0.slice(0, 64).map((point, digit) => [key(point), digit]));

function recoverFromFullTrace(points) {
  if (!Array.isArray(points) || points.length !== 43 || points.some(point => !point || typeof point.x !== 'bigint' || typeof point.y !== 'bigint')) {
    throw new Error('points must contain 43 exact affine curve points');
  }
  const roundDigits = [];
  for (let round = 0; round < 43; round++) {
    const previous = round === 0 ? null : points[round - 1];
    const delta = subtract(points[round], add(previous, previous));
    const digit = lookup.get(key(delta));
    if (digit === undefined) throw new Error('round transition is not one of the 64 Comb table points');
    roundDigits.push(digit);
  }
  const rowDigits = Array(43);
  for (let round = 0; round < 43; round++) rowDigits[42 - round] = roundDigits[round];
  let scalar = 0n;
  for (let row = 0; row < 43; row++) {
    for (let column = 0; column < 6; column++) {
      if ((rowDigits[row] >> column) & 1) scalar |= 1n << BigInt(row + 43 * column);
    }
  }
  if (scalar <= 0n || scalar >= N) throw new Error('recovered scalar outside subgroup range');
  return { scalar, roundDigits, rowDigits };
}

function audit({ seedScalar = '0x123456789abcdef123456789abcdef' } = {}) {
  const scalar = BigInt(seedScalar);
  if (scalar <= 0n || scalar >= N) throw new Error('seedScalar must be in [1,N-1]');
  const forward = buildTrajectory(scalarDigits(scalar));
  const recovered = recoverFromFullTrace(forward.points);
  if (recovered.scalar !== scalar || mul(recovered.scalar).x !== forward.finalPoint.x ||
      mul(recovered.scalar).y !== forward.finalPoint.y) {
    throw new Error('full-trace recovery failed independent scalar multiplication');
  }
  return {
    curve: 'secp256k1',
    intermediatePointCount: forward.points.length,
    recoveredTransitionCount: recovered.roundDigits.length,
    recoveredScalarMatches: recovered.scalar === scalar,
    finalPublicPointVerified: true,
    inputRequirement: 'all 43 exact intermediate affine points in source order, plus the public 64-entry Comb table',
    interpretation: 'The difference R_i - 2*R_(i-1) is exactly one of 64 table points, revealing that round digit. This demonstrates leakage from a complete internal trace only; a final public point alone does not supply these intermediate points.'
  };
}

if (require.main === module) {
  let input = {};
  try { input = JSON.parse(require('node:fs').readFileSync(0, 'utf8') || '{}'); } catch {}
  process.stdout.write(JSON.stringify(audit(input), null, 2) + '\\n');
}
module.exports = { recoverFromFullTrace, audit };
