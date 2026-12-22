'use strict';
// Tests whether similarity-invariant, within-fragment shape fingerprints carry
// useful adjacency information for seven 7-point fragments.
// Synthetic scalars are fixtures only; no scalar digits are reported or inferred.
const crypto=require('node:crypto');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||64),seed=String(input.seed||'20270181');
if(!Number.isInteger(samples)||samples<8||samples>512)throw new Error('samples must be 8..512');
const mask=(1n<<256n)-1n;
let state=BigInt('0x'+crypto.createHash('sha256').update(seed+':transition-shape-audit').digest('hex'))||1n;
function next(){state^=state<<13n;state&=mask;state^=state>>7n;state^=state<<17n;state&=mask;return state;}
function fixture(){let k=0n;while(k===0n||k>=N)k=next();return buildTrajectory(scalarDigits(k)).points;}
function point2(p,origin){return{x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200};}
function descriptor(raw){
 const p=raw.map((v,i)=>i?point2(v,raw[0]):{x:0,y:0});
 const edges=[];for(let i=1;i<p.length;i++)edges.push(Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y));
 const total=edges.reduce((a,b)=>a+b,0)||1;
 const lengths=edges.map(x=>Math.log(Math.max(x/total,1e-15)));
 const turns=[];for(let i=1;i<edges.length;i++){
  const ax=p[i].x-p[i-1].x,ay=p[i].y-p[i-1].y,bx=p[i+1].x-p[i].x,by=p[i+1].y-p[i].y;
  turns.push(Math.atan2(ax*by-ay*bx,ax*bx+ay*by));
 }
 return [...lengths,...turns];
}
function dist(a,b){let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-b[i])**2;return Math.sqrt(s/a.length);}
function reverse(a){return [...a].reverse();}
function rank(values,index){return 1+values.filter((v,i)=>i!==index&&v<values[index]).length;}
function transform(points,s,i){
 const angle=((s*37+i*53+13)%359)*Math.PI/180,scale=.3+((s*17+i*31+9)%151)/100;
 const origin=points[0],c=Math.cos(angle),sn=Math.sin(angle);
 return points.map(p=>{const x=Number(p.x-origin.x)/2**200,y=Number(p.y-origin.y)/2**200;return{x:scale*(x*c-y*sn),y:scale*(x*sn+y*c)};});
}
const rows=[];
for(let s=0;s<samples;s++){
 const pts=fixture();if(pts.length!==43)throw Error('expected 43 states');
 const pieces=Array.from({length:7},(_,i)=>pts.slice(i*6,i*6+7));
 const features=pieces.map((p,i)=>descriptor(transform(p,s,i)));
 const directed=[];
 for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b){
  const f=dist(features[a],features[b]);
  const r=dist(descriptor(reverse(transform(pieces[a],s,a))),features[b]);
  directed.push({a,b,cost:Math.min(f,r)});
 }
 const trueRanks=[];
 for(let a=0;a<6;a++){
  const candidates=directed.filter(v=>v.a===a).sort((x,y)=>x.cost-y.cost);
  trueRanks.push(1+candidates.findIndex(v=>v.b===a+1));
 }
 const trueCosts=[],nonCosts=[];
 for(const v of directed)(v.b===v.a+1?trueCosts:nonCosts).push(v.cost);
 rows.push({sample:s,meanTrueAdjacentDescriptorDistance:trueCosts.reduce((a,b)=>a+b,0)/trueCosts.length,
  meanNonAdjacentDescriptorDistance:nonCosts.reduce((a,b)=>a+b,0)/nonCosts.length,
  directedJoinTop1:trueRanks.filter(x=>x===1).length,
  directedJoinTop3:trueRanks.filter(x=>x<=3).length,
  sixTrueJoinRanks:trueRanks});
}
const rankCounts={};for(let k=1;k<=6;k++)rankCounts[k]=rows.reduce((n,r)=>n+r.sixTrueJoinRanks.filter(x=>x===k).length,0);
const total=rows.length*6;
const report={
 experiment:'similarity-invariant within-fragment shape fingerprint adjacency test',
 curve:'secp256k1',seed,samples,fragmentCount:7,pointsPerFragment:7,sharedBoundaryCount:6,
 transforms:'each fragment independently rotated, uniformly scaled, translated; no reflection',
 descriptors:'six log-normalized consecutive chord lengths plus five signed turning angles; descriptor distance is a diagnostic heuristic, not an ECC invariant',
 candidatePolicy:'for each source fragment, rank all six other fragments as its successor using descriptor distance; compare forward and reversed source traversal',
 results:{
  directedJoinTop1:rows.reduce((n,r)=>n+r.directedJoinTop1,0)+'/'+total,
  directedJoinTop3:rows.reduce((n,r)=>n+r.directedJoinTop3,0)+'/'+total,
  randomTop1Baseline:'1/6 = 16.67%',
  rankCounts,
  meanTrueAdjacentDescriptorDistance:rows.reduce((n,r)=>n+r.meanTrueAdjacentDescriptorDistance,0)/samples,
  meanNonAdjacentDescriptorDistance:rows.reduce((n,r)=>n+r.meanNonAdjacentDescriptorDistance,0)/samples
 },
 interpretation:'If true adjacency ranks do not beat the 1/6 baseline consistently across independent fixtures, these within-fragment shape fingerprints do not provide a reliable ordering signal. This test does not reconstruct coordinates or infer any private scalar.',
 rows
};
process.stdout.write(JSON.stringify(report,null,2)+'\\n');
