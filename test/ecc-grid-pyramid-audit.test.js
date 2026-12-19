'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {P}=require('../research/ecc-coordinate-leakage-audit');
const {DEFAULT_GRID_WIDTH,gridCoordinate,mapPointToGrid,downsampleGridPoint,summarize,tablePoints,audit}=require('../research/ecc-grid-pyramid-audit');
const {mul}=require('../research/ecc-coordinate-leakage-audit');

test('1000 divided by 3 yields 333 cells and one-cell remainder',()=>{
  const p=downsampleGridPoint({x:999,y:998},3);
  assert.deepEqual(p,{x:333,y:332,remainderX:0,remainderY:2});
  const r=summarize([mul(1n),mul(2n),mul(3n)],1000,3);
  assert.equal(r.widthDivisionQuotient,333);
  assert.equal(r.widthDivisionRemainder,1);
  assert.equal(r.coarseGridWidth,334);
});
test('field coordinates map into the requested finite grid',()=>{
  assert.equal(gridCoordinate(0n,1000),0);
  assert.equal(gridCoordinate(P-1n,1000),999);
  const point=mapPointToGrid(mul(1n),1000);
  assert.ok(point.x>=0&&point.x<1000&&point.y>=0&&point.y<1000);
});
test('quotient and per-cell remainders reconstruct every grid point exactly',()=>{
  const points=[mul(1n),mul(2n),mul(3n),mul(7n),mul(11n)];
  for(const factor of [2,3,5,7,10]){
    const result=summarize(points,1000,factor);
    assert.equal(result.exactReconstructionWithRemainders,true);
    assert.ok(result.maxCoordinateLossInGridUnits<=factor-1);
    assert.ok(result.convexHullVertexCountBefore>=3);
    assert.ok(result.convexHullAreaBefore>0);
    assert.ok(result.convexHullAreaRelativeErrorPpm>=0);
    assert.ok(result.convexHullPerimeterRelativeErrorPpm>=0);
  }
});
test('public Comb table fixture contains 43 groups of 64 points',()=>{
  assert.equal(tablePoints().length,43*64);
});
test('grid pyramid audit is deterministic and compares Comb table against random public points',()=>{
  const a=audit({seed:'123',randomSamples:20,factors:[2,3,5]});
  const b=audit({seed:'123',randomSamples:20,factors:[2,3,5]});
  assert.deepEqual(a,b);
  assert.deepEqual(a.datasets.map(x=>x.name),['comb-public-table','random-public-points']);
  assert.equal(a.datasets[0].rawPointCount,2752);
  assert.ok(a.datasets.every(d=>d.results.every(r=>r.exactReconstructionWithRemainders)));
});
test('invalid grid dimensions and factors are rejected',()=>{
  assert.throws(()=>gridCoordinate(1n,1),/grid width/);
  assert.throws(()=>downsampleGridPoint({x:1,y:2},1),/factor/);
  assert.throws(()=>summarize([],1000,3),/at least two/);
  assert.throws(()=>audit({randomSamples:9}),/10\.\.4096/);
});
