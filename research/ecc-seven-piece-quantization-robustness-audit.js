'use strict';
// Tests how anchor spacing and coordinate quantization affect seven-piece route reassembly.
const crypto=require('node:crypto');
const fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||32),seed=String(input.seed||'20270161');
if(!Number.isInteger(samples)||samples<1||samples>512)throw new Error('samples must be 1..512');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-seven-piece-quantization-v2').digest('hex');
let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const mul=(a,s)=>({x:a.x*s,y:a.y*s}),norm=p=>Math.hypot(p.x,p.y);
const quant=(p,q)=>q===0?{x:p.x,y:p.y}:{x:Math.round(p.x/q)*q,y:Math.round(p.y/q)*q};
function fit(src,dst){
 const n=src.length,mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/n);
 const ms=mean(src),md=mean(dst);let den=0,re=0,im=0;
 for(let i=0;i<n;i++){const p=sub(src[i],ms),d=sub(dst[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*d.x+p.y*d.y;im+=p.x*d.y-p.y*d.x;}
 if(den<1e-20)return null;
 const a={x:re/den,y:im/den};
 return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});
}
function partition(overlap){
 const totalUnique=43,base=Math.floor(totalUnique/7),extra=totalUnique%7;
 const unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0)),ranges=[];let cursor=0;
 for(let i=0;i<7;i++){const start=i===0?0:cursor-overlap,end=cursor+unique[i]-1;ranges.push({start,end});cursor+=unique[i];}
 if(cursor!==43)throw new Error('partition must cover 43 unique states');
 return ranges;
}
function makeLocal(points,range){
 const origin=points[range.start],raw=points.slice(range.start,range.end+1).map(p=>({x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200}));
 const scale=Math.max(...raw.map(norm));
 return {start:range.start,end:range.end,origin,scale,local:raw.map(p=>mul(p,1/scale))};
}
const grids=[0,0.01,0.001,0.0001,0.00001],overlaps=[2,3,4,6],records=[];
for(let sample=0;sample<samples;sample++){
 const trajectory=buildTrajectory(scalarDigits(randomScalar())),points=trajectory.points;
 if(points.length!==43)throw new Error('expected 43 trajectory points');
 for(const overlap of overlaps){
  const pieces=partition(overlap).map(r=>makeLocal(points,r));
  for(let pi=1;pi<7;pi++){
   const prev=pieces[pi-1],cur=pieces[pi];
   const srcExact=cur.local.slice(0,overlap);
   const dstExact=prev.local.slice(prev.local.length-overlap);
   const pairs=[];
   for(let i=0;i<overlap;i++)for(let j=i+1;j<overlap;j++){
    pairs.push({i,j,span:norm(sub(srcExact[j],srcExact[i]))});
   }
   pairs.sort((a,b)=>a.span-b.span);
   const nearest=pairs[0],farthest=pairs[pairs.length-1],middle=pairs[Math.floor((pairs.length-1)/2)];
   const cases=[
    {mode:'two-nearest-span',pair:nearest,anchorCount:2},
    {mode:'two-median-span',pair:middle,anchorCount:2},
    {mode:'two-farthest-span',pair:farthest,anchorCount:2},
    {mode:'all-overlap-points',indices:Array.from({length:overlap},(_,i)=>i),anchorCount:overlap}
   ];
   for(const grid of grids)for(const c of cases){
    const indices=c.indices||[c.pair.i,c.pair.j];
    const src=indices.map(i=>srcExact[i]),dst=indices.map(i=>dstExact[i]);
    const anchorSpan=indices.length>1?norm(sub(src[indices.length-1],src[0])):0;
    const qs=src.map(p=>quant(p,grid)),qd=dst.map(p=>quant(p,grid));
    const apply=fit(qs,qd);
    if(!apply){records.push({sample,overlap,grid,mode:c.mode,anchorCount:c.anchorCount,anchorSpan,degenerate:true,rms:null,max:null});continue;}
    const residuals=cur.local.map((p,j)=>{
     const got=apply(quant(p,grid)),absolute=points[cur.start+j];
     const expected={x:Number(absolute.x-prev.origin.x)/2**200/prev.scale,y:Number(absolute.y-prev.origin.y)/2**200/prev.scale};
     return norm(sub(got,expected));
    });
    records.push({sample,overlap,grid,mode:c.mode,anchorCount:c.anchorCount,anchorSpan,degenerate:false,rms:Math.sqrt(residuals.reduce((a,v)=>a+v*v,0)/residuals.length),max:Math.max(...residuals)});
   }
  }
 }
}
function quantile(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const overlap of overlaps)for(const grid of grids)for(const mode of ['two-nearest-span','two-median-span','two-farthest-span','all-overlap-points']){
 const v=records.filter(r=>r.overlap===overlap&&r.grid===grid&&r.mode===mode),valid=v.filter(r=>!r.degenerate);
 const rms=valid.map(r=>r.rms),max=valid.map(r=>r.max),span=v.map(r=>r.anchorSpan);
 summaries.push({overlapPoints:overlap,coordinateGrid:grid,fitMode:mode,pairComparisons:v.length,degenerateFits:v.length-valid.length,medianAnchorSpan:quantile(span,.5),medianRms:quantile(rms,.5),p95Rms:quantile(rms,.95),maxRms:rms.length?Math.max(...rms):null,medianMaxError:quantile(max,.5),p95MaxError:quantile(max,.95)});
}
process.stdout.write(JSON.stringify({experiment:'seven-piece quantization and anchor-spacing robustness v3',curve:'secp256k1',seed,samples,routeStates:43,pieces:7,method:'Each piece independently translated to its first point and normalized by maximum radius. Adjacent pieces share 2, 3, 4, or 6 exact source states. Compare two-point fits using the nearest, median-span, and farthest geometric anchor pairs against fitting all shared points. Quantize local coordinates at several grid sizes, then evaluate residuals against unquantized source coordinates in the previous piece frame.',gridMeaning:'0 is exact floating-point coordinates with no quantization; positive values are rounding steps in independently normalized piece coordinates.',summaries,records},null,2)+'\\n');
