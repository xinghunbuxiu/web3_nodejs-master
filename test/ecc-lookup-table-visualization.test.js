'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parseTables, render } = require('../research/ecc-lookup-table-visualization');

test('parses the 43 source lookup tables without converting coordinates to Number', () => {
  const tables = parseTables(fs.readFileSync('Ecc/points.js','utf8'));
  assert.equal(tables.length,43);
  assert.deepEqual(tables.map(t=>t.points.length),[65,...Array(42).fill(64)]);
  assert.equal(tables.reduce((n,t)=>n+t.points.length,0),2753);
  assert.equal(typeof tables[0].points[0].x,'bigint');
});

test('renders all tables under one shared coordinate transform', () => {
  const tables = parseTables(fs.readFileSync('Ecc/points.js','utf8'));
  const result = render(tables);
  assert.match(result.matrix,/p42/);
  assert.match(result.scatter,/overlay/);
  assert.equal(result.summary.sharedGlobalTransform,true);
  assert.equal(result.summary.perTableRescaling,false);
  assert.equal(result.summary.temporalTrajectoryClaim,false);
  assert.equal(result.summary.totalPoints,2753);
});
