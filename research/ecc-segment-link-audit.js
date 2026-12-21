'use strict';

// Search 6- and 7-round windows in source-faithful secp256k1 Comb trajectories.
// Geometry matches are exploratory; exact endpoint/signature matches are reported separately.
const crypto = require('node:crypto');
const { add, mul, N, P } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

function makeRng(seed) {
  const digest = crypto.createHash('sha256').update(String(seed) + ':ecc-segment-link-audit-v1').digest('hex');
  let state = BigInt('0x' + digest) || 1n;
  const mask = (1n << 256n) - 1n;
  return () => {
    state ^= state << 13n; state &= mask;
    state ^= state >> 7n;
    state ^= state << 17n; state &= mask;
    return state;
  };
}

function pointKey(p) {
  return p === null ? 'O' : p.x.toString(16) + ':' + p.y.toString(16);
}
function subtract(a, b) {
  const neg = b === null ? null : { x: b.x, y: (P - b.y) % P };
  return add(a, neg);
}
function normalized(points) {
  const minX = points.reduce((a,p)=>p.x<a?p.x:a,points[0].x);
  const maxX = points.reduce((a,p)=>p.x>a?p.x: a,points[0].x);
  const minY = points.reduce((a,p)=>p.y<a?p.y:a,points[0].y);
  const maxY = points.reduce((a,p)=>p.y>a?p.y: a,points[0].y);
  const span = [maxX-minX,maxY-minY].reduce((a,b)=>a>b?a:b);
  if (span === 0n) throw new Error('degenerate segment');
  return points.map(p=>[(Number(p.x-minX)/Number(span)),(Number(p.y-minY)/Number(span))]);
}
function shapeDistance(a,b) {
  let sum=0;
  for(let i=0;i<a.length;i++){
    const dx=a[i][0]-b[i][0], dy=a[i][1]-b[i][1];
    sum += dx*dx+dy*dy;
  }
  return Math.sqrt(sum/a.length);
}
function makeSegments(trajectory, sample, length) {
  const out=[];
  for(let start=0;start+length<=43;start++){
    const startPoint = start===0 ? null : trajectory.points[start-1];
    const endPoint = trajectory.points[start+length-1];
    const points = startPoint===null ? trajectory.points.slice(start,start+length) : [startPoint,...trajectory.points.slice(start,start+length)];
    let coefficient = null;
    for(let i=0;i<length;i++) coefficient = add(coefficient, mul(1n << BigInt(length-1-i), p0[trajectory.digits[42-(start+i)]]));
    const affineEnd = add(mul(1n << BigInt(length), startPoint), coefficient);
    if(pointKey(affineEnd)!==pointKey(endPoint)) throw new Error('segment affine transition mismatch');
    out.push({
      id: sample+':'+start, sample, startRound:start+1, endRound:start+length,
      startKey:pointKey(startPoint), endKey:pointKey(endPoint),
      transitionKey:pointKey(coefficient), shape:normalized(points)
    });
  }
  return out;
}
function audit({seed='20261221',samples=16,topMatches=20}={}) {
  if(!Number.isInteger(samples)||samples<4||samples>64) throw new Error('samples must be 4..64');
  if(!Number.isInteger(topMatches)||topMatches<1||topMatches>100) throw new Error('topMatches must be 1..100');
  const next=makeRng(seed), paths=[];
  for(let i=0;i<samples;i++){
    let scalar=0n;
    while(scalar===0n||scalar>=N) scalar=next();
    const digits=scalarDigits(scalar);
    const trajectory=buildTrajectory(digits);
    if(trajectory.scalar!==scalar) throw new Error('scalar reconstruction mismatch');
    paths.push({digits,trajectory});
  }
  const summary=[];
  const candidates=[];
  for(const length of [6,7]){
    const segments=paths.flatMap((p,i)=>makeSegments({...p.trajectory,digits:p.digits},i,length));
    const transitionGroups=new Map(), endpointStarts=new Map();
    for(const s of segments){
      if(!transitionGroups.has(s.transitionKey)) transitionGroups.set(s.transitionKey,[]);
      transitionGroups.get(s.transitionKey).push(s.id);
      if(!endpointStarts.has(s.startKey)) endpointStarts.set(s.startKey,[]);
      endpointStarts.get(s.startKey).push(s.id);
    }
    const exactTransitionGroups=[...transitionGroups.values()].filter(g=>g.length>1);
    let exactEndpointLinks=0;
    for(const s of segments){
      const nexts=endpointStarts.get(s.endKey)||[];
      exactEndpointLinks += nexts.filter(id=>id.split(':')[0]!==String(s.sample)).length;
    }
    let comparisons=0, best=[];
    for(let i=0;i<segments.length;i++){
      for(let j=i+1;j<segments.length;j++){
        if(segments[i].sample===segments[j].sample) continue;
        // The first window starts at the point at infinity, which has no affine
        // coordinates. Exclude it from shape comparisons rather than comparing
        // L points against L+1 points; exact endpoint/transition audits keep it.
        if(segments[i].shape.length!==segments[j].shape.length) continue;
        const distance=shapeDistance(segments[i].shape,segments[j].shape);
        comparisons++;
        if(best.length<topMatches||distance<best[best.length-1].distance){
          best.push({length,a:segments[i].id,b:segments[j].id,distance});
          best.sort((a,b)=>a.distance-b.distance);
          if(best.length>topMatches)best.pop();
        }
      }
    }
    candidates.push(...best);
    summary.push({
      segmentRounds:length,
      segments:segments.length,
      firstSegmentGeometryPoints:segments.find(s=>s.startRound===1).shape.length,
      subsequentSegmentGeometryPoints:segments.find(s=>s.startRound===2).shape.length,
      crossScalarShapeComparisons:comparisons,
      exactRepeatedTransitionGroups:exactTransitionGroups.length,
      exactRepeatedTransitionExamples:exactTransitionGroups.slice(0,10),
      exactCrossScalarEndpointLinks:exactEndpointLinks,
      bestCrossScalarShapeDistance:best.length?best[0].distance:null
    });
  }
  // Build a mixed 6/7-round endpoint graph. This catches links missed by
  // comparing each window length in isolation.
  const mixed = [6,7].flatMap(length => paths.flatMap((p,i) =>
    makeSegments({...p.trajectory,digits:p.digits},i,length).map(s=>({...s,length}))
  ));
  const mixedStarts = new Map();
  for (const s of mixed) {
    if (!mixedStarts.has(s.startKey)) mixedStarts.set(s.startKey,[]);
    mixedStarts.get(s.startKey).push(s);
  }
  const mixedLinks = { total:0, sameScalar:0, crossScalar:0, byLengthPair:{} };
  for (const a of mixed) {
    for (const b of (mixedStarts.get(a.endKey)||[])) {
      if (a.id===b.id) continue;
      mixedLinks.total++;
      const same = a.sample===b.sample;
      if (same) mixedLinks.sameScalar++; else mixedLinks.crossScalar++;
      const key = a.length+'->'+b.length;
      if (!mixedLinks.byLengthPair[key]) mixedLinks.byLengthPair[key]={total:0,sameScalar:0,crossScalar:0};
      mixedLinks.byLengthPair[key].total++;
      if (same) mixedLinks.byLengthPair[key].sameScalar++; else mixedLinks.byLengthPair[key].crossScalar++;
    }
  }
  candidates.sort((a,b)=>a.distance-b.distance);
  return {
    curve:'secp256k1',
    seed:String(seed),
    samples,
    source:'Ecc/eth.js source-faithful 43-round recurrence R <- 2R + p0[digit]; no final p0[64] offset is included in the 43 intermediate states',
    segmentDefinition:'Each length-L segment contains its incoming state plus L successive states. Its exact affine transition is R_end = 2^L * R_start + C.',
    geometryMethod:'Independent translation and one shared positive uniform scale per segment; no rotation, reflection, axis swap, or nonlinear warp. The first window begins at infinity and is excluded from shape-distance comparisons because it has L affine points rather than L+1; it remains included in exact transition and endpoint audits. Lower distance means more similar sampled polylines.',
    summaries:summary,
    mixedLengthEndpointLinks:mixedLinks,
    topCrossScalarShapeMatches:candidates.slice(0,topMatches),
    interpretation:'Exact repeated transition signatures mean the same group contribution C, not a recovered scalar. Exact cross-scalar endpoint links are stronger than visual matches. Geometric nearest neighbours are exploratory and require a permutation/null comparison before being treated as non-random structure.'
  };
}
if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={audit,shapeDistance,normalized};
