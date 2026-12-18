'use strict';

// Public-input-only meet-in-the-middle solver for tiny comb-style limb groups.
// It is a toy experiment, not a secp256k1 solver.
const fs = require('node:fs');
function fail(message) { process.stderr.write(message + '\n'); process.exit(2); }
let input;
try { input = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { fail('invalid JSON input'); }
const { curve, generator, publicKey, order, basisPoints, limbBits = 1 } = input || {};
if (!curve || !generator || !publicKey || !Array.isArray(basisPoints) ||
    basisPoints.length !== 6 || !Number.isSafeInteger(order) || order < 2 || order > 1000000 ||
    !Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 10000 ||
    !Number.isSafeInteger(limbBits) || limbBits < 1 || limbBits > 8) {
  fail('toy comb MITM refuses large or malformed parameters');
}
const mod = (x, m) => ((x % m) + m) % m;
function inverse(value, modulus) {
  let a = mod(value, modulus), b = modulus, x = 1, y = 0;
  while (b) { const q = Math.floor(a / b); [a,b]=[b,a-q*b]; [x,y]=[y,x-q*y]; }
  if (a !== 1) throw new Error('non-invertible denominator');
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
function validPoint(point) {
  return point && Number.isSafeInteger(point.x) && Number.isSafeInteger(point.y) &&
    point.x >= 0 && point.x < curve.p && point.y >= 0 && point.y < curve.p &&
    mod(point.y * point.y - point.x * point.x * point.x - curve.a * point.x - curve.b, curve.p) === 0;
}
if (![generator, publicKey, ...basisPoints].every(validPoint)) fail('invalid public curve point');
function negate(point) { return point === null ? null : { x: point.x, y: mod(-point.y, curve.p) }; }
function key(point) { return point === null ? 'O' : point.x + ':' + point.y; }
function multiply(scalar, point) {
  let result = null, addend = point, n = scalar;
  while (n > 0) { if (n % 2) result = add(result, addend); addend = add(addend, addend); n = Math.floor(n / 2); }
  return result;
}
function enumerate(start, end, maxDigit) {
  const out = new Map();
  function visit(index, point, scalar) {
    if (index === end) { const k = key(point); if (!out.has(k)) out.set(k, scalar); return; }
    let term = null;
    for (let digit = 0; digit <= maxDigit; digit += 1) {
      visit(index + 1, add(point, term), scalar + digit * (2 ** (limbBits * index)));
      term = add(term, basisPoints[index]);
    }
  }
  visit(start, null, 0);
  return out;
}
const maxDigit = (2 ** limbBits) - 1;
const low = enumerate(0, 3, maxDigit);
const target = publicKey;
const highStep = 2 ** (3 * limbBits);
function enumeratePoints(start, end, maxDigit) {
  const out = [];
  function visit(index, point, scalar) {
    if (index === end) { out.push({ point, scalar }); return; }
    let term = null;
    for (let digit = 0; digit <= maxDigit; digit += 1) {
      visit(index + 1, add(point, term), scalar + digit * (2 ** (limbBits * index)));
      term = add(term, basisPoints[index]);
    }
  }
  visit(start, null, 0);
  return out;
}
const highEntries = enumeratePoints(3, 6, maxDigit);
let result = null, checks = 0;
for (const entry of highEntries) {
  const wanted = add(target, negate(entry.point));
  checks += 1;
  const lowScalar = low.get(key(wanted));
  if (lowScalar === undefined) continue;
  const scalar = lowScalar + entry.scalar;
  if (scalar < order && key(multiply(scalar, generator)) === key(publicKey)) {
    result = scalar; break;
  }
}
process.stdout.write(JSON.stringify({
  scalar: result, algorithm: 'six-limb-mitm', lowEntries: low.size,
  lowEnumeratedEntries: (maxDigit + 1) ** 3,
  highEntries: highEntries.length, giantChecks: checks,
  totalEnumerated: ((maxDigit + 1) ** 3) + highEntries.length, highLimbWeight: highStep
}) + '\n');
