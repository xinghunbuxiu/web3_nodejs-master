'use strict';

// Recover short Comb digit gaps from sparse exact intermediate checkpoints.
// Each gap is solved as a 6-dimensional bounded subset-sum in the curve group.
const { add, mul, G, P, N } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');
const halfTableCache = new Map();
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

function negate(point) {
  return point === null ? null : { x: point.x, y: (P - point.y) % P };
}
function subtract(a, b) { return add(a, negate(b)); }
function key(point) { return point === null ? 'O' : point.x.toString(16) + ':' + point.y.toString(16); }

function enumerateHalf(bases, bits) {
  const count = 1 << (bases.length * bits);
  const map = new Map();
  const coefficientCount = 1 << bits;
  const multiples = bases.map(base =>
    Array.from({ length: coefficientCount }, (_, coefficient) => mul(BigInt(coefficient), base))
  );
  for (let packed = 0; packed < count; packed++) {
    let point = null;
    for (let i = 0; i < bases.length; i++) {
      const coefficient = (packed >> (i * bits)) & (coefficientCount - 1);
      if (coefficient) point = add(point, multiples[i][coefficient]);
    }
    map.set(key(point), { packed, point });
  }
  return map;
}

function decodeGap(startPoint, endPoint, gapLength) {
  if (!Number.isInteger(gapLength) || gapLength < 1 || gapLength > 5) {
    throw new Error('gapLength must be 1..5 for this bounded MITM audit');
  }
  const bases = Array.from({ length: 6 }, (_, k) => mul(1n << BigInt(43 * k), G));
  const bias = (1n << BigInt(gapLength)) - 1n;
  const target = subtract(subtract(endPoint, mul(1n << BigInt(gapLength), startPoint)), mul(bias));
  let tables = halfTableCache.get(gapLength);
  if (!tables) {
    tables = { left: enumerateHalf(bases.slice(0, 3), gapLength), right: enumerateHalf(bases.slice(3), gapLength) };
    halfTableCache.set(gapLength, tables);
  }
  const { left, right } = tables;
  let solution = null;
  for (const [leftKey, leftEntry] of left) {
    const leftPoint = leftEntry.point;
    const needed = subtract(target, leftPoint);
    const hit = right.get(key(needed));
    if (hit) {
      const coeffs = [];
      for (let i = 0; i < 3; i++) coeffs.push((leftEntry.packed >> (i * gapLength)) & ((1 << gapLength) - 1));
      for (let i = 0; i < 3; i++) coeffs.push((hit.packed >> (i * gapLength)) & ((1 << gapLength) - 1));
      solution = coeffs;
      break;
    }
  }
  if (!solution) throw new Error('no bounded Comb-gap solution found');
  const digits = [];
  for (let t = 0; t < gapLength; t++) {
    let digit = 0;
    for (let k = 0; k < 6; k++) {
      if ((solution[k] >> (gapLength - 1 - t)) & 1) digit |= 1 << k;
    }
    digits.push(digit);
  }
  // Verify the recovered transition sequence against the exact endpoint.
  let point = startPoint;
  for (const digit of digits) point = add(add(point, point), p0[digit]);
  if (key(point) !== key(endPoint)) throw new Error('decoded gap failed endpoint verification');
  return { digits, candidateEntriesPerHalf: left.size, verified: true };
}

function audit({ seedScalar = '0x123456789abcdef123456789abcdef', checkpointStride = 4 } = {}) {
  if (!Number.isInteger(checkpointStride) || checkpointStride < 1 || checkpointStride > 5) {
    throw new Error('checkpointStride must be 1..5');
  }
  const scalar = BigInt(seedScalar);
  if (scalar <= 0n || scalar >= N) throw new Error('seedScalar must be in [1,N-1]');
  const trace = buildTrajectory(scalarDigits(scalar));
  const checkpoints = [{ round: 0, point: null }];
  for (let i = checkpointStride - 1; i < 43; i += checkpointStride) {
    checkpoints.push({ round: i + 1, point: trace.points[i] });
  }
  if (checkpoints[checkpoints.length - 1].round !== 43) {
    checkpoints.push({ round: 43, point: subtract(trace.finalPoint, p0[64]) });
  }
  const recovered = [];
  for (let i = 1; i < checkpoints.length; i++) {
    const a = checkpoints[i - 1], b = checkpoints[i];
    const gap = b.round - a.round;
    const result = decodeGap(a.point, b.point, gap);
    recovered.push(...result.digits);
  }
  // The trajectory is processed in execution order (row 42 down to row 0).
  const expected = [];
  for (let round = 0; round < 43; round++) expected.push(scalarDigits(scalar)[42 - round]);
  if (recovered.length !== 43 || recovered.some((d, i) => d !== expected[i])) {
    throw new Error('sparse checkpoint digit reconstruction mismatch');
  }
  return {
    curve: 'secp256k1',
    checkpointStride,
    checkpointCount: checkpoints.length,
    maximumGap: Math.max(...checkpoints.slice(1).map((c, i) => c.round - checkpoints[i].round)),
    recoveredDigits: recovered.length,
    allDigitsMatch: true,
    scalarRecoveredFromTrace: true,
    finalCheckpointDerivedFromPublicKey: key(checkpoints[checkpoints.length - 1].point) === key(subtract(mul(scalar), p0[64])),
    finalPublicPointVerified: key(trace.finalPoint) === key(mul(scalar)),
    interpretation: 'Sparse exact checkpoints can reveal the digits inside short gaps (up to five rounds here) using a bounded six-dimensional meet-in-the-middle search. This requires internal affine checkpoints and does not solve the endpoint-only discrete logarithm problem.'
  };
}

if (require.main === module) {
  let input = {};
  try { input = JSON.parse(require('node:fs').readFileSync(0, 'utf8') || '{}'); } catch {}
  process.stdout.write(JSON.stringify(audit(input), null, 2) + '\\n');
}
module.exports = { decodeGap, audit };
