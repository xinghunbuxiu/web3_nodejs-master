'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {DEFAULT_SCALES,splitCoordinate,describePublicPoint,pairGeometry,audit}=require('../research/ecc-multiscale-coordinate-audit');
const {mul,G,P}=require('../research/ecc-coordinate-leakage-audit');

test('quotient and signed remainder reconstruct centered coordinates exactly at every scale',()=>{
  for(const value of [0n,1n,2n,P/2n,P/2n+1n,P-1n])for(const scale of DEFAULT_SCALES){
    const row=splitCoordinate(value,scale);
    assert.equal(BigInt(row.quotient)*BigInt(scale)+BigInt(row.remainder),BigInt(row.centered));
    assert.ok(BigInt(row.remainder)>-BigInt(scale)&&BigInt(row.remainder)<BigInt(scale));
  }
});
test('public-point multiscale description validates secp256k1 points and reconstructs exactly',()=>{
  const result=describePublicPoint(mul(123456789n));
  assert.equal(result.isOnSecp256k1,true);
  assert.equal(result.levels.length,DEFAULT_SCALES.length);
  assert.ok(result.levels.every(x=>x.exactReconstruction));
});
test('ordinary integer quotient coordinates are not silently treated as curve points',()=>{
  const result=describePublicPoint(G,[3]);
  assert.equal(result.isOnSecp256k1,true);
  assert.equal(result.levels[0].exactReconstruction,true);
  assert.equal(typeof result.levels[0].quotientIsCurvePoint,'boolean');
});
test('coordinate remainder is bounded by scale minus one for a point cloud',()=>{
  const points=[mul(1n),mul(2n),mul(3n),mul(17n)];
  for(const scale of DEFAULT_SCALES){
    const result=pairGeometry(points,scale);
    assert.equal(result.allCoordinatesWithinBound,true);
    assert.ok(BigInt(result.maxAbsoluteCoordinateRemainder)<=BigInt(scale-1));
    assert.equal(result.pairwiseDistancePairs,6);
    assert.ok(BigInt(result.maxPairwiseSquaredDistanceRelativeErrorPpm)>=0n);
  }
});
test('audit is deterministic, bounded, and reports reconstruction separately from curve membership',()=>{
  const a=audit({samples:20,seed:'123'}),b=audit({samples:20,seed:'123'});
  assert.deepEqual(a,b);
  assert.equal(a.results.length,DEFAULT_SCALES.length);
  assert.ok(a.results.every(x=>x.allReconstructedExactly&&x.allCoordinatesWithinBound));
  assert.ok(a.interpretation.includes('does not infer a scalar'));
});
test('invalid coordinates, scales, and sample counts are rejected',()=>{
  assert.throws(()=>splitCoordinate(P,3),/canonical field element/);
  assert.throws(()=>splitCoordinate(1n,1),/scale/);
  assert.throws(()=>describePublicPoint(null),/finite affine/);
  assert.throws(()=>describePublicPoint(G,[]),/non-empty/);
  assert.throws(()=>audit({samples:9}),/10\.\.4096/);
});

test('quotient-only remainder enumeration uses curve equation without scalar input',()=>{
  const {enumerateCurveRemainders,splitCoordinate}=require('../research/ecc-multiscale-coordinate-audit');
  const point=mul(1234567n);
  for(const scale of [2,3,7,16,31,64]){
    const sx=splitCoordinate(point.x,scale),sy=splitCoordinate(point.y,scale);
    const result=enumerateCurveRemainders(sx.quotient,sy.quotient,scale);
    assert.ok(result.candidateCount>=1);
    assert.ok(result.candidates.some(c=>BigInt(c.x)===BigInt(sx.centered)&&BigInt(c.y)===BigInt(sy.centered)));
  }
});
test('quotient-only curve filtering remains unique at scales 127 and 256',()=>{
  const {enumerateCurveRemainders,splitCoordinate}=require('../research/ecc-multiscale-coordinate-audit');
  for(const scalar of [1234567n,987654321n,0x123456789abcdefn]){
    const point=mul(scalar);
    for(const scale of [127,256]){
      const sx=splitCoordinate(point.x,scale),sy=splitCoordinate(point.y,scale);
      const result=enumerateCurveRemainders(sx.quotient,sy.quotient,scale);
      assert.equal(result.candidateCount,1);
      assert.equal(BigInt(result.candidates[0].x),BigInt(sx.centered));
      assert.equal(BigInt(result.candidates[0].y),BigInt(sy.centered));
    }
  }
});
test('quotient-only candidate enumeration rejects malformed inputs',()=>{
  const {enumerateCurveRemainders}=require('../research/ecc-multiscale-coordinate-audit');
  assert.throws(()=>enumerateCurveRemainders('1.2','3',4),/signed integer/);
  assert.throws(()=>enumerateCurveRemainders('1','3',1),/scale/);
});
