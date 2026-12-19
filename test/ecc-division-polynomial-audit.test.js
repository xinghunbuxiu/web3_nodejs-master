'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  pointAdd,
  pointMultiply,
  xCoordinateMultiple,
} = require('../research/ecc-division-polynomial-audit');

const TOY = { a: 2n, b: 2n, p: 17n };
const TOY_G = { x: 5n, y: 1n };
const SECP = {
  a: 0n,
  b: 7n,
  p: 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,
};
const SECP_G = {
  x: 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
  y: 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,
};

test('division-polynomial x([m]P) agrees with ordinary multiplication on every nonzero toy subgroup point', () => {
  let point = null;
  const points = [];
  for (let scalar = 0; scalar < 19; scalar += 1) {
    points.push(point);
    point = pointAdd(point, TOY_G, TOY);
  }
  assert.equal(point, null);
  for (const p of points.slice(1)) {
    for (let scalar = 1; scalar <= 8; scalar += 1) {
      const expected = pointMultiply(BigInt(scalar), p, TOY);
      const actualX = xCoordinateMultiple(p, scalar, TOY);
      assert.equal(actualX, expected === null ? null : expected.x);
    }
  }
});

test('division polynomial vanishes when the multiple is the point at infinity', () => {
  assert.equal(pointMultiply(19n, TOY_G, TOY), null);
  assert.equal(xCoordinateMultiple(TOY_G, 19, TOY), null);
});

test('division-polynomial identities agree with secp256k1 point multiplication for public test points', () => {
  for (const scalar of [1n, 2n, 17n, 1234567n]) {
    const point = pointMultiply(scalar, SECP_G, SECP);
    for (const multiplier of [1, 2, 3, 5, 8, 12]) {
      const expected = pointMultiply(BigInt(multiplier), point, SECP);
      const actualX = xCoordinateMultiple(point, multiplier, SECP);
      assert.equal(actualX, expected === null ? null : expected.x);
    }
  }
});

test('x-coordinate identifies toy scalars only up to the sign pair d and n-d', () => {
  const order = 19n;
  const xByScalar = new Map();
  for (let scalar = 1n; scalar < order; scalar += 1n) {
    const point = pointMultiply(scalar, TOY_G, TOY);
    const x = point.x.toString();
    const pair = scalar < order - scalar
      ? [scalar, order - scalar]
      : [order - scalar, scalar];
    if (!xByScalar.has(x)) xByScalar.set(x, []);
    xByScalar.get(x).push(scalar);
    assert.equal(
      xCoordinateMultiple(TOY_G, Number(scalar), TOY),
      point.x
    );
    assert.equal(
      xCoordinateMultiple(TOY_G, Number(order - scalar), TOY),
      point.x
    );
    assert.deepEqual(pair, [scalar < order - scalar ? scalar : order - scalar,
      scalar < order - scalar ? order - scalar : scalar]);
  }
  assert.equal(xByScalar.size, 9);
  for (const scalars of xByScalar.values()) {
    assert.equal(scalars.length, 2);
    assert.equal(scalars[0] + scalars[1], order);
  }
});

test('division-polynomial audit handles the upper supported scalar index', () => {
  const expected = pointMultiply(64n, TOY_G, TOY);
  assert.equal(xCoordinateMultiple(TOY_G, 64, TOY), expected === null ? null : expected.x);
});

test('division-polynomial audit rejects unsupported scalar indices', () => {
  assert.throws(() => xCoordinateMultiple(TOY_G, 0, TOY), /scalar must be/);
  assert.throws(() => xCoordinateMultiple(TOY_G, 65, TOY), /scalar must be/);
});
