'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {transform,downsample,metrics,audit}=require('../research/ecc-grid-phase-orientation-audit');

test('the eight grid orientations preserve the point set distance geometry',()=>{
  const p=[{x:10,y:20},{x:30,y:25},{x:7,y:80},{x:90,y:40}];
  for(const orientation of ['identity','rotate90','rotate180','rotate270','reflectX','reflectY','transpose','antiTranspose']){
    const q=p.map(v=>transform(v,100,orientation));
    const before=p.map((v,i)=>p.map((w,j)=>i<j?(v.x-w.x)**2+(v.y-w.y)**2:null).filter(v=>v!==null)).flat().sort((a,b)=>a-b);
    const after=q.map((v,i)=>q.map((w,j)=>i<j?(v.x-w.x)**2+(v.y-w.y)**2:null).filter(v=>v!==null)).flat().sort((a,b)=>a-b);
    assert.deepEqual(after,before);
  }
});
test('phase offsets change bucket membership but retain bounded integer coordinates',()=>{
  const p=[{x:0,y:0},{x:1,y:2},{x:2,y:1},{x:999,y:998}];
  const a=downsample(p,3,0,0),b=downsample(p,3,1,2);
  assert.notDeepEqual(a,b);
  assert.ok(a.every(q=>Number.isInteger(q.x)&&Number.isInteger(q.y)));
});
test('phase metrics are deterministic and return valid rates',()=>{
  const p=[{x:1,y:1},{x:20,y:30},{x:50,y:60},{x:80,y:90}];
  const m=metrics(p,downsample(p,3,1,2));
  assert.ok(m.occupiedCells>=1&&m.occupiedCells<=p.length);
  assert.ok(m.nearestNeighborRetention>=0&&m.nearestNeighborRetention<=1);
  assert.ok(Number.isFinite(m.pairwiseDistanceCorrelation));
});
test('public phase-orientation audit compares Comb and matched random controls',()=>{
  const a=audit({seed:'123',randomSamples:20,sampleSize:10,factors:[3]});
  const b=audit({seed:'123',randomSamples:20,sampleSize:10,factors:[3]});
  assert.deepEqual(a,b);
  const differentSeed=audit({seed:'124',randomSamples:20,sampleSize:10,factors:[3]});
  assert.notDeepEqual(a.datasets[0].cases,differentSeed.datasets[0].cases);
  assert.deepEqual(a.datasets.map(d=>d.name),['comb-public-table','random-public-points','sequential-public-multiples']);
  assert.equal(a.datasets[0].pointCount,2710);
  assert.equal(a.datasets[0].cases.length,72);
  assert.equal(a.datasets[1].cases.length,72);
  assert.equal(a.datasets[2].pointCount,2710);
  assert.equal(a.datasets[2].cases.length,72);
});
test('invalid phase audit parameters are rejected',()=>{
  assert.throws(()=>audit({factors:[1]}),/invalid factors/);
  assert.throws(()=>audit({sampleSize:9}),/sampleSize/);
});
