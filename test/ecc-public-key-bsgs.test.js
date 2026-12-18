'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const CANDIDATE = path.join(__dirname, '..', 'research', 'toy-public-key-bsgs.js');
const curve = Object.freeze({ p: 17, a: 2, b: 2 });
const generator = Object.freeze({ x: 5, y: 1 });
const order = 19;

function mod(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b !== 0) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [x, y] = [y, x - q * y];
  }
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
    if (n % 2 === 1) result = add(result, addend);
    addend = add(addend, addend);
    n = Math.floor(n / 2);
  }
  return result;
}
function run(publicKey) {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({ curve, generator, publicKey, order }),
    encoding: 'utf8',
    timeout: 3000,
    maxBuffer: 1024 * 1024,
  });
  assert.equal(child.status, 0, child.stderr || 'BSGS candidate failed');
  return JSON.parse(child.stdout);
}

test('BSGS recovers every nonzero scalar in the toy group using public inputs only', () => {
  for (let scalar = 1; scalar < order; scalar += 1) {
    const result = run(multiply(scalar, generator));
    assert.equal(result.scalar, scalar);
    assert.equal(result.algorithm, 'bsgs');
    assert.equal(result.babySteps, Math.ceil(Math.sqrt(order)));
    assert.ok(result.giantSteps <= Math.ceil(Math.sqrt(order)));
  }
});

test('BSGS returns zero for the identity public key', () => {
  const result = run(null);
  assert.equal(result.scalar, 0);
});

test('BSGS refuses secp256k1-sized input instead of implying scalability', () => {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve: { p: Number.MAX_SAFE_INTEGER, a: 0, b: 7 },
      generator,
      publicKey: generator,
      order,
    }),
    encoding: 'utf8',
    timeout: 3000,
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /refuses large/);
});
