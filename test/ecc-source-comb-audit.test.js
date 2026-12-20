'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { p0 } = require('../Ecc/points');
const { add, mul, G, N } = require('../research/ecc-coordinate-leakage-audit');

const ROUNDS = 43;
const WIDTH = 6;
const pointEqual = (a, b) => a === null || b === null
  ? a === b
  : a.x === b.x && a.y === b.y;

function combLookupScalar(digit) {
  let scalar = 1n;
  for (let k = 0; k < WIDTH; k++) {
    if ((digit >> k) & 1) scalar += 1n << BigInt(ROUNDS * k);
  }
  return scalar;
}

function sourceIndex(scalar, round) {
  // Mirrors eth.js fromBigInteger(258, scalar): nine little-endian 32-bit words.
  let remaining = scalar;
  const K = Array(9).fill(0);
  for (let i = 0; i < K.length; i++) {
    K[i] = Number(remaining & 0xffffffffn);
    remaining >>= 32n;
  }
  let secretIndex = 0;
  for (let j = 257 - round; j >= 0; j -= ROUNDS) {
    const secretBit = K[j >>> 5] >>> (j & 0x1f);
    secretIndex ^= secretBit >>> 1;
    secretIndex <<= 1;
    secretIndex ^= secretBit;
  }
  return secretIndex;
}

function runSourceRounds(scalar) {
  let R = null;
  const trajectory = [];
  const indices = [];
  for (let round = 0; round < ROUNDS; round++) {
    const index = sourceIndex(scalar, round);
    indices.push(index);
    R = add(R, R);
    R = add(R, p0[index]);
    trajectory.push(R);
  }
  return { R, trajectory, indices };
}

test('all 64 original p0 lookup entries match the six-column comb expression', () => {
  assert.ok(p0.length >= 65, 'p0 must include 64 lookup points plus its offset');
  for (let digit = 0; digit < 64; digit++) {
    const expected = mul(combLookupScalar(digit));
    assert.ok(pointEqual(p0[digit], expected), `p0[${digit}] does not match comb scalar`);
  }
});

test('the original p0 offset cancels the fixed comb bias', () => {
  const bias = (1n << 43n) - 1n;
  assert.ok(pointEqual(p0[64], mul(N - bias)));
});

test('original 43-round bit extraction matches the interleaved scalar digits', () => {
  const samples = [
    1n,
    2n,
    0x123456789abcdefn,
    (1n << 255n) + 123456789n,
    N - 1n
  ];
  for (const scalar of samples) {
    const { indices } = runSourceRounds(scalar);
    for (let round = 0; round < ROUNDS; round++) {
      const row = ROUNDS - 1 - round;
      let expected = 0;
      for (let k = 0; k < WIDTH; k++) {
        expected |= Number((scalar >> BigInt(row + ROUNDS * k)) & 1n) << k;
      }
      assert.equal(indices[round], expected, `round ${round}, scalar ${scalar}`);
    }
  }
});

test('source-faithful 43-round double-plus-add plus offset equals scalar multiplication', () => {
  const samples = [
    1n,
    2n,
    0x123456789abcdefn,
    (1n << 255n) + 123456789n,
    N - 1n
  ];
  for (const scalar of samples) {
    const { R, trajectory } = runSourceRounds(scalar);
    assert.equal(trajectory.length, ROUNDS);
    assert.ok(pointEqual(add(R, p0[64]), mul(scalar)), `source comb mismatch for ${scalar}`);
  }
});

module.exports = { sourceIndex, runSourceRounds };
