'use strict';
// Blind boundary discovery when each segment has its own anisotropic affine image distortion.
const crypto=require('node:crypto'),fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||24),seed=String(input.seed||'20270211');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-affine-distortion-v1').digest('hex');
let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),mul=(a,s)=>({x:a.x*s,y:a.y*s});
const norm=p=>Math.hypot(p.x,p.y);
function solve(A,b){
 const m=A.map((r,i)=>[...r,b[i]]),n=b.length;
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(m[r][c])>Math.abs(m[p][c]))p=r;
  if(Math.abs(m[p][c])<1e-12)return null;[m[c],m[p]]=[m[p],m[c]];
  const d=m[c][c];for(let j=c;j<=n;j++)m[c][j]/=d;
  for(let r=0;r<n;r++)if(r!==c){const f=m[r][c];for(let j=c;j<=n;j++)m[r][j]-=f*m[c][j];}}
 return m.map(r=>r[n]);
}
function fitAffine(src,dst){
 const M=[[0,0,0],[0,0,0],[0,0,0]],bx=[0,0,0],by=[0,0,0];
 for(let i=0;i<src.length;i++){const v=[src[i].x,src[i].y,1];for(let r=0;r<3;r++){bx[r]+=v[r]*dst[i].x;by[r]+=v[r]*dst[i].y;for(let c=0;c<3;c++)M[r][c]+=v[r]*v[c];}}
 const x=solve(M,bx),y=solve(M,by);if(!x||!y)return null;
 return p=>({x:x[0]*p.x+x[1]*p.y+x[2],y:y[0]*p.x+y[1]*p.y+y[2]});
}
function fitSimilarity(src,dst){
 const mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/a.length),ms=mean(src),md=mean(dst);
 let den=0,re=0,im=0;
 for(let i=0;i<src.length;i++){const p=sub(src[i],ms),d=sub(dst[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*d.x+p.y*d.y;im+=p.x*d.y-p.y*d.x;}
 if(den<1e-20)return null;const a={x:re/den,y:im/den};
 return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});
}
function score(a,b,mode){const apply=mode==='affine'?fitAffine(a,b):fitSimilarity(a,b);if(!apply)return Infinity;let ss=0;
 for(let i=0;i<a.length;i++){const e=norm(sub(apply(a[i]),b[i]));ss+=e*e;}return Math.sqrt(ss/a.length);}
function partition(){const total=43,base=Math.floor(total/7),extra=total%7,unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0)),ranges=[];let cursor=0;
 for(let i=0;i<7;i++){const start=i===0?0:cursor-6,end=cursor+unique[i]-1;ranges.push({start,end});cursor+=unique[i];}return ranges;}
function localize(points,r){const origin=points[r.start],raw=points.slice(r.start,r.end+1).map(p=>({x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200}));const scale=Math.max(...raw.map(norm));return raw.map(p=>mul(p,1/scale));}
function distort(points,index,strength){
 const angle=(index+1)*0.37, c=Math.cos(angle),s=Math.sin(angle);
 const sx=1+strength*(0.65+index*0.07),sy=1-strength*(0.55+index*0.04),sh=strength*0.35;
 return points.map(p=>{const x=sx*p.x+sh*p.y,y=sy*p.y;return {x:c*x-s*y,y:s*x+c*y};});
}
const rows=[],strengths=[0.05,0.15,0.30,0.50],lengths=[3,4,5,6];
for(let sample=0;sample<samples;sample++){
 const points=buildTrajectory(scalarDigits(randomScalar())).points;
 const base=partition().map(r=>r);
 for(const strength of strengths){
  const pieces=base.map((r,i)=>distort(localize(points,r),i,strength));
  for(let pi=1;pi<7;pi++){const a=pieces[pi-1],b=pieces[pi];
   for(const length of lengths)for(const mode of ['similarity','affine']){
    const candidates=[];
    for(let i=0;i<=a.length-length;i++)for(let j=0;j<=b.length-length;j++)
     candidates.push({i,j,score:score(a.slice(i,i+length),b.slice(j,j+length),mode)});
    candidates.sort((x,y)=>x.score-y.score);
    const ti=a.length-length,tj=0,rank=candidates.findIndex(c=>c.i===ti&&c.j===tj);
    rows.push({sample,join:pi,strength,windowLength:length,mode,trueRank:rank+1,topIsTrue:candidates[0].i===ti&&candidates[0].j===tj,
     bestScore:candidates[0].score,secondBestScore:candidates[1].score,scoreMargin:candidates[1].score-candidates[0].score});
   }
  }
 }
}
function q(a,p){const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const strength of strengths)for(const length of lengths)for(const mode of ['similarity','affine']){
 const g=rows.filter(r=>r.strength===strength&&r.windowLength===length&&r.mode===mode);
 summaries.push({strength,windowLength:length,mode,comparisons:g.length,top1Rate:g.filter(r=>r.topIsTrue).length/g.length,
  medianTrueRank:q(g.map(r=>r.trueRank),.5),p95TrueRank:q(g.map(r=>r.trueRank),.95),
  medianBestScore:q(g.map(r=>r.bestScore),.5),medianMargin:q(g.map(r=>r.scoreMargin),.5)});
}
process.stdout.write(JSON.stringify({experiment:'blind boundary discovery under independent affine segment distortion v1',
 curve:'secp256k1',seed,samples,routeStates:43,pieces:7,strengths,lengths,
 method:'Each piece is independently transformed by a known nonsingular affine map (rotation, unequal axis scales, and shear). Adjacent piece boundary candidates are enumerated as contiguous ordered windows. Candidate ranking is compared using similarity-only versus full affine least-squares fitting. Ground-truth boundary indices are evaluation-only.',
 caveat:'Synthetic exact-coordinate experiment; no image rasterization, perspective, missing observations, noise, or point reordering. Affine fitting has more degrees of freedom and can overfit short windows. This is geometric reconstruction only, not private-key recovery.',
 summaries,rows},null,2)+'\n');
