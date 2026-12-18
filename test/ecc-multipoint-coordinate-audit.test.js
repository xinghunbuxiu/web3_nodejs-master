'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,featureRow,FEATURES,OFFSETS}=require('../research/ecc-multipoint-coordinate-audit');
const {mul,G,N,add}=require('../research/ecc-coordinate-leakage-audit');

test('multipoint sequence features are deterministic and finite-field exact',()=>{
  const q=mul(12345n),points=[];
  let p=q;for(let i=0;i<OFFSETS;i++){points.push(p);p=add(p,G);}
  const a=featureRow(points),b=featureRow(points);
  assert.deepEqual(a,b);
  assert.deepEqual(Object.keys(a).sort(),FEATURES.slice().sort());
  for(const value of Object.values(a))assert.ok(Number.isInteger(value)&&value>=0&&value<2**32);
  assert.equal(mul(N),null);
});

test('multipoint audit is deterministic and includes both negative controls',()=>{
  const a=audit({samples:100,seed:'123'}),b=audit({samples:100,seed:'123'});
  assert.deepEqual(a,b);
  assert.equal(a.sequence,'Q+jG, j=0..7');
  for(const bit of a.labelBits)for(const feature of a.features){
    const row=a.results[bit][feature];
    assert.equal(row.observed.testSamples,20);
    assert.ok(row.observed.heldOutBalancedAccuracy>=0&&row.observed.heldOutBalancedAccuracy<=1);
    assert.ok(row.shuffledLabelControl.heldOutMutualInformationBits>=0);
    assert.ok(row.shuffledCoordinateControl.heldOutMutualInformationBits>=0);
  }
});

test('multipoint audit rejects unbounded sample counts',()=>{
  assert.throws(()=>audit({samples:99}),/100\.\.2048/);
  assert.throws(()=>audit({samples:2049}),/100\.\.2048/);
});
