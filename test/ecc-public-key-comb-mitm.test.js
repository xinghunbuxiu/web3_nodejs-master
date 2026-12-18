'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const CANDIDATE = path.join(__dirname, '..', 'research', 'toy-comb-mitm.js');
const curve = Object.freeze({ p: 17, a: 2, b: 2 });
const generator = Object.freeze({ x: 5, y: 1 });
const order = 19;

function mod(value, modulus) { return ((value % modulus) + modulus) % modulus; }
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b) { const q = Math.floor(a / b); [a,b]=[b,a-q*b]; [x,y]=[y,x-q*y]; }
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
function run(publicKey, widths, basisPoints = makeBasis(widths)) {
  return spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({ curve, generator, publicKey, order, basisPoints, limbWidths: widths }),
    encoding: 'utf8', timeout: 3000, maxBuffer: 1024 * 1024,
  });
}

test('six-limb public-only MITM recovers every nonzero scalar with equal limbs', () => {
  const widths = [1, 1, 1, 1, 1, 1];
  for (let scalar = 1; scalar < order; scalar += 1) {
    const child = run(multiply(scalar, generator), widths);
    assert.equal(child.status, 0, child.stderr || 'MITM candidate failed');
    const result = JSON.parse(child.stdout);
    assert.equal(result.scalar, scalar);
    assert.equal(result.algorithm, 'six-limb-mitm');
    assert.equal(result.tableSide, 'low');
    assert.equal(result.tableEnumeratedEntries, 8);
    assert.equal(result.searchEnumeratedEntries, 8);
    assert.equal(result.totalEnumeratedEntries, 16);
  }
});

test('MITM stores the smaller high half for asymmetric limb widths', () => {
  const widths = [2, 2, 2, 1, 1, 1];
  for (let scalar = 1; scalar < order; scalar += 1) {
    const child = run(multiply(scalar, generator), widths);
    assert.equal(child.status, 0, child.stderr || 'MITM candidate failed');
    const result = JSON.parse(child.stdout);
    assert.equal(result.scalar, scalar);
    assert.equal(result.tableSide, 'high');
    assert.equal(result.tableBits, 3);
    assert.equal(result.searchBits, 6);
    assert.equal(result.tableEnumeratedEntries, 8);
    assert.equal(result.searchEnumeratedEntries, 64);
  }
});

test('MITM rejects a public basis point inconsistent with its limb weight', () => {
  const widths = [1, 1, 1, 1, 1, 1];
  const basis = makeBasis(widths);
  basis[2] = generator;
  const child = run(multiply(7, generator), widths, basis);
  assert.equal(child.status, 2);
  assert.match(child.stderr, /basis point does not match/);
});

test('MITM rejects singular curves', () => {
  const widths = [1, 1, 1, 1, 1, 1];
  const singular = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve: { p: 17, a: 0, b: 0 }, generator, publicKey: generator,
      order, basisPoints: makeBasis(widths), limbWidths: widths,
    }),
    encoding: 'utf8',
  });
  assert.equal(singular.status, 2);
  assert.match(singular.stderr, /singular curve/);
});

test('MITM rejects a generator with an incorrect declared subgroup order', () => {
  const widths = [1, 1, 1, 1, 1, 1];
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve, generator, publicKey: multiply(3, generator),
      order: 18, basisPoints: makeBasis(widths), limbWidths: widths,
    }),
    encoding: 'utf8',
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /generator is outside declared subgroup order/);
});

test('toy comb MITM refuses secp256k1-sized parameters', () => {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve: { p: Number.MAX_SAFE_INTEGER, a: 0, b: 7 },
      generator, publicKey: generator, order: 0xffffffffffffffff,
      basisPoints: makeBasis([1, 1, 1, 1, 1, 1]), limbWidths: [1, 1, 1, 1, 1, 1],
    }),
    encoding: 'utf8',
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /refuses large/);
});
