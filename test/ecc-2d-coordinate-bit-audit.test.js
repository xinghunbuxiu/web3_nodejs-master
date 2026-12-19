'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,bin,cell,fit,predict,balancedAccuracy}=require('../research/ecc-2d-coordinate-bit-audit');
const {INVALID_FEATURE}=require('../research/ecc-multipoint-coordinate-audit');

test('two-dimensional bins cover coordinate values and invalid sentinels',()=>{
  assert.equal(bin(0),0);assert.equal(bin(0xffffffff),7);assert.equal(bin(INVALID_FEATURE),8);
  assert.equal(cell(0,0),0);assert.equal(cell(0xffffffff,0xffffffff),7*9+7);
});
test('2D majority classifier learns a deterministic synthetic interaction',()=>{
  const xs=[0,0,0xffffffff,0xffffffff],ys=[0,0xffffffff,0,0xffffffff],labels=[0,1,1,0];
  const model=fit(xs,ys,labels);
  assert.deepEqual(predict(model,xs,ys),labels);
  assert.equal(balancedAccuracy(predict(model,xs,ys),labels),1);
});
test('audit is deterministic and keeps evaluator labels out of predictor output',()=>{
  const a=audit({seed:'123',trainSamples:100,testSamples:100,permutations:99});
  const b=audit({seed:'123',trainSamples:100,testSamples:100,permutations:99});
  assert.deepEqual(a,b);
  assert.deepEqual(a.hypothesis.features,['ddx1Top32','ddy1Top32']);
  assert.equal(a.hypothesis.scalarBit,42);
  assert.equal(a.independentTest.samples,100);
  assert.equal('labels' in a,false);
  assert.ok(a.observed.balancedAccuracy>=0&&a.observed.balancedAccuracy<=1);
  assert.ok(a.permutation.pValue>=0&&a.permutation.pValue<=1);
  assert.equal(typeof a.passesAllControls,'boolean');
});
test('independent seed changes the generated experiment result',()=>{
  const a=audit({seed:'123',trainSamples:100,testSamples:100,permutations:99});
  const b=audit({seed:'124',trainSamples:100,testSamples:100,permutations:99});
  assert.notDeepEqual(a.observed,b.observed);
});
test('invalid workloads are rejected',()=>{
  assert.throws(()=>audit({trainSamples:99}),/trainSamples/);
  assert.throws(()=>audit({testSamples:5000}),/testSamples/);
  assert.throws(()=>audit({permutations:10}),/permutations/);
});
