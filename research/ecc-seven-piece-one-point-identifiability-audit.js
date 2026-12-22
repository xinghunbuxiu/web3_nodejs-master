'use strict';
// Identifiability limit for seven 7-point fragments with one shared endpoint.
// Join residuals are measured at the duplicated endpoints before deduplication.
// Uses source-faithful secp256k1 trajectories from public deterministic fixtures.
// No private-scalar inference is attempted.
const crypto = require('node:crypto');
const fs = require('node:fs');
const { scalarDigits, buildTrajectory, N } = require('./ecc-trajectory-scale-audit');
const input = JSON.parse(require('node:fs').readFileSync(0, 'utf8') || '{}');
const samples = Number(input.samples || 32);
const seed = String(input.seed || '20270161');
if (!Number.isInteger(samples) || samples < 1 || samples > 512) throw new Error('samples must be 1..512');
const mask = (1n << 256n) - 1n;
let rng = BigInt('0x' + crypto.createHash('sha256').update(seed + ':one-point-fragment-identifiability').digest('hex')) || 1n;
function next() { rng ^= rng << 13n; rng &= mask; rng ^= rng >> 7n; rng ^= rng << 17n; rng &= mask; return rng; }
function scalar() { let k = 0n; while (k === 0n || k >= N) k = next(); return k; }
function permutations(items) {
  const out = [];
  function visit(prefix, rest) {
    if (!rest.length) { out.push(prefix); return; }
    for (let i = 0; i < rest.length; i++) visit([...prefix, rest[i]], [...rest.slice(0, i), ...rest.slice(i + 1)]);
  }
  visit([], items);
  return out;
}
const orders = permutations([0,1,2,3,4,5,6]);
const ranges = Array.from({length:7}, (_,i)=>({start:i*6,end:i*6+6}));
function rotateScale(p, angle, scale) {
  return {x:scale*(p.x*Math.cos(angle)-p.y*Math.sin(angle)), y:scale*(p.x*Math.sin(angle)+p.y*Math.cos(angle))};
}
function transformPiece(points, index, sample) {
  const angle = ((sample*37 + index*53 + 11) % 359) * Math.PI / 180;
  const scale = 0.35 + (((sample*19 + index*29 + 7) % 131) / 100);
  const origin = points[0];
  return points.map(p => rotateScale({x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200},angle,scale));
}
function assembleByTranslation(pieces, order) {
  let cursor = {x:0,y:0};
  const assembled = [];
  const joinErrors = [];
  for (let pos=0;pos<order.length;pos++) {
    const piece=pieces[order[pos]], start=piece[0];
    const shift={x:cursor.x-start.x,y:cursor.y-start.y};
    const placed=piece.map(p=>({x:p.x+shift.x,y:p.y+shift.y}));
    if (pos) {
      const prev=assembled[assembled.length-1];
      const joinError=Math.hypot(prev.x-placed[0].x,prev.y-placed[0].y);
      joinErrors.push(joinError);
      if (joinError>1e-12) throw new Error('join failed');
      assembled.push(...placed.slice(1));
    } else assembled.push(...placed);
    cursor=assembled[assembled.length-1];
  }
  return {assembled,joinErrors};
}
function globalEndpointMatch(pieces) {
  const pairs=[];
  for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b) {
    const p=pieces[a][6],q=pieces[b][0];
    if(p.x===q.x&&p.y===q.y)pairs.push([a,b]);
  }
  return pairs;
}
const rows=[];
for(let s=0;s<samples;s++) {
  const points=buildTrajectory(scalarDigits(scalar())).points;
  if(points.length!==43)throw new Error('expected 43 source-faithful states');
  const fragments=ranges.map(r=>points.slice(r.start,r.end+1));
  const globalMatches=globalEndpointMatch(fragments);
  const local=fragments.map((p,i)=>transformPiece(p,i,s));
  let validOrders=0,uniqueGeometries=new Set();
  let minJoinError=Infinity,maxJoinError=0;
  for(const order of orders) {
    const {joinErrors}=assembleByTranslation(local,order);
    const err=joinErrors.length ? Math.max(...joinErrors) : 0;
    if(err<1e-12)validOrders++;
    minJoinError=Math.min(minJoinError,err);maxJoinError=Math.max(maxJoinError,err);
    // An order is a distinct labeled reconstruction even if visual shapes overlap.
    uniqueGeometries.add(order.join(''));
  }
  rows.push({sample:s,sourceStates:43,fragmentCount:7,pointsPerFragment:7,
    sharedStatesInGroundTruth:6,groundTruthGlobalCoordinateEndpointMatches:globalMatches.length,
    shuffledIndependentSimilarityTransforms:true,permutationsTested:orders.length,
    permutationsGeometricallyAssemblable:validOrders,distinctLabeledOrders:uniqueGeometries.size,
    minJoinError,maxJoinError});
}
const log2=n=>Math.log(n)/Math.log(2);
const total=rows.length*orders.length;
const report={
 experiment:'one-shared-point seven-fragment order identifiability limit',
 curve:'secp256k1',seed,samples,
 construction:'43 source-faithful intermediate states are split into seven ordered fragments of seven points each; adjacent ground-truth fragments share exactly one endpoint state (six shared states overall).',
 conditions:{
  commonCoordinateFrame:'When all fragments retain the same coordinate frame, exact endpoint equality reveals the six directed ground-truth joins (assuming no accidental duplicate endpoints).',
  independentSimilarityPerFragment:'Each fragment receives an independent rotation, uniform scale, and translation. With only one shared point, each proposed join imposes two coordinate equations while the relative 2-D similarity has four degrees of freedom. For any proposed ordering, translations can place each next start point on the previous end point without changing fragment-internal geometry.'
 },
 blindOrderTest:{
  candidateOrdersPerSample:orders.length,
  samples,
  totalCandidateOrders:total,
  geometricallyAssemblableOrders:rows.reduce((a,r)=>a+r.permutationsGeometricallyAssemblable,0),
  expectedOrders:total,
  meanAssemblableFraction:rows.reduce((a,r)=>a+r.permutationsGeometricallyAssemblable/orders.length,0)/samples,
  residualJoinTolerance:1e-12,
  orderingAmbiguityBits:log2(orders.length),
  interpretation:'Under independent per-fragment similarity transforms and only one shared endpoint per adjacent pair, all 7! labeled orders can be made into a continuous polyline by translation. Geometry alone therefore does not identify the original order. This is a structural non-identifiability result, not an algorithm failure.'
 },
 rows,
 limits:'Does not test extra side information such as timestamps, fragment IDs, shared coordinate frame, two or more shared points, external landmarks, or a known transition model. No private scalar is recovered.'
};
process.stdout.write(JSON.stringify(report,null,2)+'\n');
