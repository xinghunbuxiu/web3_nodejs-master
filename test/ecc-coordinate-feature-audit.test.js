'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,add,mul,G,P,N}=require('../research/ecc-coordinate-feature-audit');
test('secp256k1 point arithmetic preserves known generator relations',()=>{
  assert.equal(mul(N),null);
  assert.deepEqual(mul(1n),G);
  assert.deepEqual(add(mul(2n),mul(3n)),mul(5n));
});
test('coordinate audit is deterministic and reports only public-coordinate diagnostics',()=>{
  const a=audit({samples:32,seed:'77'}), b=audit({samples:32,seed:'77'});
  assert.deepEqual(a,b);
  assert.equal(a.samples,32);
  assert.deepEqual(Object.keys(a.correlationsWithScalarLsb).sort(),['xLow','xTop','yLow','yTop']);
  assert.equal(a.shiftedPointCoordinateStats.length,5);
  assert.ok(a.shiftedPointCoordinateStats.every(x=>x.meanAbsTopDelta>=0));
});
test('audit rejects undersized and oversized runs',()=>{
  assert.throws(()=>audit({samples:31}));
  assert.throws(()=>audit({samples:10001}));
});
