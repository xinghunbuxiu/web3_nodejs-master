'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {audit,makeRng,bin,fit,predict,balancedAccuracy,permutation}=require('../research/ecc-targeted-feature-confirmation');

test('targeted confirmation is deterministic and reports only public-feature metrics',()=>{
  const a=audit({seed:'unit-42',trainSamples:100,testSamples:100,permutations:99});
  const b=audit({seed:'unit-42',trainSamples:100,testSamples:100,permutations:99});
  assert.deepEqual(a,b);
  assert.equal(a.preregisteredHypothesis.feature,'ddx1Top32');
  assert.equal(a.preregisteredHypothesis.scalarBit,42);
  assert.equal(a.training.samples,100);
  assert.equal(a.independentTest.samples,100);
  assert.equal(Object.hasOwn(a,'scalars'),false);
  assert.equal(Object.hasOwn(a,'privateKeys'),false);
  assert.ok(a.observed.approximate95PercentInterval[0]<=a.observed.balancedAccuracy);
  assert.ok(a.observed.approximate95PercentInterval[1]>=a.observed.balancedAccuracy);
});

test('targeted confirmation separates invalid bin from valid uint32 values',()=>{
  assert.equal(bin(0xffffffff),15);
  assert.equal(bin(0x100000000),16);
});

test('majority classifier and balanced accuracy handle both labels',()=>{
  const model=fit([0,0,0x10000000,0x10000000],[0,0,1,1]);
  assert.deepEqual(predict(model,[0,0x10000000]),[0,1]);
  assert.equal(balancedAccuracy([0,1],[0,1]),1);
});

test('permutation test is deterministic and bounded',()=>{
  const next=makeRng('fixed','permutation-test');
  const result=permutation([0,0,1,1],[0,0,1,1],99,next);
  assert.ok(result.pValue>0&&result.pValue<=1);
  assert.equal(result.pValue,(result.exceedances+1)/100);
});

test('targeted confirmation rejects invalid workload parameters',()=>{
  assert.throws(()=>audit({trainSamples:99}),/trainSamples/);
  assert.throws(()=>audit({permutations:98}),/permutations/);
});

test('targeted confirmation CLI emits parseable JSON with a real newline',()=>{
  const output=execFileSync(process.execPath,[require.resolve('../research/ecc-targeted-feature-confirmation.js')],{
    input:JSON.stringify({seed:'cli-json',trainSamples:100,testSamples:100,permutations:99}),
    encoding:'utf8'
  });
  assert.doesNotThrow(()=>JSON.parse(output));
  assert.equal(output.endsWith('\\n'),true);
});
