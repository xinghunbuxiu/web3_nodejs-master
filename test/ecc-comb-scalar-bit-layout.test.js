'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { p0 } = require('../Ecc/points');

const FIELD = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const ORDER = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
const GENERATOR = p0[0];
const OFFSET = p0[64];

function mod(value) {
  return ((value % FIELD) + FIELD) % FIELD;
}

function inverse(value) {
  let a = mod(value);
  let b = FIELD;
  let x = 1n;
  let y = 0n;
  while (b !== 0n) {
    const quotient = a / b;
    [a, b] = [b, a - quotient * b];
    [x, y] = [y, x - quotient * y];
  }
  assert.equal(a, 1n, 'field denominator must be invertible');
  return mod(x);
}

function add(left, right) {
  if (left === null) return right;
  if (right === null) return left;
  if (left.x === right.x && mod(left.y + right.y) === 0n) return null;

  const slope = left.x === right.x
    ? mod(3n * left.x * left.x * inverse(2n * left.y))
    : mod((right.y - left.y) * inverse(right.x - left.x));
  const x = mod(slope * slope - left.x - right.x);
  return { x, y: mod(slope * (left.x - x) - left.y) };
}

function scalarMultiply(scalar, point) {
  let result = null;
  let addend = point;
  let remaining = scalar;
  while (remaining > 0n) {
    if ((remaining & 1n) !== 0n) result = add(result, addend);
    addend = add(addend, addend);
    remaining >>= 1n;
  }
  return result;
}

function lookupIndexFromScalar(scalar, round) {
  const words = Array.from({ length: 9 }, (_, index) => (
    Number((scalar >> BigInt(index * 32)) & 0xffffffffn)
  ));
  let lookupIndex = 0;

  for (let bitPosition = 257 - round; bitPosition >= 0; bitPosition -= 43) {
    const secretBit = words[bitPosition >>> 5] >>> (bitPosition & 0x1f);
    lookupIndex ^= secretBit >>> 1;
    lookupIndex <<= 1;
    lookupIndex ^= secretBit;
  }

  let expectedIndex = 0;
  for (let bit = 0; bit < 6; bit += 1) {
    const scalarBit = Number((scalar >> BigInt(42 - round + 43 * bit)) & 1n);
    expectedIndex |= scalarBit << bit;
  }
  assert.equal(lookupIndex, expectedIndex, `lookup index bit order in round ${round}`);
  return lookupIndex;
}

function combMultiply(scalar) {
  let result = null;

  for (let round = 0; round < 43; round += 1) {
    const lookupIndex = lookupIndexFromScalar(scalar, round);
    assert.ok(lookupIndex >= 0 && lookupIndex < 64);
    result = add(add(result, result), p0[lookupIndex]);
  }

  return add(result, OFFSET);
}

function samePoint(left, right) {
  return left === null
    ? right === null
    : right !== null && left.x === right.x && left.y === right.y;
}

test('the public comb table reproduces independent secp256k1 scalar multiplication', () => {
  const scalars = [
    0n,
    1n,
    2n,
    3n,
    7n,
    123456789n,
    0x123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdefn,
    ORDER / 2n,
    ORDER - 1n,
  ];

  for (const scalar of scalars) {
    assert.ok(
      samePoint(combMultiply(scalar), scalarMultiply(scalar, GENERATOR)),
      `comb result must match independent multiplication for scalar 0x${scalar.toString(16)}`,
    );
  }
});
