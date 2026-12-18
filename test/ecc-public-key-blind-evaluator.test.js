'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const CANDIDATE = path.join(__dirname, '..', 'research', 'toy-public-key-baseline.js');

// E: y^2 = x^3 + 2x + 2 over F_17; G=(5,1) has prime order 19.
const PUBLIC_CURVE = Object.freeze({ p: 17, a: 2, b: 2 });
const GENERATOR = Object.freeze({ x: 5, y: 1 });
const ORDER = 19;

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
  const p = PUBLIC_CURVE.p;
  if (left.x === right.x && mod(left.y + right.y, p) === 0) return null;
  const slope = left.x === right.x
    ? mod((3 * left.x * left.x + PUBLIC_CURVE.a) * inverse(2 * left.y, p), p)
    : mod((right.y - left.y) * inverse(right.x - left.x, p), p);
  const x = mod(slope * slope - left.x - right.x, p);
  const y = mod(slope * (left.x - x) - left.y, p);
  return { x, y };
}
function multiply(scalar, point) {
  let result = null, addend = point, n = scalar;
  while (n > 0) {
    if (n & 1) result = add(result, addend);
    addend = add(addend, addend);
    n = Math.floor(n / 2);
  }
  return result;
}
function runCandidate(publicInput) {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify(publicInput),
    encoding: 'utf8',
    timeout: 3000,
    maxBuffer: 1024 * 1024,
  });
  assert.equal(child.status, 0, child.stderr || 'candidate process failed');
  return JSON.parse(child.stdout);
}

test('toy public-key baseline receives only public parameters across a process boundary', () => {
  const forbiddenNames = /private|secret|scalar|seed|combIndex|trace|intermediate/i;
  const observedInputs = [];

  // Deliberately non-sequential order: the candidate receives no dataset index.
  const blindedScalars = [7, 1, 16, 4, 12, 2, 18, 5, 9, 3, 14, 6, 17, 8, 11, 10, 15, 13];
  assert.equal(new Set(blindedScalars).size, ORDER - 1);

  for (const expectedScalar of blindedScalars) {
    const publicKey = multiply(expectedScalar, GENERATOR);
    assert.notEqual(publicKey, null);
    assert.equal(
      mod(publicKey.y * publicKey.y - publicKey.x ** 3 - PUBLIC_CURVE.a * publicKey.x - PUBLIC_CURVE.b, PUBLIC_CURVE.p),
      0,
      'generated public key must lie on the declared curve'
    );
    const publicInput = {
      curve: PUBLIC_CURVE,
      generator: GENERATOR,
      publicKey,
      order: ORDER,
    };
    const serialized = JSON.stringify(publicInput);
    assert.doesNotMatch(serialized, forbiddenNames);
    observedInputs.push(serialized);

    // The expected scalar remains in this parent/evaluator process.
    const result = runCandidate(publicInput);
    assert.equal(result.scalar, expectedScalar);
  }

  assert.equal(observedInputs.length, ORDER - 1);
});


test('public point-table order and unrelated-point controls do not leak scalar to baseline', () => {
  const publicTable = [];
  for (let scalar = 1; scalar < ORDER; scalar += 1) {
    publicTable.push(multiply(scalar, GENERATOR));
  }
  // Fixed-seed Fisher-Yates shuffle preserves every coordinate pair but
  // destroys its original table position association.
  let shuffleState = 0x00c0ffee;
  const shuffledTable = [...publicTable];
  for (let index = shuffledTable.length - 1; index > 0; index -= 1) {
    shuffleState = (Math.imul(shuffleState, 1664525) + 1013904223) >>> 0;
    const swapIndex = shuffleState % (index + 1);
    [shuffledTable[index], shuffledTable[swapIndex]] =
      [shuffledTable[swapIndex], shuffledTable[index]];
  }
  assert.notDeepEqual(shuffledTable, publicTable);
  const unrelatedSubset = [
    { x: 0, y: 6 }, { x: 3, y: 1 }, { x: 6, y: 3 },
    { x: 7, y: 6 }, { x: 9, y: 1 }, { x: 10, y: 6 },
  ];

  const targetScalar = 11;
  const publicKey = multiply(targetScalar, GENERATOR);
  const baseInput = { curve: PUBLIC_CURVE, generator: GENERATOR, publicKey, order: ORDER };
  const withOriginal = runCandidate({ ...baseInput, publicPoints: publicTable });
  const withShuffled = runCandidate({ ...baseInput, publicPoints: shuffledTable });
  const withUnrelated = runCandidate({ ...baseInput, publicPoints: unrelatedSubset });

  assert.equal(withOriginal.scalar, targetScalar);
  assert.deepEqual(withShuffled, withOriginal);
  assert.deepEqual(withUnrelated, withOriginal);
});

test('toy baseline rejects an invalid point inside the public point table', () => {
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify({
      curve: PUBLIC_CURVE,
      generator: GENERATOR,
      publicKey: GENERATOR,
      order: ORDER,
      publicPoints: [{ x: 0, y: 0 }],
    }),
    encoding: 'utf8',
    timeout: 3000,
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /public table point/);
});

test('toy baseline rejects invalid curve and point inputs', () => {
  const invalidInputs = [
    {
      curve: { ...PUBLIC_CURVE, p: 18 },
      generator: GENERATOR,
      publicKey: GENERATOR,
      order: ORDER,
    },
    {
      curve: PUBLIC_CURVE,
      generator: { x: 5, y: 2 },
      publicKey: GENERATOR,
      order: ORDER,
    },
    {
      curve: PUBLIC_CURVE,
      generator: GENERATOR,
      publicKey: { x: 0, y: 0 },
      order: ORDER,
    },
    {
      curve: PUBLIC_CURVE,
      generator: GENERATOR,
      publicKey: GENERATOR,
      order: 18,
    },
  ];

  for (const publicInput of invalidInputs) {
    const child = spawnSync(process.execPath, [CANDIDATE], {
      input: JSON.stringify(publicInput),
      encoding: 'utf8',
      timeout: 3000,
    });
    assert.equal(child.status, 2);
    assert.ok(child.stderr.length > 0);
  }
});

test('toy baseline refuses secp256k1-sized parameters', () => {
  const input = {
    curve: {
      p: Number.MAX_SAFE_INTEGER,
      a: 0,
      b: 7,
    },
    generator: GENERATOR,
    publicKey: GENERATOR,
    order: 19,
  };
  const child = spawnSync(process.execPath, [CANDIDATE], {
    input: JSON.stringify(input),
    encoding: 'utf8',
    timeout: 3000,
  });
  assert.equal(child.status, 2);
  assert.match(child.stderr, /refuses large/);
});

test('the toy generator has the declared prime order', () => {
  assert.notEqual(multiply(1, GENERATOR), null);
  assert.equal(multiply(ORDER, GENERATOR), null);
  assert.equal(multiply(ORDER - 1, GENERATOR) === null, false);
});
