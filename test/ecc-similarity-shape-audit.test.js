'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {shapeCompactness,centeredDelta,interval,audit}=require('../research/ecc-similarity-shape-audit');
const {P}=require('../research/ecc-coordinate-leakage-audit');
const mod=x=>((x%P)+P)%P;
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' != '+b);
const points=Array.from({length:8},(_,i)=>({x:BigInt(100+17*i+3*i*i),y:BigInt(700+31*i+5*i*i)}));
test('shape descriptor is invariant to modular translation',()=>{
 const t=points.map(q=>({x:mod(q.x+123456789n),y:mod(q.y+987654321n)}));
 close(shapeCompactness(points),shapeCompactness(t));
});
test('shape descriptor is invariant to reflection, axis swap and quarter-turn',()=>{
 const reflect=points.map(q=>({x:mod(-q.x),y:mod(-q.y)}));
 const swap=points.map(q=>({x:q.y,y:q.x}));
 const turn=points.map(q=>({x:mod(-q.y),y:q.x}));
 close(shapeCompactness(points),shapeCompactness(reflect));
 close(shapeCompactness(points),shapeCompactness(swap));
 close(shapeCompactness(points),shapeCompactness(turn));
});
test('shape descriptor is scale invariant when modular geodesic branches do not change',()=>{
 const scaled=points.map(q=>({x:q.x*7n,y:q.y*7n}));
 close(shapeCompactness(points),shapeCompactness(scaled));
});
test('centered modular difference chooses shortest signed representative',()=>{
 assert.equal(centeredDelta(0n,P-1n),-1n);
 assert.equal(centeredDelta(P-1n,0n),1n);
});
test('descriptor rejects malformed point clouds',()=>{
 assert.throws(()=>shapeCompactness(points.slice(1)),/exactly eight/);
 assert.throws(()=>shapeCompactness([null,...points.slice(1)]),/malformed/);
});
test('audit is deterministic and emits no evaluator labels',()=>{
 const a=audit({seed:'shape-test',trainSamples:100,testSamples:100,permutations:99});
 const b=audit({seed:'shape-test',trainSamples:100,testSamples:100,permutations:99});
 assert.deepEqual(a,b);
 assert.equal('labels' in a,false);
 assert.equal(a.hypothesis.targetScalarBit,42);
 assert.equal(a.independentTest.samples,100);
 assert.ok(a.observed.balancedAccuracy>=0&&a.observed.balancedAccuracy<=1);
 assert.ok(a.permutation.pValue>=0&&a.permutation.pValue<=1);
});
test('audit rejects invalid workload sizes',()=>{
 assert.throws(()=>audit({trainSamples:99}),/trainSamples/);
 assert.throws(()=>audit({testSamples:3000}),/testSamples/);
 assert.throws(()=>audit({permutations:10}),/permutations/);
});

test('balanced-accuracy interval remains non-degenerate at extreme class recalls',()=>{
 const result=interval([1,1],[1,0]);
 assert.equal(result.balancedAccuracy,0.5);
 assert.ok(result.approximate95PercentInterval[0]<0.5);
 assert.ok(result.approximate95PercentInterval[1]>0.5);
});
