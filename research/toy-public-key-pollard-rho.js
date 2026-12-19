'use strict';

// Pollard-rho reference solver for deliberately small prime-order toy groups.
// This is a generic DLP baseline, not a secp256k1 solver.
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

const { curve, generator, publicKey, order, maxRestarts = 128, maxSteps = 100000 } = input || {};
if (!curve || !generator || !publicKey ||
    !Number.isSafeInteger(curve.p) || curve.p < 5 || curve.p > 10000 ||
    !Number.isSafeInteger(curve.a) || curve.a < 0 || curve.a >= curve.p ||
    !Number.isSafeInteger(curve.b) || curve.b < 0 || curve.b >= curve.p ||
    !Number.isSafeInteger(order) || order < 3 || order > 1000000 ||
    !Number.isSafeInteger(maxRestarts) || maxRestarts < 1 || maxRestarts > 10000 ||
    !Number.isSafeInteger(maxSteps) || maxSteps < 1 || maxSteps > 1000000) {
  fail('toy Pollard-rho refuses large or malformed parameters');
}

const mod = (x, m) => ((x % m) + m) % m;
function isPrime(value) {
  if (value < 2) return false;
  if (value % 2 === 0) return value === 2;
  for (let d = 3; d * d <= value; d += 2) if (value % d === 0) return false;
  return true;
}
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
  if (left.x === right.x && mod(left.y + right.y, curve.p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + curve.a) * inverse(2 * left.y, curve.p), curve.p)
    : mod((right.y - left.y) * inverse(right.x - left.x, curve.p), curve.p);
  const x = mod(slope * slope - left.x - right.x, curve.p);
  return { x, y: mod(slope * (left.x - x) - left.y, curve.p) };
}
function negate(point) {
  return point === null ? null : { x: point.x, y: mod(-point.y, curve.p) };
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
function same(left, right) {
  return left === null || right === null
    ? left === right
    : left.x === right.x && left.y === right.y;
}
function key(point) {
  return point === null ? 'O' : point.x + ':' + point.y;
}
function primeFactors(value) {
  const factors = [];
  let remaining = value;
  for (let d = 2; d * d <= remaining; d += 1) {
    if (remaining % d === 0) {
      factors.push(d);
      while (remaining % d === 0) remaining /= d;
    }
  }
  if (remaining > 1) factors.push(remaining);
  return factors;
}
function validateExactOrder() {
  if (multiply(order, generator) !== null) fail('generator does not have the declared order');
  for (const factor of primeFactors(order)) {
    if (multiply(order / factor, generator) === null) fail('generator order is smaller than declared order');
  }
}
function step(state) {
  const partition = state.point === null ? 0 : mod(state.point.x, 3);
  if (partition === 0) {
    return { point: add(state.point, generator), a: mod(state.a + 1, order), b: state.b };
  }
  if (partition === 1) {
    return {
      point: add(state.point, state.point),
      a: mod(2 * state.a, order),
      b: mod(2 * state.b, order),
    };
  }
  return { point: add(state.point, publicKey), a: state.a, b: mod(state.b + 1, order) };
}

if (!isPrime(curve.p) || !isPrime(order)) fail('toy baseline requires prime field and prime subgroup order');
if (mod(4 * curve.a ** 3 + 27 * curve.b ** 2, curve.p) === 0) fail('singular curve is not supported');
if (!validPoint(generator) || !validPoint(publicKey)) fail('invalid curve point');
validateExactOrder();
if (multiply(order, publicKey) !== null) fail('public key is outside the declared subgroup');

let totalSteps = 0;
for (let restart = 0; restart < maxRestarts; restart += 1) {
  const a0 = mod(restart * 17 + 1, order);
  const b0 = mod(restart * 29 + 2, order);
  const initial = {
    point: add(multiply(a0, generator), multiply(b0, publicKey)),
    a: a0,
    b: b0,
  };
  let tortoise = step(initial);
  let hare = step(step(initial));
  totalSteps += 3;
  for (let iteration = 0; iteration < maxSteps; iteration += 1) {
    if (same(tortoise.point, hare.point)) {
      const numerator = mod(hare.a - tortoise.a, order);
      const denominator = mod(tortoise.b - hare.b, order);
      if (denominator !== 0) {
        const scalar = mod(numerator * inverse(denominator, order), order);
        if (same(multiply(scalar, generator), publicKey)) {
          process.stdout.write(JSON.stringify({
            scalar,
            algorithm: 'pollard-rho',
            restarts: restart + 1,
            iterations: iteration + 1,
            walkTransitions: totalSteps,
            storedWalkStates: 2,
          }) + '\n');
          process.exit(0);
        }
      }
      break;
    }
    totalSteps += 3;
    tortoise = step(tortoise);
    hare = step(step(hare));
  }
}
process.stdout.write(JSON.stringify({
  scalar: null,
  algorithm: 'pollard-rho',
  restarts: maxRestarts,
  walkTransitions: totalSteps,
  storedWalkStates: 2,
}) + '\n');
