'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,pairwiseMeanDistance}=require('../research/ecc-cross-scalar-shape-audit');

test('cross-scalar shape audit is deterministic and reports a preregistered shuffled-order null',()=>{
  const input={seed:'cross-shape-test',samples:8,permutations:99};
  const a=audit(input),b=audit(input);
  assert.deepEqual(a,b);
  assert.equal(a.curve,'secp256k1');
  assert.equal(a.orderedPointsPerPath,43);
  assert.equal(a.pairCount,28);
  assert.equal(a.permutations,99);
  assert.ok(a.observedMeanPairwiseRmsDistance>=0);
  assert.ok(a.shuffledOrderNullMean>=0);
  assert.ok(a.lowerTailPermutationP>0&&a.lowerTailPermutationP<=1);
  assert.match(a.allowedTransforms,/no rotation, reflection/);
});

test('pairwise trajectory distance compares corresponding round indices',()=>{
  const a=Array.from({length:43},(_,i)=>[i/42,i/42]);
  const b=Array.from({length:43},(_,i)=>[i/42,i/42]);
  assert.equal(pairwiseMeanDistance([a,b]),0);
});

test('cross-scalar shape audit rejects invalid workloads',()=>{
  assert.throws(()=>audit({samples:7}),/samples/);
  assert.throws(()=>audit({samples:8,permutations:98}),/permutations/);
});
