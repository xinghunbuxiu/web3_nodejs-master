'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const CANDIDATE = path.join(__dirname, '..', 'research', 'toy-public-key-pollard-rho.js');
const curve = Object.freeze({ p: 17, a: 2, b: 2 });
const generator = Object.freeze({ x: 5, y: 1 });
const order = 19;

function mod(value, modulus) { return ((value % modulus) + modulus) % modulus; }
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b) {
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
    if (n % 2) result = add(result, addend);
    addend = add(addend, addend);
    n = Math.floor(n / 2);
  }
  return result;
}
function run(publicKey, overrides = {}) {
  return spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({ curve, generator, publicKey, order, ...overrides }),
    encoding: 'utf8',
    timeout: 3000,
    maxBuffer: 1024 * 1024,
  });
}

test('public-only Pollard rho recovers every nonzero scalar in the prime-order toy subgroup', () => {
  for (let scalar = 1; scalar < order; scalar += 1) {
    const child = run(multiply(scalar, generator));
    assert.equal(child.status, 0, child.stderr || 'Pollard-rho candidate failed');
    const result = JSON.parse(child.stdout);
    assert.equal(result.scalar, scalar);
    assert.equal(result.algorithm, 'pollard-rho');
    assert.equal(result.storedWalkStates, 2);
    assert.ok(result.walkTransitions > 0);
  }
});

test('Pollard rho rejects composite subgroup order', () => {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve, generator, publicKey: multiply(3, generator), order: 18,
    }),
    encoding: 'utf8',
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /prime subgroup order/);
});

test('Pollard rho rejects malformed and secp256k1-sized parameters', () => {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve: { p: 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn.toString(), a: 0, b: 7 },
      generator, publicKey: generator, order: '115792089237316195423570985008687907852837564279074904382605163141518161494337',
    }),
    encoding: 'utf8',
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /refuses large or malformed/);
});

test('Pollard rho verifies the recovered scalar against the public key', () => {
  const child = run(multiply(11, generator));
  assert.equal(child.status, 0);
  const result = JSON.parse(child.stdout);
  assert.equal(result.scalar, 11);
  assert.deepEqual(multiply(result.scalar, generator), multiply(11, generator));
});
