'use strict';
// Seven-piece reassembly identifiability audit. Uses only public synthetic scalars
// to generate source-faithful secp256k1 trajectories; no key recovery is attempted.
const crypto = require('node:crypto');
const fs = require('node:fs');
const { scalarDigits, buildTrajectory, N } = require('./ecc-trajectory-scale-audit');

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const samples = Number(input.samples || 32);
const seed = String(input.seed || '20270141');
if (!Number.isInteger(samples) || samples < 1 || samples > 512) throw new Error('samples must be 1..512');

const mask = (1n << 256n) - 1n;
const digest = crypto.createHash('sha256').update(seed + ':ecc-seven-piece-boundary-reassembly-v2').digest('hex');
let rng = BigInt('0x' + digest) || 1n;
function next() {
  rng ^= rng << 13n; rng &= mask;
  rng ^= rng >> 7n;
  rng ^= rng << 17n; rng &= mask;
  return rng;
}
function nextScalar() {
  let k = 0n;
  while (k === 0n || k >= N) k = next();
  return k;
}
const norm = p => Math.hypot(p.x, p.y);
const rotateScale = (p, angle, scale) => ({
  x: scale * (p.x * Math.cos(angle) - p.y * Math.sin(angle)),
  y: scale * (p.x * Math.sin(angle) + p.y * Math.cos(angle))
});
const sub = (a,b) => ({x:a.x-b.x,y:a.y-b.y});
const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y});
const mul = (a,s) => ({x:a.x*s,y:a.y*s});

// Fit q = a*p + b, where a is a 2-D rotation plus uniform scale.
// Complex arithmetic gives the least-squares similarity transform.
function fitSimilarity(source, target) {
  const n = source.length;
  const mean = points => points.reduce((v,p)=>add(v,p),{x:0,y:0});
  const ms = mul(mean(source),1/n), mt = mul(mean(target),1/n);
  let den=0, ar=0, ai=0;
  for(let i=0;i<n;i++){
    const p=sub(source[i],ms), q=sub(target[i],mt);
    den += p.x*p.x+p.y*p.y;
    ar += p.x*q.x+p.y*q.y;
    ai += p.x*q.y-p.y*q.x;
  }
  if(den < 1e-24) throw new Error('degenerate matched anchors');
  const a={x:ar/den,y:ai/den};
  const apply=p=>({x:a.x*p.x-a.y*p.y+mt.x-a.x*ms.x+a.y*ms.y,
                   y:a.y*p.x+a.x*p.y+mt.y-a.y*ms.x-a.x*ms.y});
  return {apply, scale:Math.hypot(a.x,a.y), rotationRadians:Math.atan2(a.y,a.x)};
}
function quantile(values,q){
  const s=[...values].sort((a,b)=>a-b);
  return s[Math.floor((s.length-1)*q)];
}
function makePieces(points, overlap) {
  // Seven pieces; each downstream piece repeats exactly 'overlap' boundary states.
  const uniqueTotal=points.length;
  const base=Math.floor(uniqueTotal/7), extra=uniqueTotal%7;
  const unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0));
  const pieces=[];
  let cursor=0;
  for(let i=0;i<7;i++){
    const start=i===0?0:cursor-overlap;
    const end=i===0?unique[i]-1:cursor+unique[i]-1;
    pieces.push({index:i+1,start,end});
    cursor=i===0?end+1:cursor+unique[i];
  }
  if(cursor!==points.length) throw new Error('partition does not cover all route states');
  return pieces;
}
function localize(points, start, end) {
  const origin=points[start];
  const raw=points.slice(start,end+1).map(p=>({
    x:Number(p.x-origin.x)/2**200,
    y:Number(p.y-origin.y)/2**200
  }));
  const scale=Math.max(...raw.map(norm));
  if(!(scale>0)) throw new Error('degenerate piece');
  return {origin,scale,local:raw.map(p=>mul(p,1/scale))};
}

const rows=[];
for(let si=0;si<samples;si++){
  const scalar=nextScalar();
  const trajectory=buildTrajectory(scalarDigits(scalar));
  const points=trajectory.points;
  if(points.length!==43) throw new Error('expected 43 retained round states');
  for(const overlap of [1,2,3]){
    const ranges=makePieces(points,overlap);
    const pieces=ranges.map(r=>({...r,...localize(points,r.start,r.end)}));
    const pairResults=[];
    for(let pi=1;pi<pieces.length;pi++){
      const prev=pieces[pi-1], curr=pieces[pi];
      const shared=overlap;
      const sourceAnchors=curr.local.slice(0,shared);
      const targetAnchors=Array.from({length:shared},(_,j)=>{
        const p=points[curr.start+j];
        return {x:Number(p.x-prev.origin.x)/2**200/prev.scale,
                y:Number(p.y-prev.origin.y)/2**200/prev.scale};
      });
      let fit;
      if(overlap===1){
        // One point determines translation only. Preserve arbitrary unit scale/orientation.
        const shift=sub(targetAnchors[0],sourceAnchors[0]);
        fit={apply:p=>add(p,shift),scale:1,rotationRadians:0};
      } else {
        fit=fitSimilarity(sourceAnchors,targetAnchors);
      }
      const residuals=curr.local.map((p,j)=>{
        const globalPoint=points[curr.start+j];
        const expected={x:Number(globalPoint.x-prev.origin.x)/2**200/prev.scale,
                        y:Number(globalPoint.y-prev.origin.y)/2**200/prev.scale};
        const got=fit.apply(p);
        return norm(sub(got,expected));
      });
      pairResults.push({
        downstreamPiece:curr.index,
        matchedPoints:shared,
        fittedScale:fit.scale,
        fittedRotationRadians:fit.rotationRadians,
        anchorRms:Math.sqrt(residuals.slice(0,shared).reduce((s,v)=>s+v*v,0)/shared),
        allPieceRms:Math.sqrt(residuals.reduce((s,v)=>s+v*v,0)/residuals.length),
        allPieceMax:Math.max(...residuals)
      });
    }
    rows.push({sample:si,overlap,rangeCount:ranges.length,
      ranges1Based:ranges.map(r=>[r.start+1,r.end+1]),pairResults});
  }
}
const summaries=[1,2,3].map(overlap=>{
  const pairs=rows.filter(r=>r.overlap===overlap).flatMap(r=>r.pairResults);
  const rms=pairs.map(p=>p.allPieceRms), max=pairs.map(p=>p.allPieceMax);
  return {
    sharedMatchedPoints:overlap,
    pairComparisons:pairs.length,
    medianAllPieceRms:quantile(rms,0.5),
    p95AllPieceRms:quantile(rms,0.95),
    medianAllPieceMax:quantile(max,0.5),
    p95AllPieceMax:quantile(max,0.95),
    maxObservedAllPieceError:Math.max(...max)
  };
});
const report={
  experiment:'seven-piece boundary reassembly identifiability v2',
  curve:'secp256k1',seed,samples,
  route:'43 intermediate states from source-faithful 43-round comb trajectory',
  partition:'seven pieces; each downstream piece repeats 1, 2, or 3 exact source boundary states',
  method:'Each piece is independently translated to its first state and normalized by its own maximum radius. Adjacent pieces are aligned using the stated number of shared states. One-point alignment fits translation only; two/three-point alignment fits a 2-D rotation, translation, and uniform scale. Residuals are checked across every point in the downstream piece against exact source coordinates expressed in the previous piece frame.',
  numericalMethod:'Subtract BigInt coordinates before Number conversion; normalize relative vectors by 2^200 and each piece scale.',
  mathematicalExpectation:{
    oneMatchedPoint:'translation only; rotation and scale remain underdetermined',
    twoDistinctMatchedPoints:'uniquely determine an orientation-preserving 2-D similarity transform, assuming exact correspondences and noncoincident points',
    threeOrMoreMatchedPoints:'overdetermine the similarity transform and provide a consistency/residual check'
  },
  summaries,
  rows,
  interpretation:'This is a geometric identifiability and numerical reconstruction test only. It does not infer or recover an ECC private scalar.'
};
process.stdout.write(JSON.stringify(report,null,2)+'\n');
