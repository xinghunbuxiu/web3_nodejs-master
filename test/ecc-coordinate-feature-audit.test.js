'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,add,mul,G,P,N}=require('../research/ecc-coordinate-feature-audit');
const neg=p=>({x:p.x,y:(P-p.y)%P});
test('secp256k1 point arithmetic preserves known generator relations',()=>{
  assert.equal(mul(N),null);
  assert.deepEqual(mul(1n),G);
  assert.deepEqual(add(mul(2n),mul(3n)),mul(5n));
});
test('public offset is a reversible translation, not a new independent observation',()=>{
  const scalars=[1n,2n,17n,0x123456789abcdefn,N-1n];
  const offsets=[1n,256n,2n**43n,2n**129n];
  for(const d of scalars){const q=mul(d);for(const m of offsets){
    const shifted=add(q,mul(m));
    assert.deepEqual(shifted,mul((d+m)%N));
    assert.deepEqual(add(shifted,neg(mul(m))),q);
  }}
});
test('offset sequences obey the group composition law',()=>{
  const d=0xabcdef123456789n,a=2n**43n,b=2n**86n,q=mul(d);
  assert.deepEqual(add(add(q,mul(a)),mul(b)),add(q,mul(a+b)));
  assert.deepEqual(add(add(q,mul(a)),mul(b)),mul(d+a+b));
});
test('coordinate audit is deterministic and reports only public-coordinate diagnostics',()=>{
  const a=audit({samples:32,seed:'77'}), b=audit({samples:32,seed:'77'});
  assert.deepEqual(a,b); assert.equal(a.samples,32);
  assert.deepEqual(Object.keys(a.correlationsWithScalarLsb).sort(),['xLow','xTop','yLow','yTop']);
  assert.equal(a.shiftedPointCoordinateStats.length,5);
  assert.ok(a.shiftedPointCoordinateStats.every(x=>x.meanAbsTopDelta>=0));
});
test('audit rejects undersized and oversized runs',()=>{
  assert.throws(()=>audit({samples:31})); assert.throws(()=>audit({samples:10001}));
});
