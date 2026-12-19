'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {N}=require('../research/ecc-coordinate-leakage-audit');
const {estimateCellCandidates}=require('../research/ecc-grid-quotient-candidate-estimate');

test('coarse grid cell candidate estimate uses curve points divided by cell count',()=>{
  const result=estimateCellCandidates({gridWidth:334});
  assert.equal(result.cellCount,String(334*334));
  assert.equal(result.publicCurvePointCount,String(N-1n));
  assert.equal(BigInt(result.expectedCandidatesFloor),(N-1n)/BigInt(334*334));
  assert.ok(result.expectedCandidatesLog2>238&&result.expectedCandidatesLog2<240);
});

test('finer grids reduce expected ambiguity but do not imply uniqueness',()=>{
  const fine=estimateCellCandidates({gridWidth:1000});
  const coarse=estimateCellCandidates({gridWidth:100});
  assert.ok(BigInt(fine.expectedCandidatesFloor)<BigInt(coarse.expectedCandidatesFloor));
  assert.ok(BigInt(fine.expectedCandidatesFloor)>1n);
  assert.ok(BigInt(coarse.expectedCandidatesFloor)>1n);
});

test('candidate estimate rejects invalid parameters',()=>{
  assert.throws(()=>estimateCellCandidates({gridWidth:0}),/gridWidth/);
  assert.throws(()=>estimateCellCandidates({gridWidth:2,curvePointCount:1}),/curvePointCount/);
});
