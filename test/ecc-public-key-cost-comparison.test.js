'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { compare } = require('../research/toy-public-key-cost-comparison');

const curve = Object.freeze({ p: 17, a: 2, b: 2 });
const generator = Object.freeze({ x: 5, y: 1 });
const order = 19;
function mod(value, modulus) { return ((value % modulus) + modulus) % modulus; }
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b) { const q = Math.floor(a / b); [a,b] = [b,a-q*b]; [x,y] = [y,x-q*y]; }
  assert.equal(a, 1);
  return mod(x, modulus);
}
function add(left, right) {
  if (left === null) return right;
  if (right === null) return left;
  if (left.x === right.x && mod(left.y + right.y, curve.p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + curve.a) * inverse(2 * left.y, curve.p), curve.p)
    : mod((right.y - left.y) * inverse(right.x - left.x, curve.p), curve.p);
  const x = mod(slope * slope - left.x - right.x, curve.p);
  return { x, y: mod(slope * (left.x - x) - left.y, curve.p) };
}
function multiply(scalar, point) {
  let result = null, addend = point, n = scalar;
  while (n > 0) {
    if (n % 2) result = add(result, addend);
    addend = add(addend, addend);
    n = Math.floor(n / 2);
  }
  return result;
}
function makeBasis(widths) {
  let prefix = 0;
  return widths.map(width => {
    const point = multiply(2 ** prefix, generator);
    prefix += width;
    return point;
  });
}
const basisPoints = makeBasis([1, 1, 1, 1, 1, 1]);

test('public-only BSGS and six-limb MITM agree across every nonzero toy scalar', () => {
  for (let scalar = 1; scalar < order; scalar += 1) {
    const result = compare({ curve, generator, publicKey: multiply(scalar, generator), order, basisPoints, limbBits: 1 });
    assert.equal(result.sameRecoveredScalar, true);
    assert.equal(result.bsgs.recovered, true);
    assert.equal(result.sixLimbMitm.recovered, true);
    assert.equal(result.bsgs.babyTableEntries, 5);
    assert.equal(result.sixLimbMitm.tableUniqueEntries, 8);
    assert.equal(result.sixLimbMitm.tableEnumeratedEntries, 8);
    assert.equal(result.sixLimbMitm.searchEnumeratedEntries, 8);
    assert.equal(result.sixLimbMitm.totalEnumeratedEntries, 16);
    assert.equal(result.sixLimbMitm.tableSide, 'low');
    assert.equal(result.sixLimbMitm.tableBits, 3);
    assert.equal(result.sixLimbMitm.searchBits, 3);
    assert.match(result.interpretation, /Toy-only/);
  }
});

test('public-only BSGS and MITM agree when MITM stores the smaller asymmetric half', () => {
  const limbWidths = [2, 2, 2, 1, 1, 1];
  const result = compare({
    curve, generator, publicKey: multiply(18, generator), order,
    basisPoints: makeBasis(limbWidths), limbWidths,
  });
  assert.equal(result.sameRecoveredScalar, true);
  assert.equal(result.bsgs.recovered, true);
  assert.equal(result.sixLimbMitm.recovered, true);
  assert.equal(result.sixLimbMitm.tableSide, 'high');
  assert.equal(result.sixLimbMitm.tableBits, 3);
  assert.equal(result.sixLimbMitm.searchBits, 6);
  assert.equal(result.sixLimbMitm.tableEnumeratedEntries, 8);
  assert.equal(result.sixLimbMitm.searchEnumeratedEntries, 64);
  assert.equal(result.sixLimbMitm.totalEnumeratedEntries, 72);
});
