'use strict';

// Integer multi-scale geometry audit. The public feature API accepts affine
// points only; scalar values are used solely by audit() to synthesize fixtures.
const {mul,G,P,N}=require('./ecc-coordinate-leakage-audit');
const DEFAULT_SCALES=[2,3,5,7,11,16,31,64,127,256];
const mod=(a)=>((a%P)+P)%P;
function centered(v){return v>P/2n?v-P:v;}
function truncDiv(a,b){return a<0n?-((-a)/b):a/b;}
function splitCoordinate(value,scale){
  if(typeof value!=='bigint'||value<0n||value>=P)throw Error('coordinate must be a canonical field element');
  if(!Number.isSafeInteger(scale)||scale<2||scale>65536)throw Error('scale must be an integer in 2..65536');
  const signed=centered(value),s=BigInt(scale),quotient=truncDiv(signed,s),remainder=signed-quotient*s;
  return {quotient:quotient.toString(),remainder:remainder.toString(),reconstructed:(quotient*s+remainder).toString(),centered:signed.toString()};
}
function remainderValues(quotient,scale){
  const q=BigInt(quotient),s=BigInt(scale),values=[];
  const low=q<0n?-(s-1n):q>0n?0n:-(s-1n);
  const high=q>0n?s-1n:q<0n?0n:s-1n;
  for(let r=low;r<=high;r++)values.push(q*s+r);
  return values;
}
function enumerateCurveRemainders(quotientX,quotientY,scale){
  if(!Number.isSafeInteger(scale)||scale<2||scale>65536)throw Error('scale must be an integer in 2..65536');
  if(!/^-?[0-9]+$/.test(String(quotientX))||! /^-?[0-9]+$/.test(String(quotientY)))throw Error('quotients must be signed integer strings');
  const xs=remainderValues(quotientX,scale),ys=remainderValues(quotientY,scale);
  const half=P/2n,candidates=[],yBySquare=new Map();
  // Index y candidates by y² mod p. This is equivalent to testing every
  // (x,y) pair, but reduces the search from O(scale²) to O(scale).
  for(const y of ys){
    if(y < -half || y > half)continue;
    const key=mod(y*y).toString();
    const bucket=yBySquare.get(key)||[];
    bucket.push(y);
    yBySquare.set(key,bucket);
  }
  for(const x of xs){
    if(x < -half || x > half)continue;
    const target=mod(x*x*x+7n).toString();
    for(const y of yBySquare.get(target)||[])candidates.push({x:x.toString(),y:y.toString()});
  }
  return {scale,candidateCount:candidates.length,candidates};
}
function describePublicPoint(point,scales=DEFAULT_SCALES){
  if(!point||typeof point.x!=='bigint'||typeof point.y!=='bigint')throw Error('expected a finite affine public point');
  if(point.x<0n||point.x>=P||point.y<0n||point.y>=P)throw Error('point coordinates must be canonical field elements');
  if(!Array.isArray(scales)||scales.length===0||scales.some(s=>!Number.isSafeInteger(s)||s<2||s>65536))throw Error('scales must be non-empty integers in 2..65536');
  const x=centered(point.x),y=centered(point.y);
  const curveResidual=mod(point.y*point.y-point.x*point.x*point.x-7n);
  const levels=scales.map(scale=>{
    const sx=splitCoordinate(point.x,scale),sy=splitCoordinate(point.y,scale);
    const qx=BigInt(sx.quotient),qy=BigInt(sy.quotient),s=BigInt(scale);
    const rx=BigInt(sx.remainder),ry=BigInt(sy.remainder);
    const rebuiltX=qx*s+rx,rebuiltY=qy*s+ry;
    const quotientResidual=mod(qy*qy-qx*qx*qx-7n);
    return {scale,quotientX:qx.toString(),quotientY:qy.toString(),remainderX:rx.toString(),remainderY:ry.toString(),
      exactReconstruction:rebuiltX===x&&rebuiltY===y,
      maxAbsRemainder:(rx<0n?-rx:rx)>(ry<0n?-ry:ry)?(rx<0n?-rx:rx).toString():(ry<0n?-ry:ry).toString(),
      quotientCurveResidual:quotientResidual.toString(),quotientIsCurvePoint:quotientResidual===0n};
  });
  return {isOnSecp256k1:curveResidual===0n,curveResidual:curveResidual.toString(),centeredX:x.toString(),centeredY:y.toString(),levels};
}
function pairGeometry(points,scale){
  let maxCoordinateError=0n,sumSquaredError=0n;
  const coords=points.map(p=>({x:centered(p.x),y:centered(p.y)}));
  const s=BigInt(scale),quantized=[];
  for(let i=0;i<coords.length;i++){
    const qx=truncDiv(coords[i].x,s),qy=truncDiv(coords[i].y,s);
    const ex=coords[i].x-qx*s,ey=coords[i].y-qy*s;
    quantized.push({x:qx*s,y:qy*s});
    for(const e of [ex,ey]){const a=e<0n?-e:e;if(a>maxCoordinateError)maxCoordinateError=a;sumSquaredError+=e*e;}
  }
  // Compare every pairwise squared Euclidean distance before and after
  // quantization. Integer ppm avoids floating-point loss at 256-bit scale.
  let maxDistanceErrorPpm=0n,sumDistanceErrorPpm=0n,pairCount=0;
  for(let i=0;i<coords.length;i++)for(let j=i+1;j<coords.length;j++){
    const dx=coords[i].x-coords[j].x,dy=coords[i].y-coords[j].y;
    const qdx=quantized[i].x-quantized[j].x,qdy=quantized[i].y-quantized[j].y;
    const original=dx*dx+dy*dy,after=qdx*qdx+qdy*qdy;
    if(original===0n)continue;
    const delta=after>=original?after-original:original-after;
    const ppm=(delta*1000000n)/original;
    if(ppm>maxDistanceErrorPpm)maxDistanceErrorPpm=ppm;
    sumDistanceErrorPpm+=ppm;pairCount++;
  }
  const count=BigInt(points.length*2);
  return {scale,maxAbsoluteCoordinateRemainder:maxCoordinateError.toString(),
    coordinateRemainderBound:(s-1n).toString(),
    rmsRemainderSquaredNumerator:sumSquaredError.toString(),rmsRemainderSquaredDenominator:count.toString(),
    pairwiseDistancePairs:pairCount,maxPairwiseSquaredDistanceRelativeErrorPpm:maxDistanceErrorPpm.toString(),
    meanPairwiseSquaredDistanceRelativeErrorPpm:pairCount? (sumDistanceErrorPpm/BigInt(pairCount)).toString():'0',
    allCoordinatesWithinBound:maxCoordinateError<=s-1n};
}
function rng(seed){
  const mask=(1n<<256n)-1n;let x=(BigInt(seed)&mask)||1n;
  return()=>{x^=x<<13n;x&=mask;x^=x>>7n;x&=mask;x^=x<<17n;x&=mask;return x;};
}
function audit({samples=512,seed='20261230',scales=DEFAULT_SCALES}={}){
  if(!Number.isInteger(samples)||samples<10||samples>4096)throw Error('samples must be 10..4096');
  if(!Array.isArray(scales)||scales.length===0||scales.some(s=>!Number.isSafeInteger(s)||s<2||s>65536))throw Error('scales must be non-empty integers in 2..65536');
  const next=rng(seed),points=[];
  for(let i=0;i<samples;i++){const d=(next()%(N-1n))+1n;points.push(mul(d));}
  const perScale=scales.map(scale=>{
    const rows=points.map(p=>describePublicPoint(p,[scale]).levels[0]);
    const geometry=pairGeometry(points,scale);
    const exact=rows.every(r=>r.exactReconstruction);
    const zeroRemainder=rows.filter(r=>r.remainderX==='0'&&r.remainderY==='0').length;
    const quotientCurveCount=rows.filter(r=>r.quotientIsCurvePoint).length;
    return {...geometry,sampleCount:samples,exactReconstructionCount:rows.filter(r=>r.exactReconstruction).length,
      zeroRemainderCount:zeroRemainder,quotientStillOnCurveCount:quotientCurveCount,
      quotientCurvePointRate:quotientCurveCount/samples,allReconstructedExactly:exact};
  });
  // A separate public-only reconstruction test: discard the true remainders,
  // enumerate all sign-consistent remainder pairs, and retain curve solutions.
  // Bounded to scales <=256 and at most 128 points to keep CI cost predictable.
  const candidateSampleCount=Math.min(samples,128);
  const candidateRecovery=scales.filter(s=>s<=256).map(scale=>{
    let totalCandidates=0,unique=0,missing=0;
    for(const point of points.slice(0,candidateSampleCount)){
      const sx=splitCoordinate(point.x,scale),sy=splitCoordinate(point.y,scale);
      const result=enumerateCurveRemainders(sx.quotient,sy.quotient,scale);
      totalCandidates+=result.candidateCount;
      if(result.candidateCount===1)unique++;
      if(result.candidateCount===0)missing++;
    }
    return {scale,sampleCount:candidateSampleCount,totalCurveCandidates:totalCandidates,
      meanCurveCandidates:totalCandidates/candidateSampleCount,
      uniquelyReconstructedCount:unique,missingCount:missing};
  });
  return {curve:'secp256k1',samples,seed:String(seed),scales:scales.slice(),
    quotientOnlyRemainderRecovery:candidateRecovery,
    coordinateConvention:'Canonical field coordinates are mapped to centered integer representatives in [-p/2,p/2], then divided toward zero: z=s*q+r.',
    results:perScale,
    interpretation:'Exact reconstruction uses both quotient and remainder and is an arithmetic identity, not a search. The remainder magnitude is bounded by scale-1. Quotient coordinates are not generally curve points. This audit tests integer quantization geometry only; it does not infer a scalar or recover a private key.',
    controls:'Independent random scalar-generated public points are sampled with a fixed deterministic PRNG seed. Re-run with independent seeds and compare against shuffled point order before claiming any stable point-cloud pattern.'};
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2));}
module.exports={DEFAULT_SCALES,centered,splitCoordinate,enumerateCurveRemainders,describePublicPoint,pairGeometry,audit};
