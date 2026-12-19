'use strict';

// Expected public-curve-point occupancy of a coarse coordinate grid cell.
// This is a distribution-level estimate, not an exact count for a particular cell.
const {N}=require('./ecc-coordinate-leakage-audit');

function estimateCellCandidates({gridWidth,curvePointCount=N-1n}={}){
  if(!Number.isSafeInteger(gridWidth)||gridWidth<1||gridWidth>1000000)throw Error('gridWidth must be an integer in 1..1000000');
  if(typeof curvePointCount!=='bigint'||curvePointCount<=0n)throw Error('curvePointCount must be a positive bigint');
  const cells=BigInt(gridWidth)*BigInt(gridWidth);
  const numerator=curvePointCount,denominator=cells;
  const floor=numerator/denominator,remainder=numerator%denominator;
  const bitLength=numerator.toString(2).length;
  const log2Estimate=Math.log2(Number(numerator>>BigInt(Math.max(0,bitLength-53))))+Math.max(0,bitLength-53)-2*Math.log2(gridWidth);
  return {
    curve:'secp256k1',
    gridWidth,
    cellCount:cells.toString(),
    publicCurvePointCount:numerator.toString(),
    expectedCandidatesNumerator:numerator.toString(),
    expectedCandidatesDenominator:denominator.toString(),
    expectedCandidatesFloor:floor.toString(),
    hasFractionalExpectedCandidate:remainder!==0n,
    expectedCandidatesApprox:Number(numerator>>BigInt(Math.max(0,bitLength-53)))/Number(denominator)*2**Math.max(0,bitLength-53),
    expectedCandidatesLog2:log2Estimate
  };
}

if(require.main===module){
  const input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');
  process.stdout.write(JSON.stringify(estimateCellCandidates(input),null,2));
  process.stdout.write(String.fromCharCode(10));
}
module.exports={estimateCellCandidates};
