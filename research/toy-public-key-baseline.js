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

const { curve, generator, publicKey, order } = input || {};
if (!curve || !generator || !publicKey || !Number.isSafeInteger(order)) {
  fail('missing public parameters');
}
if (!Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 1000000 ||
    !Number.isSafeInteger(order) || order < 2 || order > 1000000) {
  fail('toy baseline refuses large groups');
}

const mod = (x, m) => ((x % m) + m) % m;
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
function add(left, right) {
  if (left === null) return right;
  if (right === null) return left;
  const p = curve.p, a = curve.a;
  if (left.x === right.x && mod(left.y + right.y, p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + a) * inverse(2 * left.y, p), p)
    : mod((right.y - left.y) * inverse(right.x - left.x, p), p);
  const x = mod(slope * slope - left.x - right.x, p);
  const y = mod(slope * (left.x - x) - left.y, p);
  return { x, y };
}
function same(left, right) {
  return left === null || right === null
    ? left === right
    : left.x === right.x && left.y === right.y;
}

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
