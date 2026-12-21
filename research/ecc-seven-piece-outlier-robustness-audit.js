'use strict';
// Controlled one-bad-correspondence audit for seven-piece secp256k1 trajectory reassembly.
// Synthetic public scalars only; this tests geometric alignment, not private-key recovery.
const crypto = require('node:crypto');
const fs = require('node:fs');
const { scalarDigits, buildTrajectory, N } = require('./ecc-trajectory-scale-audit');
const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const samples = Number(input.samples || 32);
const seed = String(input.seed || '20270171');
const grid = Number(input.grid ?? 0.001);
if (!Number.isInteger(samples) || samples < 1 || samples > 512) throw new Error('samples must be 1..512');
if (!(grid >= 0) || !Number.isFinite(grid)) throw new Error('grid must be a finite non-negative number');

const mask = (1n << 256n) - 1n;
const digest = crypto.createHash('sha256').update(seed + ':ecc-boundary-outlier-v1').digest('hex');
let rng = BigInt('0x' + digest) || 1n;
function next() { rng ^= rng << 13n; rng &= mask; rng ^= rng >> 7n; rng ^= rng << 17n; rng &= mask; return rng; }
function randomScalar() { let k = 0n; while (k === 0n || k >= N) k = next(); return k; }

const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y});
const sub = (a,b) => ({x:a.x-b.x,y:a.y-b.y});
const mul = (a,s) => ({x:a.x*s,y:a.y*s});
const norm = p => Math.hypot(p.x,p.y);
const quant = p => grid === 0 ? {x:p.x,y:p.y} : {x:Math.round(p.x/grid)*grid,y:Math.round(p.y/grid)*grid};

function fitSimilarity(src, dst) {
  if (src.length !== dst.length || src.length < 2) return null;
  const mean = a => mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/a.length);
  const ms=mean(src), md=mean(dst);
  let den=0,re=0,im=0;
  for(let i=0;i<src.length;i++){
    const p=sub(src[i],ms), d=sub(dst[i],md);
    den+=p.x*p.x+p.y*p.y; re+=p.x*d.x+p.y*d.y; im+=p.x*d.y-p.y*d.x;
  }
  if(den<1e-20) return null;
  const a={x:re/den,y:im/den};
  return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,
              y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});
}
function robustFit(src,dst,threshold){
  let best=null;
  for(let i=0;i<src.length;i++) for(let j=i+1;j<src.length;j++){
    const apply=fitSimilarity([src[i],src[j]],[dst[i],dst[j]]);
    if(!apply) continue;
    const residuals=src.map((p,k)=>norm(sub(apply(p),dst[k])));
    const inliers=residuals.filter(v=>v<=threshold).length;
    const loss=residuals.reduce((s,v)=>s+Math.min(v*v,threshold*threshold*16),0);
    if(!best || inliers>best.inliers || (inliers===best.inliers && loss<best.loss))
      best={apply,inliers,loss,residuals};
  }
  return best;
}
function partition(overlap){
  const total=43,base=Math.floor(total/7),extra=total%7;
  const unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0));
  const ranges=[]; let cursor=0;
  for(let i=0;i<7;i++){const start=i===0?0:cursor-overlap; const end=cursor+unique[i]-1; ranges.push({start,end}); cursor+=unique[i];}
  if(cursor!==43) throw new Error('partition must cover 43 unique states');
  return ranges;
}
function localize(points,range){
  const origin=points[range.start];
  const raw=points.slice(range.start,range.end+1).map(p=>({x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200}));
  const scale=Math.max(...raw.map(norm));
  return {start:range.start,end:range.end,origin,scale,local:raw.map(p=>mul(p,1/scale))};
}
const rows=[];
for(let sample=0;sample<samples;sample++){
  const points=buildTrajectory(scalarDigits(randomScalar())).points;
  if(points.length!==43) throw new Error('expected 43 trajectory states');
  for(const overlap of [3,4,6]){
    const pieces=partition(overlap).map(r=>localize(points,r));
    for(let pi=1;pi<7;pi++){
      const prev=pieces[pi-1],cur=pieces[pi];
      const src=cur.local.slice(0,overlap).map(quant);
      const dst=cur.local.slice(0,overlap).map((_,i)=>{
        const p=points[cur.start+i];
        return quant({x:Number(p.x-prev.origin.x)/2**200/prev.scale,y:Number(p.y-prev.origin.y)/2**200/prev.scale});
      });
      const outlierIndex=(sample+pi-1)%overlap;
      const corrupted=dst.map(p=>({...p}));
      const trueTarget=corrupted[outlierIndex];
      let replacement=prev.local[0], far=-1;
      for(const candidate of prev.local){
        const d=norm(sub(candidate,trueTarget));
        if(d>far){far=d;replacement=candidate;}
      }
      corrupted[outlierIndex]=quant(replacement);
      const threshold=grid===0?1e-10:grid*4;
      const allFit=fitSimilarity(src,corrupted);
      const robust=robustFit(src,corrupted,threshold);
      const expected=cur.local.map((_,j)=>{
        const p=points[cur.start+j];
        return {x:Number(p.x-prev.origin.x)/2**200/prev.scale,y:Number(p.y-prev.origin.y)/2**200/prev.scale};
      });
      const measure=apply=>{
        const errors=cur.local.map((p,j)=>norm(sub(apply(quant(p)),expected[j])));
        return {rms:Math.sqrt(errors.reduce((s,v)=>s+v*v,0)/errors.length),max:Math.max(...errors)};
      };
      rows.push({sample,overlap,join:pi,outlierIndex,grid,threshold,
        allPointLeastSquares:allFit?measure(allFit):null,
        robustConsensus:robust?{...measure(robust.apply),inliers:robust.inliers}:null,
        outlierDisplacement:far});
    }
  }
}
function q(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const overlap of [3,4,6]){
  const group=rows.filter(r=>r.overlap===overlap);
  for(const method of ['allPointLeastSquares','robustConsensus']){
    const valid=group.map(r=>r[method]).filter(Boolean);
    const rms=valid.map(x=>x.rms), max=valid.map(x=>x.max);
    summaries.push({sharedPoints:overlap,method,comparisons:valid.length,
      medianRms:q(rms,.5),p95Rms:q(rms,.95),maxRms:rms.length?Math.max(...rms):null,
      medianMaxError:q(max,.5),p95MaxError:q(max,.95),
      medianInliers:method==='robustConsensus'?q(valid.map(x=>x.inliers),.5):null});
  }
}
process.stdout.write(JSON.stringify({
  experiment:'seven-piece single-correspondence outlier robustness v1',curve:'secp256k1',
  seed,samples,grid,routeStates:43,pieces:7,sharedPointCounts:[3,4,6],
  method:'For each adjacent piece join, corrupt exactly one of the known shared correspondences by replacing its target with a distant point from the previous piece. Compare ordinary least-squares similarity fit using all correspondences with a two-anchor maximum-consensus fit. Evaluate the entire downstream piece against exact source coordinates in the previous piece frame.',
  robustThreshold: grid===0?'1e-10':String(grid*4),
  summaries,rows,
  interpretation:'Controlled outlier stress test with oracle-known candidate correspondences. It does not test blind boundary discovery and does not infer an ECC private scalar.'
},null,2)+'\n');
