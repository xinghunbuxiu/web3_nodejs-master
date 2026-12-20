'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {N,SCALE_BITS,scalarDigits,buildTrajectory,audit}=require('../research/ecc-trajectory-scale-audit');

test('43-column width-6 comb digits reconstruct a 256-bit scalar exactly',()=>{
  const scalar=(1n<<255n)+123456789n;
  const digits=scalarDigits(scalar);
  const {points,scalar:reconstructedScalar}=buildTrajectory(digits);
  assert.equal(points.length,43);
  assert.equal(reconstructedScalar,scalar);
  assert.ok(scalar<N);
});

test('multi-scale audit is deterministic and keeps one shared geometry scale',()=>{
  const input={seed:'scale-test',samples:4};
  const a=audit(input),b=audit(input);
  assert.deepEqual(a,b);
  assert.deepEqual(a.scaleSummary.map(x=>x.divisorBits),SCALE_BITS);
  assert.equal(a.geometry,'one shared coordinate scale and one shared aspect ratio; no per-axis auto-fit');
  assert.ok(a.scaleSummary.every(x=>x.meanRmsNormalizedPointError>=0));
});

test('multi-scale audit rejects invalid sample counts',()=>{
  assert.throws(()=>audit({samples:3}),/samples/);
});
