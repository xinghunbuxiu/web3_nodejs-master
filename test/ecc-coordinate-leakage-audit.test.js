'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,add,mul,G,N,LABEL_BITS}=require('../research/ecc-coordinate-leakage-audit');

test('coordinate leakage audit is deterministic and keeps labels evaluator-side',()=>{
  const a=audit({samples:100,seed:'77'}),b=audit({samples:100,seed:'77'});
  assert.deepEqual(a,b);
  assert.equal(a.samples,100);
  assert.deepEqual(a.labelBits,LABEL_BITS);
  assert.equal(a.featureNames.length,4);
  assert.equal(Object.keys(a.results).length,LABEL_BITS.length);
  for(const bit of LABEL_BITS)for(const feature of a.featureNames){
    const row=a.results[bit][feature];
    assert.ok(row.observed.heldOutBalancedAccuracy>=0&&row.observed.heldOutBalancedAccuracy<=1);
    assert.ok(row.observed.heldOutMutualInformationBits>=0);
    assert.ok(row.shuffledLabelControl.heldOutBalancedAccuracy>=0);
    assert.equal(row.observed.testSamples,20);
  }
});
test('secp256k1 arithmetic preserves generator relations',()=>{
  assert.equal(mul(N),null);
  assert.deepEqual(mul(1n),G);
  assert.deepEqual(add(mul(2n),mul(3n)),mul(5n));
});
test('audit rejects sample sizes outside its bounded range',()=>{
  assert.throws(()=>audit({samples:99}),/100\.\.4096/);
  assert.throws(()=>audit({samples:4097}),/100\.\.4096/);
});
