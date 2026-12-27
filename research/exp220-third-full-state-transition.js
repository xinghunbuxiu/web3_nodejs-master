node <<'NODE'
const fs=require('node:fs');
const p=(1n<<256n)-(1n<<32n)-977n, mod=(a,m)=>((a%m)+m)%m;
function egcd(a,b){if(!b)return[a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){const[g,x]=egcd(mod(a,m),m);if(g!==1n)throw Error('non-invertible');return mod(x,m);}
const ratio=(a,b)=>Number((a*1000000000000000000000000n)/b)/1e24;
const fp=a=>mod(a,p);
const G={x:BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),y:BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8')};
function dbl(P){const slope=fp(3n*P.x*P.x*inv(2n*P.y,p)),x=fp(slope*slope-2n*P.x);return{x,y:fp(slope*(P.x-x)-P.y)};}
function add(P,Q){if(!P)return Q;if(!Q)return P;if(P.x===Q.x&&fp(P.y+Q.y)===0n)return null;let slope;if(P.x===Q.x&&P.y===Q.y)slope=fp(3n*P.x*P.x*inv(2n*P.y,p));else slope=fp((Q.y-P.y)*inv(Q.x-P.x,p));const x=fp(slope*slope-P.x-Q.x);return{x,y:fp(slope*(P.x-x)-P.y)};}
function scalar(k){let R=null,Q=G;while(k){if(k&1n)R=add(R,Q);Q=dbl(Q);k>>=1n;}return R;}
function corr(xs,ys){const n=xs.length;if(n<3)return null;const mx=xs.reduce((s,v)=>s+v,0)/n,my=ys.reduce((s,v)=>s+v,0)/n;let c=0,vx=0,vy=0;for(let i=0;i<n;i++){c+=(xs[i]-mx)*(ys[i]-my);vx+=(xs[i]-mx)**2;vy+=(ys[i]-my)**2;}return vx&&vy?c/Math.sqrt(vx*vy):null;}
const seeds=Array.from({length:64},(_,i)=>BigInt(257+i)),L=16384,split=8192;
const labels=['m0-b0','m0-b1','m1','m2','m3'];
const transition=Array.from({length:5},()=>Array(5).fill(0));
const zPairs=Array.from({length:5},()=>Array.from({length:5},()=>({x:[],y:[]})));
const orbitMatrices=[],occupancy=Array(5).fill(0);
let points=0,boundFailures=0,identityFailures=0,transitionCount=0;
for(let oi=0;oi<seeds.length;oi++){
  let P0=scalar(seeds[oi]),states=[];
  for(let i=0;i<L;i++){
    const x=P0.x,C=x**3n+7n,A=x**4n-56n*x;
    const r=mod(-63n*x*inv(p,C),C),q=mod(A*inv(p,4n*C),4n*C),m=Number(q/C);
    const b=m===0 && p*r<=A ? 1 : 0;
    let z;
    if(m===0){z=b?ratio(p*r,A):ratio(p*r-A,p*C-A);}
    else z=ratio(r,C);
    if(!Number.isFinite(z)||z<0||z>1)boundFailures++;
    const state=m===0?b:m+1;
    if(i>=split){states.push({state,z});occupancy[state]++;}
    P0=dbl(P0);points++;
  }
  const local=Array.from({length:5},()=>Array(5).fill(0));
  for(let i=0;i+1<states.length;i++){
    const a=states[i],b=states[i+1];
    transition[a.state][b.state]++;local[a.state][b.state]++;transitionCount++;
    zPairs[a.state][b.state].x.push(a.z);zPairs[a.state][b.state].y.push(b.z);
  }
  orbitMatrices.push({seed:Number(seeds[oi]),transitions:local});
}
const row=transition.map(r=>r.reduce((s,v)=>s+v,0)),col=Array(5).fill(0);
for(const r of transition)r.forEach((v,j)=>col[j]+=v);
let stateMI=0,chiSquare=0;
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  const c=transition[i][j],expected=row[i]*col[j]/transitionCount;
  if(c)stateMI+=(c/transitionCount)*Math.log((c*transitionCount)/(row[i]*col[j]));
  if(expected>0)chiSquare+=(c-expected)**2/expected;
}
const conditional=zPairs.map((r,i)=>r.map((v,j)=>({from:labels[i],to:labels[j],n:v.x.length,corr:v.x.length>=3?corr(v.x,v.y):null,meanFrom:v.x.length?v.x.reduce((s,x)=>s+x,0)/v.x.length:null,meanTo:v.y.length?v.y.reduce((s,x)=>s+x,0)/v.y.length:null})).filter(x=>x.n>=100));
const out={
  experiment:'EXP-220',seedSet:'257-320 (64 new seeds, third independent seed-set audit)',points,holdoutStart:split,holdoutPoints:points-seeds.length*split,
  stateDefinition:{labels,rule:'m=0 uses exact branch b=(p*r<=A), Z=W_b; m=1,2,3 use Z=R=r/C; all adjacent original orbit points are retained.'},
  checks:{boundFailures,identityFailures,transitionCount},
  occupancy:labels.map((label,i)=>({state:label,n:occupancy[i],share:occupancy[i]/occupancy.reduce((s,v)=>s+v,0)})),
  transitionMatrix:{labels,counts:transition,rowTotals:row,columnTotals:col},
  categoricalDependence:{mutualInformationNats:stateMI,pearsonChiSquare:chiSquare,degreesOfFreedom:16},
  conditionalContinuousTransitions:conditional,
  perOrbitTransitionMatrices:orbitMatrices,
  interpretation:'This is a descriptive joint-state audit. The categorical chi-square is not a formal p-value because sequential states and orbit samples may be dependent. Conditional Z correlations are descriptive, not exact transition laws.'
};
console.log(JSON.stringify(out,null,2));
fs.writeFileSync('exp219-full-state-joint-transition.json',JSON.stringify(out,null,2)+'\n');
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'# EXP-220 Full-state joint transition audit\n\n'+JSON.stringify(out,null,2)+'\n');
if(boundFailures)process.exit(1);