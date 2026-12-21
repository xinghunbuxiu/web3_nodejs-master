'use strict';
// Blind ordered boundary discovery with missing observations, spurious points, and coordinate quantization.
const crypto=require('node:crypto'),fs=require('node:fs');
const {scalarDigits,buildTrajectory,N}=require('./ecc-trajectory-scale-audit');
const input=JSON.parse(fs.readFileSync(0,'utf8')||'{}');
const samples=Number(input.samples||8),seed=String(input.seed||'20270231');
const mask=(1n<<256n)-1n,digest=crypto.createHash('sha256').update(seed+':ecc-boundary-spurious-v1').digest('hex');let rng=BigInt('0x'+digest)||1n;
function next(){rng^=rng<<13n;rng&=mask;rng^=rng>>7n;rng^=rng<<17n;rng&=mask;return rng;}
function randomScalar(){let k=0n;while(k===0n||k>=N)k=next();return k;}
function rand(){return Number(next()%1000000n)/1000000;}
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),mul=(a,s)=>({x:a.x*s,y:a.y*s}),norm=p=>Math.hypot(p.x,p.y);
function solve(A,b){const m=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(m[r][c])>Math.abs(m[p][c]))p=r;if(Math.abs(m[p][c])<1e-12)return null;[m[c],m[p]]=[m[p],m[c]];const d=m[c][c];for(let j=c;j<=n;j++)m[c][j]/=d;for(let r=0;r<n;r++)if(r!==c){const f=m[r][c];for(let j=c;j<=n;j++)m[r][j]-=f*m[c][j];}}return m.map(r=>r[n]);}
function fitAffine(s,d){const M=[[0,0,0],[0,0,0],[0,0,0]],bx=[0,0,0],by=[0,0,0];for(let i=0;i<s.length;i++){const v=[s[i].x,s[i].y,1];for(let r=0;r<3;r++){bx[r]+=v[r]*d[i].x;by[r]+=v[r]*d[i].y;for(let c=0;c<3;c++)M[r][c]+=v[r]*v[c];}}const x=solve(M,bx),y=solve(M,by);if(!x||!y)return null;return p=>({x:x[0]*p.x+x[1]*p.y+x[2],y:y[0]*p.x+y[1]*p.y+y[2]});}
function fitSimilarity(s,d){const mean=a=>mul(a.reduce((v,p)=>add(v,p),{x:0,y:0}),1/a.length),ms=mean(s),md=mean(d);let den=0,re=0,im=0;for(let i=0;i<s.length;i++){const p=sub(s[i],ms),q=sub(d[i],md);den+=p.x*p.x+p.y*p.y;re+=p.x*q.x+p.y*q.y;im+=p.x*q.y-p.y*q.x;}if(den<1e-20)return null;const a={x:re/den,y:im/den};return p=>({x:a.x*p.x-a.y*p.y+md.x-a.x*ms.x+a.y*ms.y,y:a.y*p.x+a.x*p.y+md.y-a.y*ms.x-a.x*ms.y});}
function score(a,b,mode){const s=a.map(v=>v.p),d=b.map(v=>v.p),f=mode==='affine'?fitAffine(s,d):fitSimilarity(s,d);if(!f)return Infinity;let e=0;for(let i=0;i<s.length;i++){const z=norm(sub(f(s[i]),d[i]));e+=z*z;}return Math.sqrt(e/s.length);}
function combos(items,k,start=0,p=[],out=[]){if(p.length===k){out.push(p);return out;}for(let i=start;i<=items.length-(k-p.length);i++)combos(items,k,i+1,[...p,items[i]],out);return out;}
function partition(){const n=43,b=Math.floor(n/7),e=n%7,u=Array.from({length:7},(_,i)=>b+(i<e?1:0)),r=[];let c=0;for(let i=0;i<7;i++){const start=i===0?0:c-6,end=c+u[i]-1;r.push({start,end});c+=u[i];}return r;}
function localize(points,r){const o=points[r.start],raw=points.slice(r.start,r.end+1).map((p,i)=>({id:r.start+i,p:{x:Number(p.x-o.x)/2**200,y:Number(p.y-o.y)/2**200}})),s=Math.max(...raw.map(v=>norm(v.p)));return raw.map(v=>({id:v.id,p:mul(v.p,1/s)}));}
function distort(items,i){const t=(i+1)*.37,c=Math.cos(t),s=Math.sin(t),sx=1+.2*(.65+i*.07),sy=1-.2*(.55+i*.04),sh=.07;return items.map(v=>{const x=sx*v.p.x+sh*v.p.y,y=sy*v.p.y;return {id:v.id,p:{x:c*x-s*y,y:s*x+c*y}};});}
function quantize(p,g){if(!g)return p;return {x:Math.round(p.x/g)*g,y:Math.round(p.y/g)*g};}
function inject(items){const out=items.map(v=>({...v}));const xs=out.map(v=>v.p.x),ys=out.map(v=>v.p.y),range=Math.max(...xs)-Math.min(...xs),yrange=Math.max(...ys)-Math.min(...ys);const fake={id:null,p:{x:Math.min(...xs)+(rand()*1.8-.4)*Math.max(range,.1),y:Math.min(...ys)+(rand()*1.8-.4)*Math.max(yrange,.1)}};out.splice(Math.floor(rand()*(out.length+1)),0,fake);return out;}
function q(a,p){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor((s.length-1)*p)];}
const rows=[],rates=[.10,.30,.50],grids=[0,.001,.005,.01],modes=['similarity','affine'];
for(let sample=0;sample<samples;sample++){const pts=buildTrajectory(scalarDigits(randomScalar())).points,ranges=partition(),pieces=ranges.map((r,i)=>distort(localize(pts,r),i));
 for(let join=1;join<7;join++){const a0=pieces[join-1].slice(-6),b0=pieces[join].slice(0,6),shared=[...new Set(a0.filter(v=>b0.some(w=>w.id===v.id)).map(v=>v.id))];
  for(const rate of rates){const da=new Set(shared.filter(()=>rand()<rate)),db=new Set(shared.filter(()=>rand()<rate));const common=shared.filter(id=>!da.has(id)&&!db.has(id)).sort((x,y)=>x-y);if(common.length<3){rows.push({sample,join,dropRate:rate,commonCount:common.length,skipped:true});continue;}
   for(const grid of grids){let a=inject(a0.filter(v=>!da.has(v.id))).map(v=>({...v,p:quantize(v.p,grid)})),b=inject(b0.filter(v=>!db.has(v.id))).map(v=>({...v,p:quantize(v.p,grid)}));
    for(const mode of modes){const candidates=[];for(let k=3;k<=Math.min(6,a.length,b.length);k++)for(const l of combos(a,k))for(const rr of combos(b,k))candidates.push({leftIds:l.map(v=>v.id),rightIds:rr.map(v=>v.id),score:score(l,rr,mode),k});
     candidates.sort((x,y)=>x.score-y.score);const truth=candidates.findIndex(c=>c.k===common.length&&c.leftIds.every((v,i)=>v===common[i])&&c.rightIds.every((v,i)=>v===common[i]));const best=candidates[0],second=candidates[1];
     const trueCandidate=candidates.find(c=>c.k===common.length&&c.leftIds.every((v,i)=>v===common[i])&&c.rightIds.every((v,i)=>v===common[i]));
     const sameK=candidates.filter(c=>c.k===common.length),sameRank=sameK.findIndex(c=>c===trueCandidate);
     rows.push({sample,join,dropRate:rate,grid,commonCount:common.length,mode,candidateCount:candidates.length,trueRank:truth+1,sameLengthRank:sameRank+1,top1All:truth===0,top1SameLength:sameRank===0,bestScore:best.score,secondBestScore:second.score,globalMargin:second.score-best.score,trueScore:trueCandidate?.score??null});
    }
   }
  }
 }
}
const summaries=[];for(const rate of rates)for(const grid of grids)for(const count of [3,4,5,6])for(const mode of modes){const g=rows.filter(r=>!r.skipped&&r.dropRate===rate&&r.grid===grid&&r.commonCount===count&&r.mode===mode);summaries.push({dropRate:rate,grid,commonCount:count,mode,n:g.length,top1All:g.length?g.filter(r=>r.top1All).length/g.length:null,top1SameLength:g.length?g.filter(r=>r.top1SameLength).length/g.length:null,medianTrueRank:g.length?q(g.map(r=>r.trueRank),.5):null,medianTrueScore:g.length?q(g.map(r=>r.trueScore),.5):null,medianMargin:g.length?q(g.map(r=>r.globalMargin),.5):null});}
process.stdout.write(JSON.stringify({experiment:'blind ordered boundary discovery with missing and spurious observations plus quantization',curve:'secp256k1',seed,samples,routeStates:43,pieces:7,dropRates:rates,grids,spuriousPointsPerSide:1,affineStrength:.20,method:'Search all ordered subsequences of length 3..6 in last/first six observations after independently dropping shared observations and inserting one false point on each side. Compare similarity and affine least-squares residual. Record global ranking and same-length ranking.',caveat:'Synthetic exact scalar-derived trajectories; point order and six-point search window retained. One random spurious point is inserted per side; only coordinate quantization is applied, not stochastic measurement noise. This is not raster image segmentation and does not test unknown point ordering.',skippedCases:rows.filter(r=>r.skipped).length,summaries,rows},null,2)+'\n');
