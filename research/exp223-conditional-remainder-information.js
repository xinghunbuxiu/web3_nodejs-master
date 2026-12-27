#!/usr/bin/env node
'use strict';

// EXP-223: test whether the branch-normalized modular remainder predicts
// the next five-state class, conditioned on the current state.
// Deterministic public points only; descriptive statistics, not a proof.
const P=(1n<<256n)-(1n<<32n)-977n;
const G={x:BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),y:BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8')};
const mod=(a,m)=>((a%m)+m)%m;
function egcd(a,b){if(b===0n)return[a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){const[g,x]=egcd(mod(a,m),m);if(g!==1n)throw Error('inverse');return mod(x,m);}
function add(A,B){if(!A)return B;if(!B)return A;if(A.x===B.x&&mod(A.y+B.y,P)===0n)return null;let s;if(A.x===B.x&&A.y===B.y)s=mod(3n*A.x*A.x*inv(2n*A.y,P),P);else s=mod((B.y-A.y)*inv(B.x-A.x,P),P);const x=mod(s*s-A.x-B.x,P);return{x,y:mod(s*(A.x-x)-A.y,P)};}
function mul(k){let R=null,Q=G;while(k>0n){if(k&1n)R=add(R,Q);Q=add(Q,Q);k>>=1n;}return R;}
const SCALE=10n**15n;
function ratio(a,b){return Number((a*SCALE)/b)/1e15;}
function stateData(x){
 const C=x**3n+7n,A=x**4n-56n*x;
 const r=mod(-63n*x*inv(P,C),C);
 const q=mod(A*inv(P,4n*C),4n*C),m=q/C;
 const b=m===0n&&P*r<=A?1:0;
 let z;
 if(m===0n&&b===0)z=ratio(P*r-A,P*C-A);
 else if(m===0n&&b===1)z=ratio(P*r,A);
 else z=ratio(r,C);
 return{state:m===0n?(b===0?0:1):Number(m)+1,z,u:ratio(x,P)};
}
function mi(table){
 const rows=table.length,cols=table[0].length,total=table.flat().reduce((a,b)=>a+b,0);
 let out=0;const rs=table.map(row=>row.reduce((a,b)=>a+b,0)),cs=Array(cols).fill(0);
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)cs[j]+=table[i][j];
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const v=table[i][j];if(v)out+=(v/total)*Math.log((v*total)/(rs[i]*cs[j]));}
 return out;
}
const N=5,BINS=20,seeds=Array.from({length:64},(_,i)=>BigInt(417+i)),steps=4096;
const tables=Array.from({length:2},()=>Array.from({length:N},()=>Array.from({length:BINS},()=>Array(N).fill(0))));
const counts=Array(N).fill(0),binCounts=Array.from({length:2},()=>Array.from({length:N},()=>Array(BINS).fill(0)));
const joint=Array.from({length:N},()=>Array(N).fill(0));
for(const seed of seeds){
 let point=mul(seed);
 for(let i=0;i<steps;i++){
  const cur=stateData(point.x),next=add(point,point),nxt=stateData(next.x);
  const bins=[Math.min(BINS-1,Math.floor(cur.z*BINS)),Math.min(BINS-1,Math.floor(cur.u*BINS))];
  joint[cur.state][nxt.state]++;counts[cur.state]++;
  for(let k=0;k<2;k++){tables[k][cur.state][bins[k]][nxt.state]++;binCounts[k][cur.state][bins[k]]++;}
  point=next;
 }
}
const conditional=[];
for(let s=0;s<N;s++){
 conditional.push({
  state:s,samples:counts[s],
  zBinSupport:binCounts[0][s].filter(v=>v>0).length,
  uBinSupport:binCounts[1][s].filter(v=>v>0).length,
  miNormalizedRemainderToNextStateNat:mi(tables[0][s]),
  miCurrentUToNextStateNat:mi(tables[1][s])
 });
}
const total=counts.reduce((a,b)=>a+b,0);
if(total!==seeds.length*steps||counts.some(n=>n===0)||joint.some(row=>row.some(v=>!Number.isFinite(v)))) throw Error('state coverage / transition matrix validation failed');
if(joint.some(row=>row.reduce((a,b)=>a+b,0)===0)) throw Error('empty current-state row');
const weighted=(k)=>conditional.reduce((sum,row)=>sum+row.samples* (k===0?row.miNormalizedRemainderToNextStateNat:row.miCurrentUToNextStateNat),0)/total;
const transitionMatrix=joint.map(row=>{const n=row.reduce((a,b)=>a+b,0);return row.map(v=>v/n);});
const report={
 experiment:'EXP-223',title:'Conditional normalized-remainder versus next-state information',
 curve:'secp256k1',deterministicPublicSeeds:'417..480',stepsPerSeed:steps,pointTransitions:seeds.length*steps,
 stateOrder:['m0-b0','m0-b1','m1','m2','m3'],bins:BINS,
 transitionMatrix,countsByState:counts,conditionalInformation:conditional,
 weightedConditionalMI:{normalizedRemainderNat:weighted(0),currentUNat:weighted(1)},
 interpretation:'Compares equal-width bins of branch-normalized remainder Z (W for m=0 branches, R=r/C otherwise) and current U=x/P as predictors of the next state, conditioned on current state. Finite-sample descriptive MI does not prove independence or derive the transition law.'
};
console.log(JSON.stringify(report,null,2));
