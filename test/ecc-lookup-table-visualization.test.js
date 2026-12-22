'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {parseTables,render}=require('../research/ecc-lookup-table-visualization');
test('extracts all source lookup-table coordinates as exact BigInts',()=>{
 const t=parseTables(fs.readFileSync('Ecc/points.js','utf8'));
 assert.equal(t.length,43);assert.deepEqual(t.map(x=>x.points.length),[65,...Array(42).fill(64)]);
 assert.equal(t.reduce((n,x)=>n+x.points.length,0),2753);assert.equal(typeof t[0].points[0].x,'bigint');
});
test('renders table panels and overlay without claiming temporal order',()=>{
 const r=render(parseTables(fs.readFileSync('Ecc/points.js','utf8')));
 assert.match(r.matrix,/p42/);assert.match(r.scatter,/overlay/);assert.equal(r.summary.sharedGlobalTransform,true);
 assert.equal(r.summary.perTableRescaling,false);assert.equal(r.summary.temporalTrajectoryClaim,false);assert.equal(r.summary.totalPoints,2753);
});
