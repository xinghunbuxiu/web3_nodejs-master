'use strict';

// Deliberately limited toy-curve baseline. This is not a secp256k1 solver.
const fs = require('node:fs');

function fail(message) {
  process.stderr.write(message + '\n');
  process.exit(2);
}

let input;
try {
  input = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch {
  fail('invalid JSON input');
}

const { curve, generator, publicKey, order, publicPoints = [] } = input || {};
if (!curve || !generator || !publicKey || !Number.isSafeInteger(order) || !Array.isArray(publicPoints)) {
  fail('missing public parameters');
}
if (!Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 10000 ||
    !Number.isSafeInteger(curve.a) || !Number.isSafeInteger(curve.b) ||
    !Number.isSafeInteger(order) || order < 2 || order > 1000000) {
  fail('toy baseline refuses large or malformed parameters');
}

const mod = (x, m) => ((x % m) + m) % m;
function isPrime(value) {
  if (value < 2) return false;
  if (value % 2 === 0) return value === 2;
  for (let divisor = 3; divisor * divisor <= value; divisor += 2) {
    if (value % divisor === 0) return false;
  }
  return true;
}
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b !== 0) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [x, y] = [y, x - q * y];
  }
  if (a !== 1) throw new Error('non-invertible slope denominator');
  return mod(x, modulus);
}
function validatePoint(point, label) {
  if (!point || !Number.isSafeInteger(point.x) || !Number.isSafeInteger(point.y) ||
      point.x < 0 || point.x >= curve.p || point.y < 0 || point.y >= curve.p) {
    fail(label + ' coordinates are outside the declared field');
  }
  const lhs = mod(point.y * point.y, curve.p);
  const rhs = mod(point.x * point.x * point.x + mod(curve.a, curve.p) * point.x + mod(curve.b, curve.p), curve.p);
  if (lhs !== rhs) fail(label + ' is not on the declared curve');
}
function add(left, right) {
  if (left === null) return right;
  if (right === null) return left;
  const p = curve.p, a = mod(curve.a, p);
  if (left.x === right.x && mod(left.y + right.y, p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + a) * inverse(2 * left.y, p), p)
    : mod((right.y - left.y) * inverse(right.x - left.x, p), p);
  const x = mod(slope * slope - left.x - right.x, p);
  const y = mod(slope * (left.x - x) - left.y, p);
  return { x, y };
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
function same(left, right) {
  return left === null || right === null
    ? left === right
    : left.x === right.x && left.y === right.y;
}
function primeFactors(value) {
  const factors = [];
  let remaining = value;
  for (let divisor = 2; divisor * divisor <= remaining; divisor += 1) {
    if (remaining % divisor === 0) {
      factors.push(divisor);
      while (remaining % divisor === 0) remaining /= divisor;
    }
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}

if (!isPrime(curve.p)) fail('field modulus must be prime');
const a = mod(curve.a, curve.p), b = mod(curve.b, curve.p);
if (mod(4 * a * a * a + 27 * b * b, curve.p) === 0) {
  fail('singular curve is not supported');
}
validatePoint(generator, 'generator');
validatePoint(publicKey, 'public key');
if (publicPoints.length > 100000) fail('public point table exceeds toy baseline limit');
for (let index = 0; index < publicPoints.length; index += 1) {
  validatePoint(publicPoints[index], 'public table point ' + index);
}

// Verify that G has exactly the declared order, not merely an order dividing it.
if (multiply(order, generator) !== null) fail('generator does not have the declared order');
for (const factor of primeFactors(order)) {
  if (multiply(order / factor, generator) === null) {
    fail('generator order is smaller than declared order');
  }
}
if (multiply(order, publicKey) !== null) fail('public key is outside the declared subgroup');

// Exhaustive discrete-log baseline is intentionally permitted only for tiny toy groups.
let point = null;
for (let scalar = 0; scalar < order; scalar += 1) {
  if (same(point, publicKey)) {
    process.stdout.write(JSON.stringify({ scalar }) + '\n');
    process.exit(0);
  }
  point = add(point, generator);
}
process.stdout.write(JSON.stringify({ scalar: null }) + '\n');
