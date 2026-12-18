'use strict';

// Independent, dependency-free checks for Ecc/eth.js and Ecc/points.js.
// Run with: node --test test/ecc-math-validation.test.js

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const ETH_SOURCE = fs.readFileSync(path.join(ROOT, 'Ecc/eth.js'), 'utf8');
const POINTS_SOURCE = fs.readFileSync(path.join(ROOT, 'Ecc/points.js'), 'utf8');

const FIELD_P = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const GROUP_N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
const WIDTH = 6;
const DEPTH = 43;
const TABLE_SIZE = 1 << WIDTH;
const INF = null;

const mod = (x, m = FIELD_P) => ((x % m) + m) % m;

function inverse(value, modulus = FIELD_P) {
  let a = mod(value, modulus);
  let b = modulus;
  let x = 1n;
  let y = 0n;
  while (b !== 0n) {
    const q = a / b;
    [a, b] = [b, a - q * b];
    [x, y] = [y, x - q * y];
  }
  assert.equal(a, 1n, 'inverse does not exist');
  return mod(x, modulus);
}

function pointAdd(left, right) {
  if (left === INF) return right;
  if (right === INF) return left;
  if (left.x === right.x && mod(left.y + right.y) === 0n) return INF;

  const slope = left.x === right.x
    ? mod(3n * left.x * left.x * inverse(2n * left.y))
    : mod((right.y - left.y) * inverse(right.x - left.x));
  const x = mod(slope * slope - left.x - right.x);
  const y = mod(slope * (left.x - x) - left.y);
  return { x, y };
}

function pointDouble(point) {
  return pointAdd(point, point);
}

function scalarMultiply(scalar, point) {
  let n = scalar;
  let addend = point;
  let result = INF;
  while (n > 0n) {
    if ((n & 1n) !== 0n) result = pointAdd(result, addend);
    addend = pointDouble(addend);
    n >>= 1n;
  }
  return result;
}

function samePoint(a, b) {
  if (a === INF || b === INF) return a === b;
  return a.x === b.x && a.y === b.y;
}

function parsePointLiterals(source) {
  return [...source.matchAll(
    /x:\s*BigInt\(["']0x([0-9a-f]+)["']\),\s*y:\s*BigInt\(["']0x([0-9a-f]+)["']\)/gi
  )].map(match => ({
    x: BigInt('0x' + match[1]),
    y: BigInt('0x' + match[2]),
  }));
}

function loadTables() {
  const declarations = [...POINTS_SOURCE.matchAll(/const\s+(p\d+)\s*=\s*\[/g)];
  const tables = new Map();
  for (let i = 0; i < declarations.length; i += 1) {
    const start = declarations[i].index + declarations[i][0].length;
    const end = i + 1 < declarations.length ? declarations[i + 1].index : POINTS_SOURCE.length;
    const name = declarations[i][1];
    tables.set(Number(name.slice(1)), parsePointLiterals(POINTS_SOURCE.slice(start, end)).slice(0, TABLE_SIZE));
  }
  return tables;
}

function loadOffset() {
  const match = ETH_SOURCE.match(
    /offset:\s*\{\s*x:\s*BigInt\(['"]0x([0-9a-f]+)['"]\),\s*y:\s*BigInt\(['"]0x([0-9a-f]+)['"]\)/i
  );
  assert.ok(match, 'could not parse precompute offset from Ecc/eth.js');
  return { x: BigInt('0x' + match[1]), y: BigInt('0x' + match[2]) };
}

const tables = loadTables();
const baseTable = tables.get(0);
const offset = loadOffset();
const G = {
  x: 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
  y: 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,
};

function combMultiply(scalar) {
  const bits = DEPTH * WIDTH;
  const words = new Array(Math.ceil(bits / 32)).fill(0);
  let remaining = scalar;
  for (let i = 0; i < words.length; i += 1) {
    words[i] = Number(remaining & 0xffffffffn);
    remaining >>= 32n;
  }

  let result = INF;
  for (let i = 0; i < DEPTH; i += 1) {
    let index = 0;
    for (let bit = bits - 1 - i; bit >= 0; bit -= DEPTH) {
      const extracted = words[bit >>> 5] >>> (bit & 0x1f);
      index ^= extracted >>> 1;
      index <<= 1;
      index ^= extracted;
    }
    assert.ok(index >= 0 && index < TABLE_SIZE, 'comb table index out of range');
    result = pointAdd(pointDouble(result), baseTable[index]);
  }
  return pointAdd(result, offset);
}

test('source tables contain exactly 43 layers of 64 active points', () => {
  assert.equal(tables.size, DEPTH);
  for (let layer = 0; layer < DEPTH; layer += 1) {
    assert.equal(tables.get(layer).length, TABLE_SIZE, 'layer ' + layer);
  }
});

test('p0 is the secp256k1 generator and all table points lie on the curve', () => {
  assert.deepEqual(baseTable[0], G);
  for (const [layer, points] of tables) {
    for (const [index, point] of points.entries()) {
      assert.ok(point.x >= 0n && point.x < FIELD_P, `x range p${layer}[${index}]`);
      assert.ok(point.y >= 0n && point.y < FIELD_P, `y range p${layer}[${index}]`);
      assert.equal(mod(point.y * point.y - point.x * point.x * point.x - 7n), 0n,
        `curve equation p${layer}[${index}]`);
    }
  }
});

test('each successive table layer is the point doubling of the previous layer', () => {
  for (let layer = 0; layer < DEPTH - 1; layer += 1) {
    for (let index = 0; index < TABLE_SIZE; index += 1) {
      assert.ok(
        samePoint(pointDouble(tables.get(layer)[index]), tables.get(layer + 1)[index]),
        `doubling mismatch at p${layer}[${index}]`
      );
    }
  }
});

test('p0 is the 6-bit comb table with six bases separated by 43 doublings', () => {
  const bases = [];
  let base = G;
  for (let column = 0; column < WIDTH; column += 1) {
    bases.push(base);
    for (let i = 0; i < DEPTH; i += 1) base = pointDouble(base);
  }

  for (let index = 0; index < TABLE_SIZE; index += 1) {
    let expected = G; // table entries intentionally include the fixed +G.
    for (let column = 0; column < WIDTH; column += 1) {
      if (((index >>> column) & 1) !== 0) expected = pointAdd(expected, bases[column]);
    }
    assert.ok(samePoint(baseTable[index], expected), `comb entry mismatch at index ${index}`);
  }
});

test('precompute offset cancels the fixed +G added in every comb round', () => {
  const positive = scalarMultiply((1n << BigInt(DEPTH)) - 1n, G);
  const expected = { x: positive.x, y: mod(-positive.y) };
  assert.ok(samePoint(offset, expected));
});

test('comb multiplication matches independent double-and-add for boundary and fixed vectors', () => {
  const vectors = [
    0n, 1n, 2n, 3n, 7n, 0x12345678n,
    1n << 42n, 1n << 43n, 1n << 127n, 1n << 255n,
    0x123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdefn,
    0x5349400f912a9c2a3e787a9fe2a8af118b9500d7c1ae00655edaed52e53deb4n,
    GROUP_N - 1n,
  ];

  for (const scalar of vectors) {
    assert.ok(scalar >= 0n && scalar < GROUP_N);
    assert.ok(
      samePoint(combMultiply(scalar), scalarMultiply(scalar, G)),
      'scalar multiplication mismatch for 0x' + scalar.toString(16)
    );
  }
});

test('the comb index recurrence is equivalent to appending each extracted low bit', () => {
  for (let index = 0; index < TABLE_SIZE; index += 1) {
    for (let extracted = 0; extracted < 0x10000; extracted += 257) {
      const recurrence = (((index ^ (extracted >>> 1)) << 1) ^ extracted);
      const bitwise = ((index << 1) ^ (extracted & 1));
      assert.equal(recurrence, bitwise);
    }
  }
});


function combIndices(scalar) {
  const bits = DEPTH * WIDTH;
  const words = new Array(Math.ceil(bits / 32)).fill(0);
  let remaining = scalar;
  for (let i = 0; i < words.length; i += 1) {
    words[i] = Number(remaining & 0xffffffffn);
    remaining >>= 32n;
  }
  const indices = [];
  for (let i = 0; i < DEPTH; i += 1) {
    let index = 0;
    for (let bit = bits - 1 - i; bit >= 0; bit -= DEPTH) {
      const extracted = words[bit >>> 5] >>> (bit & 0x1f);
      index = ((index ^ (extracted >>> 1)) << 1) ^ extracted;
    }
    indices.push(index);
  }
  return indices;
}

function subtractPoint(left, right) {
  if (right === INF) return left;
  return pointAdd(left, { x: right.x, y: mod(-right.y) });
}

function multiplyPowerOfTwo(point, exponent) {
  let result = point;
  for (let i = 0; i < exponent; i += 1) result = pointDouble(result);
  return result;
}

test('calcPnPoints removes the final 42 comb contributions and leaves exactly 2^42 times Q0', () => {
  const vectors = [
    1n, 0x123456789abcdefn,
    0x5349400f912a9c2a3e787a9fe2a8af118b9500d7c1ae00655edaed52e53deb4n,
    GROUP_N - 1n,
  ];

  for (const scalar of vectors) {
    const indices = combIndices(scalar);
    let residual = INF;
    for (let i = 0; i < DEPTH; i += 1) {
      residual = pointAdd(pointDouble(residual), baseTable[indices[i]]);
    }

    for (let i = 1; i < DEPTH; i += 1) {
      const selected = baseTable[indices[DEPTH - i]];
      residual = subtractPoint(residual, multiplyPowerOfTwo(selected, i - 1));
    }

    const expectedResidual = multiplyPowerOfTwo(baseTable[indices[0]], DEPTH - 1);
    assert.ok(samePoint(residual, expectedResidual),
      'residual decomposition mismatch for 0x' + scalar.toString(16));
  }
});

test('the reverse trace alternates residual states and removed terms', () => {
  const scalar = 0x123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdefn;
  const indices = combIndices(scalar);
  let residual = INF;
  for (let i = 0; i < DEPTH; i += 1) {
    residual = pointAdd(pointDouble(residual), baseTable[indices[i]]);
  }

  const trace = [];
  for (let i = 1; i < DEPTH; i += 1) {
    const term = multiplyPowerOfTwo(baseTable[indices[DEPTH - i]], i - 1);
    trace.push({ kind: 'residual', point: residual });
    trace.push({ kind: 'removed-term', point: term });
    residual = subtractPoint(residual, term);
  }
  trace.push({ kind: 'final-residual', point: residual });

  assert.equal(trace.length, 85);
  assert.equal(trace.filter(item => item.kind === 'residual').length, 42);
  assert.equal(trace.filter(item => item.kind === 'removed-term').length, 42);
  assert.ok(samePoint(trace.at(-1).point,
    multiplyPowerOfTwo(baseTable[indices[0]], DEPTH - 1)));
});

test('12-bit high-coordinate projection keeps all 2710 distinct table points distinct', () => {
  const points = [...tables.values()].flat();
  const shift = 256n - 12n;
  const bins = new Set(points.map(point =>
    (point.x >> shift).toString() + ':' + (point.y >> shift).toString()
  ));
  assert.equal(points.length, 2752);
  assert.equal(bins.size, 2710);
});
