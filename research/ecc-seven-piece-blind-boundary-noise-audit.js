'use strict';
// Blind seven-piece boundary discovery under independent coordinate quantization.
const crypto=require('node:crypto'),fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||32),seed=String(input.seed||'20270191');
if(!Number.isInteger(samples)||samples<1||samples>512)throw new Error('samples must be 1..512');
const grids=[0,0.0001,0.001,0.005,0.01],lengths=[4,5,6];
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-blind-boundary-noise-v1').digest('hex');
let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),mul=(a,s)=>({x:a.x*s,y:a.y*s});
const norm=p=>Math.hypot(p.x,p.y);
function fit(src,dst){
 const mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/a.length),ms=mean(src),md=mean(dst);
 let den=0,re=0,im=0;
 for(let i=0;i<src.length;i++){const p=sub(src[i],ms),d=sub(dst[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*d.x+p.y*d.y;im+=p.x*d.y-p.y*d.x;}
 if(den<1e-20)return null;
 const a={x:re/den,y:im/den};
 return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});
}
function partition(){
 const total=43,base=Math.floor(total/7),extra=total%7,unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0));
 const ranges=[];let cursor=0;
 for(let i=0;i<7;i++){const start=i===0?0:cursor-6,end=cursor+unique[i]-1;ranges.push({start,end});cursor+=unique[i];}
 if(cursor!==43)throw new Error('bad route partition');return ranges;
}
function localize(points,r){
 const origin=points[r.start],raw=points.slice(r.start,r.end+1).map(p=>({x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200}));
 const scale=Math.max(...raw.map(norm));return raw.map(p=>mul(p,1/scale));
}
function quantize(points,grid){return grid===0?points.map(p=>({...p})):points.map(p=>({x:Math.round(p.x/grid)*grid,y:Math.round(p.y/grid)*grid}));}
function score(a,b){
 const apply=fit(a,b);if(!apply)return Infinity;
 let ss=0;for(let i=0;i<a.length;i++){const e=norm(sub(apply(a[i]),b[i]));ss+=e*e;}
 return Math.sqrt(ss/a.length);
}
const rows=[];
for(let sample=0;sample<samples;sample++){
 const points=buildTrajectory(scalarDigits(randomScalar())).points;
 if(points.length!==43)throw new Error('expected 43 states');
 const basePieces=partition().map(r=>({range:r,points:localize(points,r)}));
 for(const grid of grids){
  const pieces=basePieces.map(p=>({...p,points:quantize(p.points,grid)}));
  for(let pi=1;pi<7;pi++){
   const a=pieces[pi-1].points,b=pieces[pi].points;
   for(const length of lengths){
    const candidates=[];
    for(let i=0;i<=a.length-length;i++)for(let j=0;j<=b.length-length;j++)
     candidates.push({leftStart:i,rightStart:j,score:score(a.slice(i,i+length),b.slice(j,j+length))});
    candidates.sort((x,y)=>x.score-y.score);
    const truthLeft=a.length-length,truthRight=0;
    const truthIndex=candidates.findIndex(c=>c.leftStart===truthLeft&&c.rightStart===truthRight);
    const truth=candidates[truthIndex],best=candidates[0],second=candidates[1];
    const threshold=grid===0?1e-9:grid*3,accepted=best.score<=threshold;
    const topTrue=best.leftStart===truthLeft&&best.rightStart===truthRight;
    rows.push({sample,join:pi,grid,windowLength:length,candidateCount:candidates.length,truthRank:truthIndex+1,
     trueCandidateScore:truth?.score??null,bestScore:best?.score??null,secondBestScore:second?.score??null,
     topIsTrue:topTrue,accepted,falseAccept:accepted&&!topTrue,correctAccept:accepted&&topTrue,
     scoreMargin:second?second.score-best.score:null});
   }
  }
 }
}
function q(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const grid of grids)for(const length of lengths){
 const g=rows.filter(r=>r.grid===grid&&r.windowLength===length),ranks=g.map(x=>x.truthRank);
 const accepted=g.filter(x=>x.accepted),correct=g.filter(x=>x.correctAccept);
 summaries.push({grid,windowLength:length,joins:g.length,candidateCountPerJoin:g[0]?.candidateCount,
  top1ExactMatchRate:g.filter(x=>x.topIsTrue).length/g.length,top3TrueCandidateRate:g.filter(x=>x.truthRank<=3).length/g.length,
  medianTrueCandidateRank:q(ranks,.5),p95TrueCandidateRank:q(ranks,.95),
  medianTrueScore:q(g.map(x=>x.trueCandidateScore),.5),medianBestScore:q(g.map(x=>x.bestScore),.5),
  acceptanceThreshold:grid===0?1e-9:grid*3,acceptRate:accepted.length/g.length,
  falseAcceptRate:g.filter(x=>x.falseAccept).length/g.length,acceptedPrecision:accepted.length?correct.length/accepted.length:null,
  medianScoreMargin:q(g.map(x=>x.scoreMargin).filter(Number.isFinite),.5)});
}
process.stdout.write(JSON.stringify({experiment:'seven-piece blind boundary discovery under coordinate quantization v1',
 curve:'secp256k1',seed,samples,routeStates:43,pieces:7,grids,lengths,
 method:'Enumerate contiguous window pairs of lengths 4, 5, and 6 for every adjacent piece pair. Independently quantize each piece in its normalized local frame, fit orientation-preserving 2-D similarity transforms, and rank by window RMS. Candidate generation receives no boundary index or correspondence; the known suffix/prefix match is evaluation-only.',
 caveat:'Tests coordinate quantization only, not perspective distortion, missing points, outliers, or unknown point ordering. Acceptance threshold is preregistered as 3×grid (1e-9 at grid zero). Synthetic geometric identifiability only; not private-key recovery.',
 summaries,rows},null,2)+'\n');
