'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {add,mul,P}=require('../research/ecc-coordinate-leakage-audit');
const {p0}=require('../Ecc/points');
const {N,scalarDigits,buildTrajectory}=require('../research/ecc-trajectory-scale-audit');

function equal(a,b){return a===null||b===null?a===b:a.x===b.x&&a.y===b.y;}
function negate(q){return q===null?null:{x:q.x,y:(P-q.y)%P};}
function sourceCalcPnEquivalent(digits,preOffsetPoint){
  let residual=preOffsetPoint;
  const vertices=[];
  for(let i=1;i<43;i++){
    const term=mul(1n<<BigInt(i-1),p0[digits[43-i]]);
    vertices.push(residual,term);
    residual=add(residual,negate(term));
  }
  vertices.push(residual);
  return {vertices,residual};
}

test('calcPnPoints reverses the pre-offset 43-round result in 42 weighted subtractions',()=>{
  const scalars=[1n,2n,0x123456789abcdefn,(1n<<255n)+123456789n,N-1n];
  for(const scalar of scalars){
    const digits=scalarDigits(scalar);
    const forward=buildTrajectory(digits);
    const reverse=sourceCalcPnEquivalent(digits,forward.preOffsetPoint);
    assert.equal(reverse.vertices.length,85);
    assert.equal(equal(reverse.residual,mul(1n<<42n,p0[digits[0]])),true);
    assert.equal(equal(reverse.residual,forward.points[0]),true);
    assert.equal(equal(reverse.residual,mul(1n<<42n,p0[digits[0]])),true);
    assert.equal(equal(add(reverse.residual,reverse.vertices.slice(1,84).filter((_,i)=>i%2===0).reduce((sum,term)=>add(sum,term),null)),forward.preOffsetPoint),true);
  }
});

test('calcPnPoints input is pre-offset R, not the final offset-adjusted public point',()=>{
  const scalar=(1n<<255n)+123456789n;
  const forward=buildTrajectory(scalarDigits(scalar));
  assert.equal(equal(add(forward.preOffsetPoint,p0[64]),forward.finalPoint),true);
  assert.equal(equal(forward.preOffsetPoint,forward.finalPoint),false);
});
