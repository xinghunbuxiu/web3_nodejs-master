'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14,
  p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27,
  p28, p29, p30, p31, p32, p33, p34, p35, p36, p37, p38, p39, p40,
  p41, p42,
} = require('../Ecc/points');

const FIELD = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
const TABLES = [
  p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14,
  p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27,
  p28, p29, p30, p31, p32, p33, p34, p35, p36, p37, p38, p39, p40,
  p41, p42,
];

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

function double(point) {
  const slope = mod(3n * point.x * point.x * inverse(2n * point.y));
  const x = mod(slope * slope - 2n * point.x);
  return { x, y: mod(slope * (point.x - x) - point.y) };
}

function samePoint(left, right) {
  return left.x === right.x && left.y === right.y;
}

test('43 public tables are successive doublings of the same 64-entry comb table', () => {
  assert.equal(TABLES.length, 43);
  assert.equal(p0.length, 65, 'p0 carries one trailing offset metadata point');
  for (let layer = 1; layer < TABLES.length; layer += 1) {
    assert.equal(TABLES[layer].length, 64, `p${layer} must contain 64 lookup points`);
  }

  let layerPoints = p0.slice(0, 64);
  for (let layer = 0; layer < TABLES.length; layer += 1) {
    assert.equal(layerPoints.length, 64);
    for (let index = 0; index < 64; index += 1) {
      assert.ok(
        samePoint(layerPoints[index], TABLES[layer][index]),
        `table p${layer} lookup[${index}] must equal 2^${layer} * p0[${index}]`,
      );
    }
    layerPoints = layerPoints.map(double);
  }
});

test('the 65th p0 entry is offset metadata, not a 65th comb lookup slot', () => {
  const offset = p0[64];
  assert.deepEqual(offset, {
    x: 0xed7f09d8fb9f0df7fc51b55e13da851bcdcd506796322f62e74698ce8f409c33n,
    y: 0xffd05c4f59a95bc30e8cc21d13daf523d908d1db039e72ed0072efdd042da5b7n,
  });
});
