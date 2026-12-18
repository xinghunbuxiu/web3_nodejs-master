'use strict';

// Regression checks for the original ECC point-cloud visualization.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const POINTS = fs.readFileSync(path.join(ROOT, 'Ecc/points.js'), 'utf8');
const SKETCH = fs.readFileSync(path.join(ROOT, 'Ecc/sketch2.js'), 'utf8');

function readTables() {
  const declarations = [...POINTS.matchAll(/const\\s+(p\\d+)\\s*=\\s*\\[/g)];
  const tables = new Map();
  for (let i = 0; i < declarations.length; i += 1) {
    const start = declarations[i].index + declarations[i][0].length;
    const end = i + 1 < declarations.length ? declarations[i + 1].index : POINTS.length;
    const points = [...POINTS.slice(start, end).matchAll(
      /x:\\s*BigInt\\(["']0x([0-9a-f]+)["']\\),\\s*y:\\s*BigInt\\(["']0x([0-9a-f]+)["']\\)/gi
    )].slice(0, 64).map(m => ({ x: BigInt('0x' + m[1]), y: BigInt('0x' + m[2]) }));
    tables.set(Number(declarations[i][1].slice(1)), points);
  }
  return tables;
}

const tables = readTables();
const allPoints = [...tables.values()].flat();

test('the sketch2 projection is a 4-bit-per-coordinate lossy quantization', () => {
  const match = SKETCH.match(/const\\s+xyScale\\s*=\\s*BigInt\\(['"]0x([0-9a-f]+)['"]\\)/i);
  assert.ok(match, 'xyScale literal must be present');
  const scale = BigInt('0x' + match[1]);
  assert.equal(scale, (1n << 252n) - 1n);

  for (const points of tables.values()) {
    for (const point of points) {
      const xBucket = point.x / scale;
      const yBucket = point.y / scale;
      assert.ok(xBucket >= 0n && xBucket <= 15n);
      assert.ok(yBucket >= 0n && yBucket <= 15n);
    }
  }
});

test('the 43 active source tables contain 2710 unique points and 42 boundary duplicates', () => {
  assert.equal(tables.size, 43);
  const occurrences = new Map();
  for (const [layer, points] of tables) {
    assert.equal(points.length, 64, 'p' + layer);
    for (const point of points) {
      const key = point.x.toString(16) + ':' + point.y.toString(16);
      occurrences.set(key, (occurrences.get(key) || 0) + 1);
    }
  }
  const repeated = [...occurrences.values()].filter(count => count > 1);
  assert.equal(occurrences.size, 2710);
  assert.equal(repeated.length, 42);
  assert.ok(repeated.every(count => count === 2));
});

test('sketch2 duplicates the lookTables layer and omits p42 from its point-cloud list', () => {
  const match = SKETCH.match(/const\\s+allPoints\\s*=\\s*\\[([\\s\\S]*?)\\];/);
  assert.ok(match, 'allPoints list must be present');
  const names = [...match[1].matchAll(/\\b(lookTables|p\\d+)\\b/g)].map(m => m[1]);
  assert.equal(names.length, 43);
  assert.equal(names[0], 'lookTables');
  assert.ok(names.includes('p0'));
  assert.equal(names.at(-1), 'p41');
  assert.ok(!names.includes('p42'));
});

test('coordinate-resolution audit distinguishes coarse visual bins from full-precision points', () => {
  const expected = new Map([
    [4, 256],
    [8, 2660],
    [12, 2710],
    [16, 2710],
    [32, 2710],
    [128, 2710],
    [256, 2710],
  ]);

  for (const [bits, expectedCount] of expected) {
    const shift = BigInt(256 - bits);
    const projected = new Set(allPoints.map(point =>
      (point.x >> shift).toString(16) + ':' + (point.y >> shift).toString(16)
    ));
    assert.equal(projected.size, expectedCount, bits + '-bit coordinate projection');
  }
});
