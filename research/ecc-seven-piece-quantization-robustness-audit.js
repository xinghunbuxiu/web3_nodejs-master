'use strict';
// Quantization robustness of independently normalized seven-piece route reassembly.
// This audit measures finite-resolution sensitivity after ideal anchor correspondence.
const crypto=require('node:crypto');
const fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||32),seed=String(input.seed||'20270151');
if(!Number.isInteger(samples)||samples<1||samples>512)throw new Error('samples must be 1..512');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-seven-piece-quantization-v1').digest('hex');
let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const mul=(a,s)=>({x:a.x*s,y:a.y*s}),norm=p=>Math.hypot(p.x,p.y);
const quant=(p,q)=>({x:Math.round(p.x/q)*q,y:Math.round(p.y/q)*q});
function fit(src,dst){
 const n=src.length,mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/n);
 const ms=mean(src),md=mean(dst);let den=0,re=0,im=0;
 for(let i=0;i<n;i++){const p=sub(src[i],ms),d=sub(dst[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*d.x+p.y*d.y;im+=p.x*d.y-p.y*d.x;}
 if(den<1e-24)throw new Error('degenerate anchors');
 const a={x:re/den,y:im/den};
 return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});
}
function partition(){
 // 43 unique route states, 7 pieces, 3 shared states at each boundary.
 const counts=[7,6,6,6,6,6,6],out=[];let cursor=0;
 for(let i=0;i<7;i++){const start=i===0?0:cursor-3;const end=i===0?6:cursor+counts[i]-1;out.push({start,end});cursor=i===0?7:cursor+counts[i];}
 if(cursor!==43)throw Error('partition coverage mismatch');return out;
}
const grids=[0.01,0.001,0.0001,0.00001,0];
const results=[];
for(let s=0;s<samples;s++){
 const t=buildTrajectory(scalarDigits(randomScalar())),points=t.points,ranges=partition();
 const pieces=ranges.map(({start,end})=>{
  const o=points[start],raw=points.slice(start,end+1).map(p=>({x:Number(p.x-o.x)/2**200,y:Number(p.y-o.y)/2**200}));
  const scale=Math.max(...raw.map(norm));return {start,end,o,scale,local:raw.map(p=>mul(p,1/scale))};
 });
 for(const grid of grids)for(const anchors of [2,3])for(let i=1;i<7;i++){
  const prev=pieces[i-1],cur=pieces[i];
  const src=cur.local.slice(0,anchors).map(p=>quant(p,grid));
  const dst=Array.from({length:anchors},(_,j)=>quant(prev.local[prev.local.length-anchors+j],grid));
  const apply=fit(src,dst);
  const residuals=cur.local.map((p,j)=>{
   const got=apply(quant(p,grid));
   const absolute=points[cur.start+j];
   const expected=quant({x:Number(absolute.x-prev.o.x)/2**200/prev.scale,y:Number(absolute.y-prev.o.y)/2**200/prev.scale},grid);
   return norm(sub(got,expected));
  });
  results.push({sample:s,grid,anchors,piece:i+1,rms:Math.sqrt(residuals.reduce((a,v)=>a+v*v,0)/residuals.length),max:Math.max(...residuals)});
 }
}
function q(a,p){const x=[...a].sort((u,v)=>u-v);return x[Math.floor((x.length-1)*p)];}
const summaries=[];
for(const grid of grids)for(const anchors of [2,3]){
 const v=results.filter(r=>r.grid===grid&&r.anchors===anchors);
 summaries.push({coordinateGrid:grid,matchedPoints:anchors,pairComparisons:v.length,medianRms:q(v.map(x=>x.rms),.5),p95Rms:q(v.map(x=>x.rms),.95),maxRms:Math.max(...v.map(x=>x.rms)),medianMaxError:q(v.map(x=>x.max),.5),p95MaxError:q(v.map(x=>x.max),.95)});
}
process.stdout.write(JSON.stringify({experiment:'seven-piece quantization robustness',curve:'secp256k1',seed,samples,partition:'seven pieces with three shared boundary states; 43 unique source states',method:'Independently normalize each piece; quantize both coordinate frames to the stated grid; fit an orientation-preserving 2D similarity transform from two or three corresponding anchors; measure residual over the entire downstream piece.',coordinateGridMeaning:'0 means no quantization; 0.01..0.00001 are rounding steps in independently normalized piece coordinates.',summaries,results},null,2)+'\\n');
