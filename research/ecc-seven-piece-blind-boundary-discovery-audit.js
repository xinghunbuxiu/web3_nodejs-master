'use strict';
// Blind contiguous-window boundary discovery using similarity-invariant geometry.
// Ground truth is used only for evaluation, never to seed candidate generation.
const crypto=require('node:crypto');
const fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||32),seed=String(input.seed||'20270181');
if(!Number.isInteger(samples)||samples<1||samples>512)throw new Error('samples must be 1..512');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-blind-boundary-v1').digest('hex');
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
function windowScore(a,b){
 const apply=fit(a,b);if(!apply)return Infinity;
 const e=a.map((p,i)=>norm(sub(apply(p),b[i])));
 return Math.sqrt(e.reduce((s,v)=>s+v*v,0)/e.length);
}
const rows=[];
for(let sample=0;sample<samples;sample++){
 const points=buildTrajectory(scalarDigits(randomScalar())).points;
 if(points.length!==43)throw new Error('expected 43 states');
 const pieces=partition().map(r=>({range:r,points:localize(points,r)}));
 for(let pi=1;pi<7;pi++){
  const a=pieces[pi-1].points,b=pieces[pi].points;
  for(const length of [3,4,5,6]){
   const candidates=[];
   for(let i=0;i<=a.length-length;i++)for(let j=0;j<=b.length-length;j++){
    const left=a.slice(i,i+length),right=b.slice(j,j+length);
    candidates.push({leftStart:i,rightStart:j,score:windowScore(left,right)});
   }
   candidates.sort((x,y)=>x.score-y.score);
   const truthLeft=a.length-length,truthRight=0;
   const truthIndex=candidates.findIndex(c=>c.leftStart===truthLeft&&c.rightStart===truthRight);
   const truth=candidates[truthIndex];
   const best=candidates[0],second=candidates[1];
   rows.push({sample,join:pi,windowLength:length,candidateCount:candidates.length,
    truthRank:truthIndex+1,trueCandidateScore:truth?.score??null,bestScore:best?.score??null,
    secondBestScore:second?.score??null,topIsTrue:best?.leftStart===truthLeft&&best?.rightStart===truthRight,
    leftStart:best?.leftStart,rightStart:best?.rightStart,scoreMargin:second?second.score-best.score:null});
  }
 }
}
function q(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const length of [3,4,5,6]){
 const g=rows.filter(r=>r.windowLength===length),ranks=g.map(x=>x.truthRank);
 const trueScores=g.map(x=>x.trueCandidateScore),best=g.map(x=>x.bestScore);
 summaries.push({windowLength:length,joins:g.length,candidateCountPerJoin:g[0]?.candidateCount,
  top1ExactMatchRate:g.filter(x=>x.topIsTrue).length/g.length,
  top3TrueCandidateRate:g.filter(x=>x.truthRank<=3).length/g.length,
  medianTrueCandidateRank:q(ranks,.5),p95TrueCandidateRank:q(ranks,.95),
  medianTrueScore:q(trueScores,.5),medianBestScore:q(best,.5),
  medianScoreMargin:q(g.map(x=>x.scoreMargin).filter(Number.isFinite),.5)});
}
process.stdout.write(JSON.stringify({
 experiment:'seven-piece blind boundary discovery v1',curve:'secp256k1',seed,samples,routeStates:43,pieces:7,
 method:'For each adjacent pair, enumerate every contiguous window pair of length 3, 4, 5, or 6. Fit an orientation-preserving 2-D similarity transform and rank candidates by window RMS. No boundary index or correspondence is supplied to candidate generation; true suffix/prefix indices are used only after ranking to score discovery accuracy.',
 caveat:'This first-pass exact-coordinate experiment measures geometric candidate identifiability. It does not yet add coordinate quantization, noise, or an explicit false-accept threshold.',
 summaries,rows
},null,2)+'\\n');
