'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,shapeDistance}=require('../research/ecc-segment-link-audit');

test('6/7-round segment audit is deterministic and verifies exact affine transitions',()=>{
  const input={seed:'segment-link-test',samples:4,topMatches:5};
  const a=audit(input),b=audit(input);
  assert.deepEqual(a,b);
  assert.equal(a.summaries.length,2);
  assert.deepEqual(a.summaries.map(x=>x.segmentRounds),[6,7]);
  assert.deepEqual(a.summaries.map(x=>x.firstSegmentGeometryPoints),[6,7]);
  assert.deepEqual(a.summaries.map(x=>x.subsequentSegmentGeometryPoints),[7,8]);
  assert.equal(a.summaries[0].segments,4*(43-6+1));
  assert.equal(a.summaries[1].segments,4*(43-7+1));
  assert.deepEqual(a.summaries.map(x=>x.crossScalarShapeComparisons),[8214,7776]);
  assert.ok(a.summaries.every(x=>x.crossScalarShapeComparisons>0));
  assert.ok(a.mixedLengthEndpointLinks.total>0);
  assert.ok(a.mixedLengthEndpointLinks.sameScalar>0);
  assert.equal(a.mixedLengthEndpointLinks.crossScalar,0);
  assert.deepEqual(Object.keys(a.mixedLengthEndpointLinks.byLengthPair).sort(),['6->6','6->7','7->6','7->7']);
  assert.ok(a.topCrossScalarShapeMatches.length>0);
  assert.ok(a.topCrossScalarShapeMatches.every(x=>x.distance>=0));
});

test('shape distance is zero for identical normalized paths',()=>{
  const p=[[0,0],[0.5,0.5],[1,1]];
  assert.equal(shapeDistance(p,p),0);
});
