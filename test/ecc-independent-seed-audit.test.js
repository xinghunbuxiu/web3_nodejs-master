'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,FEATURE_NAMES,LABEL_BITS,benjaminiHochberg}=require('../research/ecc-independent-seed-audit');

test('independent-seed audit trains and evaluates on separate scalar sets',()=>{
  const result=audit({seed:'123',trainSamples:100,testSamples:100,permutations:99});
  assert.equal(result.training.samples,100);
  assert.equal(result.independentTest.samples,100);
  assert.notEqual(result.training.seedDomain,result.independentTest.seedDomain);
  assert.equal(result.featureCount,FEATURE_NAMES.length);
  assert.equal(result.comparisonCount,FEATURE_NAMES.length*LABEL_BITS.length);
  assert.equal(result.results.length,result.comparisonCount);
  for(const row of result.results){
    assert.ok(row.independentTestBalancedAccuracy>=0&&row.independentTestBalancedAccuracy<=1);
    assert.ok(row.permutationPValue>0&&row.permutationPValue<=1);
    assert.ok(row.qValueBH>=row.permutationPValue&&row.qValueBH<=1);
    assert.equal(row.testPositiveCount+row.testNegativeCount,100);
  }
});

test('Benjamini-Hochberg adjusted values are monotone in sorted p-value order',()=>{
  const rows=[{pValue:0.04},{pValue:0.001},{pValue:0.02},{pValue:0.5}];
  benjaminiHochberg(rows);
  const sorted=rows.slice().sort((a,b)=>a.pValue-b.pValue);
  for(let i=1;i<sorted.length;i++)assert.ok(sorted[i].qValueBH>=sorted[i-1].qValueBH);
});

test('independent-seed audit rejects invalid sample and permutation sizes',()=>{
  assert.throws(()=>audit({trainSamples:99}),/trainSamples must be/);
  assert.throws(()=>audit({testSamples:4097}),/testSamples must be/);
  assert.throws(()=>audit({permutations:98}),/permutations must be/);
});
