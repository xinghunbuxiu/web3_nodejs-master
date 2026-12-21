'use strict';
// Ordered subsequence boundary discovery with independently missing shared observations.
const crypto=require('node:crypto'),fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||24),seed=String(input.seed||'20270221');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-missing-boundary-v1').digest('hex');
let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
function rand(){return Number(next()%1000000n)/1000000;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),mul=(a,s)=>({x:a.x*s,y:a.y*s});
const norm=p=>Math.hypot(p.x,p.y);
function solve(A,b){const m=A.map((r,i)=>[...r,b[i]]),n=b.length;
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(m[r][c])>Math.abs(m[p][c]))p=r;
  if(Math.abs(m[p][c])<1e-12)return null;[m[c],m[p]]=[m[p],m[c]];const d=m[c][c];for(let j=c;j<=n;j++)m[c][j]/=d;
  for(let r=0;r<n;r++)if(r!==c){const f=m[r][c];for(let j=c;j<=n;j++)m[r][j]-=f*m[c][j];}}
 return m.map(r=>r[n]);}
function fitAffine(src,dst){const M=[[0,0,0],[0,0,0],[0,0,0]],bx=[0,0,0],by=[0,0,0];
 for(let i=0;i<src.length;i++){const v=[src[i].x,src[i].y,1];for(let r=0;r<3;r++){bx[r]+=v[r]*dst[i].x;by[r]+=v[r]*dst[i].y;for(let c=0;c<3;c++)M[r][c]+=v[r]*v[c];}}
 const x=solve(M,bx),y=solve(M,by);if(!x||!y)return null;
 return p=>({x:x[0]*p.x+x[1]*p.y+x[2],y:y[0]*p.x+y[1]*p.y+y[2]});}
function fitSimilarity(src,dst){const mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/a.length),ms=mean(src),md=mean(dst);let den=0,re=0,im=0;
 for(let i=0;i<src.length;i++){const p=sub(src[i],ms),d=sub(dst[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*d.x+p.y*d.y;im+=p.x*d.y-p.y*d.x;}
 if(den<1e-20)return null;const a={x:re/den,y:im/den};return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});}
function score(a,b,mode){const src=a.map(v=>v.p),dst=b.map(v=>v.p),fn=mode==='affine'?fitAffine(src,dst):fitSimilarity(src,dst);if(!fn)return Infinity;let ss=0;for(let i=0;i<a.length;i++){const e=norm(sub(fn(src[i]),dst[i]));ss+=e*e;}return Math.sqrt(ss/a.length);}
function combos(items,k,start=0,prefix=[],out=[]){if(prefix.length===k){out.push(prefix);return out;}for(let i=start;i<=items.length-(k-prefix.length);i++)combos(items,k,i+1,[...prefix,items[i]],out);return out;}
function partition(){const total=43,base=Math.floor(total/7),extra=total%7,unique=Array.from({length:7},(_,i)=>base+(i<extra?1:0)),ranges=[];let cursor=0;
 for(let i=0;i<7;i++){const start=i===0?0:cursor-6,end=cursor+unique[i]-1;ranges.push({start,end});cursor+=unique[i];}return ranges;}
function localize(points,r){const origin=points[r.start],raw=points.slice(r.start,r.end+1).map((p,i)=>({id:r.start+i,p:{x:Number(p.x-origin.x)/2**200,y:Number(p.y-origin.y)/2**200}}));const scale=Math.max(...raw.map(v=>norm(v.p)));return raw.map(v=>({id:v.id,p:mul(v.p,1/scale)}));}
function distort(items,index,strength){const angle=(index+1)*.37,c=Math.cos(angle),s=Math.sin(angle),sx=1+strength*(.65+index*.07),sy=1-strength*(.55+index*.04),sh=strength*.35;
 return items.map(v=>{const x=sx*v.p.x+sh*v.p.y,y=sy*v.p.y;return {id:v.id,p:{x:c*x-s*y,y:s*x+c*y}};});}
const rows=[],rates=[.10,.25,.40,.50],strength=.20,modes=['similarity','affine'];
for(let sample=0;sample<samples;sample++){
 const points=buildTrajectory(scalarDigits(randomScalar())).points,ranges=partition();
 const base=ranges.map(r=>r);
 const pieces=base.map((r,i)=>distort(localize(points,r),i,strength));
 for(let join=1;join<7;join++){
  const a0=pieces[join-1].slice(-8),b0=pieces[join].slice(0,8);
  const shared=new Set(a0.filter(v=>b0.some(w=>w.id===v.id)).map(v=>v.id));
  for(const rate of rates){
   const dropA=new Set([...shared].filter(()=>rand()<rate)),dropB=new Set([...shared].filter(()=>rand()<rate));
   const a=a0.filter(v=>!dropA.has(v.id)),b=b0.filter(v=>!dropB.has(v.id));
   const common=[...shared].filter(id=>!dropA.has(id)&&!dropB.has(id)).sort((x,y)=>x-y);
   if(common.length<3){rows.push({sample,join,dropRate:rate,commonCount:common.length,skipped:true});continue;}
   for(const mode of modes){
    const candidates=[];
    for(const left of combos(a,common.length))for(const right of combos(b,common.length))
     candidates.push({leftIds:left.map(v=>v.id),rightIds:right.map(v=>v.id),score:score(left,right,mode)});
    candidates.sort((x,y)=>x.score-y.score);
    const truth=candidates.findIndex(c=>c.leftIds.every((v,i)=>v===common[i])&&c.rightIds.every((v,i)=>v===common[i]));
    const best=candidates[0],second=candidates[1];
    rows.push({sample,join,dropRate:rate,commonCount:common.length,mode,candidateCount:candidates.length,
     trueRank:truth+1,topIsTrue:truth===0,bestScore:best.score,secondBestScore:second.score,scoreMargin:second.score-best.score});
   }
  }
 }
}
function q(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const summaries=[];
for(const rate of rates)for(const count of [3,4,5,6])for(const mode of modes){
 const g=rows.filter(r=>!r.skipped&&r.dropRate===rate&&r.commonCount===count&&r.mode===mode);
 summaries.push({dropRate:rate,commonCount:count,mode,comparisons:g.length,
  top1Rate:g.length?g.filter(r=>r.topIsTrue).length/g.length:null,
  medianTrueRank:g.length?q(g.map(r=>r.trueRank),.5):null,p95TrueRank:g.length?q(g.map(r=>r.trueRank),.95):null,
  medianBestScore:g.length?q(g.map(r=>r.bestScore),.5):null,medianMargin:g.length?q(g.map(r=>r.scoreMargin),.5):null});
}
const skipped=rows.filter(r=>r.skipped).length;
process.stdout.write(JSON.stringify({experiment:'seven-piece ordered subsequence boundary discovery with independent missing shared observations v1',
 curve:'secp256k1',seed,samples,routeStates:43,pieces:7,dropRates:rates,affineStrength:strength,
 method:'For each adjacent piece, search ordered subsequences within the last/first eight observations. Only shared boundary observations are independently dropped from each side; non-overlap context remains. Candidate subsequences have the same length as the surviving true shared IDs. Compare similarity and affine fitting.',
 caveat:'Synthetic exact-coordinate test; point order is retained and the search window is known. Dropout is independent on each copy of shared boundary states. Cases with fewer than three common observations are recorded as skipped. Does not model image segmentation, spurious points, reordering, or nonlinear warping.',
 skippedCases:skipped,summaries,rows},null,2)+'\n');
