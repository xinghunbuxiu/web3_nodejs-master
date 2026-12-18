'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { p0 } = require('../Ecc/points');

const FIELD = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;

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
  if (left.x === right.x && mod(left.y + right.y) === 0n) {
    return null;
  }

  const slope = left.x === right.x
    ? mod(3n * left.x * left.x * inverse(2n * left.y))
    : mod((right.y - left.y) * inverse(right.x - left.x));
  const x = mod(slope * slope - left.x - right.x);
  return { x, y: mod(slope * (left.x - x) - left.y) };
}

function negate(point) {
  return { x: point.x, y: mod(-point.y) };
}

function subtract(left, right) {
  return add(left, negate(right));
}

function samePoint(left, right) {
  return left !== null
    && right !== null
    && left.x === right.x
    && left.y === right.y;
}

function trailingZeroCount(value) {
  let count = 0;
  while ((value & 1) === 0) {
    value >>>= 1;
    count += 1;
  }
  return count;
}

test('the 64 lookup entries follow a six-increment binary-counter walk', () => {
  assert.equal(p0.length, 65);
  const lookup = p0.slice(0, 64);
  const basis = [0, 1, 2, 3, 4, 5].map((bit) => {
    const transition = 2 ** bit;
    return subtract(lookup[transition], lookup[transition - 1]);
  });

  assert.ok(samePoint(basis[0], lookup[0]), 'the first increment is G');
  assert.ok(
    samePoint(basis[1], negate(p0[64])),
    'the second increment is the negation of the stored offset',
  );

  let reconstructed = lookup[0];
  for (let index = 1; index < lookup.length; index += 1) {
    const increment = basis[trailingZeroCount(index)];
    const observedTransition = subtract(lookup[index], lookup[index - 1]);
    assert.ok(
      samePoint(observedTransition, increment),
      `lookup transition ${index} must add basis[${trailingZeroCount(index)}]`,
    );
    reconstructed = add(reconstructed, increment);
    assert.ok(
      samePoint(reconstructed, lookup[index]),
      `lookup[${index}] must match the accumulated transition sequence`,
    );
  }
});

test('all 64 lookup entries encode six scalar bits spaced 43 positions apart', () => {
  const lookup = p0.slice(0, 64);
  const combBasis = [lookup[0]];

  for (let bit = 1; bit < 6; bit += 1) {
    let point = combBasis[bit - 1];
    for (let step = 0; step < 43; step += 1) {
      point = add(point, point);
    }
    combBasis.push(point);
  }

  for (let index = 0; index < 64; index += 1) {
    let expected = lookup[0];
    for (let bit = 0; bit < 6; bit += 1) {
      if ((index & (1 << bit)) !== 0) {
        expected = add(expected, combBasis[bit]);
      }
    }
    assert.ok(
      samePoint(expected, lookup[index]),
      `lookup[${index}] must equal G plus its selected 43-spaced comb basis points`,
    );
  }

  assert.ok(
    samePoint(p0[64], subtract(lookup[0], combBasis[1])),
    'the stored offset must equal G - 2^43*G',
  );
});
