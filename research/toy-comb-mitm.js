'use strict';

// Public-input-only MITM solver for tiny comb-style limb groups.
// This is a toy experiment, not a secp256k1 solver.
const fs = require('node:fs');
function fail(message) { process.stderr.write(message + '\n'); process.exit(2); }
let input;
try { input = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { fail('invalid JSON input'); }
const { curve, generator, publicKey, order, basisPoints } = input || {};
let limbWidths = input && input.limbWidths;
if (!limbWidths && Number.isSafeInteger(input && input.limbBits)) limbWidths = Array(6).fill(input.limbBits);
if (!curve || !generator || !publicKey || !Array.isArray(basisPoints) ||
    basisPoints.length !== 6 || !Number.isSafeInteger(order) || order < 2 || order > 1000000 ||
    !Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 10000 ||
    !Number.isSafeInteger(curve.a) || curve.a < 0 || curve.a >= curve.p ||
    !Number.isSafeInteger(curve.b) || curve.b < 0 || curve.b >= curve.p ||
    !Array.isArray(limbWidths) || limbWidths.length !== 6 ||
    limbWidths.some(width => !Number.isSafeInteger(width) || width < 1 || width > 8) ||
    limbWidths.reduce((sum, width) => sum + width, 0) > 24) {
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
const weights = [];
let prefix = 0;
for (const width of limbWidths) { weights.push(2 ** prefix); prefix += width; }
const discriminant = mod(4 * curve.a ** 3 + 27 * curve.b ** 2, curve.p);
if (discriminant === 0) fail('singular curve is not supported');
if (multiply(order, generator) !== null) fail('generator is outside declared subgroup order');
if (multiply(order, publicKey) !== null) fail('public key is outside declared subgroup');
for (let index = 0; index < 6; index += 1) {
  if (key(basisPoints[index]) !== key(multiply(2 ** weights[index], generator))) {
    fail('basis point does not match its declared limb weight');
  }
}
const cut = 3;
const leftBits = limbWidths.slice(0, cut).reduce((sum, width) => sum + width, 0);
const rightBits = prefix - leftBits;
const tableSide = leftBits <= rightBits ? 'low' : 'high';
const tableStart = tableSide === 'low' ? 0 : cut;
const tableEnd = tableSide === 'low' ? cut : 6;
const searchStart = tableSide === 'low' ? cut : 0;
const searchEnd = tableSide === 'low' ? 6 : cut;
function enumerate(start, end, store) {
  const entries = store ? new Map() : [];
  let enumerated = 0;
  function visit(index, point, scalar) {
    if (index === end) {
      enumerated += 1;
      const normalized = mod(scalar, order);
      if (store) { const k = key(point); if (!entries.has(k)) entries.set(k, normalized); }
      else entries.push({ point, scalar: normalized });
      return;
    }
    let term = null;
    const limit = 2 ** limbWidths[index];
    for (let digit = 0; digit < limit; digit += 1) {
      visit(index + 1, add(point, term), scalar + digit * weights[index]);
      term = add(term, basisPoints[index]);
    }
  }
  visit(start, null, 0);
  return { entries, enumerated };
}
const table = enumerate(tableStart, tableEnd, true);
const search = enumerate(searchStart, searchEnd, false);
let result = null, checks = 0;
for (const entry of search.entries) {
  const wanted = add(publicKey, negate(entry.point));
  checks += 1;
  const storedScalar = table.entries.get(key(wanted));
  if (storedScalar === undefined) continue;
  const scalar = mod(storedScalar + entry.scalar, order);
  if (key(multiply(scalar, generator)) === key(publicKey)) { result = scalar; break; }
}
process.stdout.write(JSON.stringify({
  scalar: result, algorithm: 'six-limb-mitm',
  tableSide, tableBits: Math.min(leftBits, rightBits),
  searchBits: Math.max(leftBits, rightBits),
  tableEnumeratedEntries: table.enumerated,
  tableUniqueEntries: table.entries.size,
  searchEnumeratedEntries: search.enumerated,
  totalEnumeratedEntries: table.enumerated + search.enumerated,
  verificationChecks: checks
}) + '\n');
