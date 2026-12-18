'use strict';

// Baby-step Giant-step reference solver for deliberately small toy groups.
// This is a generic DLP baseline, not a secp256k1 solver or geometric attack.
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

const { curve, generator, publicKey, order } = input || {};
if (!curve || !generator || !publicKey ||
    !Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 10000 ||
    !Number.isSafeInteger(curve.a) || curve.a < 0 || curve.a >= curve.p ||\n    !Number.isSafeInteger(curve.b) || curve.b < 0 || curve.b >= curve.p ||
    !Number.isSafeInteger(order) || order < 2 || order > 1000000) {
  fail('toy BSGS refuses large or malformed parameters');
}

const mod = (x, m) => ((x % m) + m) % m;
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b !== 0) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [x, y] = [y, x - q * y];
  }
  if (a !== 1) throw new Error('non-invertible denominator');
  return mod(x, modulus);
}
function validPoint(point) {
  return point && Number.isSafeInteger(point.x) && Number.isSafeInteger(point.y) &&
    point.x >= 0 && point.x < curve.p && point.y >= 0 && point.y < curve.p &&
    mod(point.y * point.y - point.x * point.x * point.x -
      curve.a * point.x - curve.b, curve.p) === 0;
}
function add(left, right) {
  if (left === null) return right;
  if (right === null) return left;
  const p = curve.p;
  if (left.x === right.x && mod(left.y + right.y, p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + curve.a) * inverse(2 * left.y, p), p)
    : mod((right.y - left.y) * inverse(right.x - left.x, p), p);
  const x = mod(slope * slope - left.x - right.x, p);
  const y = mod(slope * (left.x - x) - left.y, p);
  return { x, y };
}
function negate(point) {
  return point === null ? null : { x: point.x, y: mod(-point.y, curve.p) };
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
function key(point) {
  return point === null ? 'O' : point.x + ':' + point.y;
}
function same(left, right) {
  return key(left) === key(right);
}

const discriminant = mod(4 * curve.a ** 3 + 27 * curve.b ** 2, curve.p);
if (discriminant === 0) fail('singular curve is not supported');
if (!validPoint(generator) || !validPoint(publicKey)) fail('invalid curve point');
if (multiply(order, generator) !== null) fail('generator order does not match');
if (multiply(order, publicKey) !== null) fail('public key is outside declared subgroup');

// m ~= sqrt(order). Store jG, then search Q - i(mG) = jG.
const m = Math.ceil(Math.sqrt(order));
const baby = new Map();
let point = null;
for (let j = 0; j < m; j += 1) {
  const encoded = key(point);
  if (!baby.has(encoded)) baby.set(encoded, j);
  point = add(point, generator);
}
const giantStep = negate(multiply(m, generator));
let giant = publicKey;
for (let i = 0; i <= m; i += 1) {
  const j = baby.get(key(giant));
  if (j !== undefined) {
    const scalar = i * m + j;
    if (scalar < order && same(multiply(scalar, generator), publicKey)) {
      process.stdout.write(JSON.stringify({ scalar, algorithm: 'bsgs', babySteps: m, giantSteps: i + 1 }) + '\n');
      process.exit(0);
    }
  }
  giant = add(giant, giantStep);
}
process.stdout.write(JSON.stringify({ scalar: null, algorithm: 'bsgs', babySteps: m, giantSteps: m + 1 }) + '\n');
