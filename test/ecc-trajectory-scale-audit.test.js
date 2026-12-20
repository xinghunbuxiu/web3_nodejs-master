'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {SCALE_BITS,buildTrajectory,audit}=require('../research/ecc-trajectory-scale-audit');

test('43-round ECC trajectory has the expected number of accumulated points',()=>{
  const {points,scalar}=buildTrajectory(Array.from({length:43},(_,i)=>(i*17+3)%64));
  assert.equal(points.length,43);
  assert.ok(scalar>0n);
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
