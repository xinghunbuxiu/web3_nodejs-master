#!/usr/bin/env node
'use strict';
// EXP-225: circular-shift null for EXP-223 conditional mutual information.
// Shifts preserve each orbit's next-state sequence and its serial structure,
// while breaking alignment with current-state-conditioned predictors.
const P=(1n<<256n)-(1n<<32n)-977n;
const G={x:BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),y:BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8')};
const mod=(a,m)=>((a%m)+m)%m;
function egcd(a,b){if(b===0n)return[a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){const[g,x]=egcd(mod(a,m),m);if(g!==1n)throw Error('inverse');return mod(x,m);}
function add(A,B){if(!A)return B;if(!B)return A;if(A.x===B.x&&mod(A.y+B.y,P)===0n)return null;let s;if(A.x===B.x&&A.y===B.y)s=mod(3n*A.x*A.x*inv(2n*A.y,P),P);else s=mod((B.y-A.y)*inv(B.x-A.x,P),P);const x=mod(s*s-A.x-B.x,P);return{x,y:mod(s*(A.x-x)-A.y,P)};}
function mul(k){let R=null,Q=G;while(k>0n){if(k&1n)R=add(R,Q);Q=add(Q,Q);k>>=1n;}return R;}
const SCALE=10n**15n,BINS=20,N=5,STEPS=4096,REPS=199;
function ratio(a,b){return Number((a*SCALE)/b)/1e15;}
function data(x){const C=x**3n+7n,A=x**4n-56n*x,r=mod(-63n*x*inv(P,C),C),q=mod(A*inv(P,4n*C),4n*C),m=q/C,b=m===0n&&P*r<=A?1:0;let z;if(m===0n&&b===0)z=ratio(P*r-A,P*C-A);else if(m===0n&&b===1)z=ratio(P*r,A);else z=ratio(r,C);return{state:m===0n?(b===0?0:1):Number(m)+1,z,u:ratio(x,P)};}
function mi(t){let total=0,rs=t.map(r=>r.reduce((a,b)=>a+b,0)),cs=Array(N).fill(0);for(const row of t)for(let j=0;j<N;j++)cs[j]+=row[j];for(let i=0;i<t.length;i++)for(let j=0;j<N;j++){const v=t[i][j];if(v)total+=v;}let out=0;for(let i=0;i<t.length;i++)for(let j=0;j<N;j++){const v=t[i][j];if(v)out+=(v/total)*Math.log((v*total)/(rs[i]*cs[j]));}return out;}
function score(orbits,shifts){const tables=Array.from({length:N},()=>Array.from({length:2},()=>Array.from({length:BINS},()=>Array(N).fill(0))));const counts=Array(N).fill(0);for(let o=0;o<orbits.length;o++){const a=orbits[o],shift=shifts?shifts[o]:0;for(let i=0;i<a.length;i++){const r=a[i],j=shifts?(i+shift)%a.length:i;counts[r.s]++;tables[r.s][0][r.zb][a[j].next]++;tables[r.s][1][r.ub][a[j].next]++;}}const vals=Array.from({length:2},(_,k)=>tables.reduce((sum,byState,s)=>sum+counts[s]*mi(byState[k]),0)/counts.reduce((a,b)=>a+b,0));return{z:vals[0],u:vals[1],delta:vals[0]-vals[1]};}
let seed=0x2242026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const orbits=[];
for(let k=545;k<609;k++){let point=mul(BigInt(k)),a=[];for(let i=0;i<STEPS;i++){const c=data(point.x),next=add(point,point),d=data(next.x);a.push({s:c.state,zb:Math.min(BINS-1,Math.floor(c.z*BINS)),ub:Math.min(BINS-1,Math.floor(c.u*BINS)),next:d.state});point=next;}orbits.push(a);}
const observed=score(orbits,null),nullScores=[];
for(let r=0;r<REPS;r++){const shifts=orbits.map(a=>1+rand(a.length-1));nullScores.push(score(orbits,shifts));}
function summary(key){const v=nullScores.map(x=>x[key]).sort((a,b)=>a-b),obs=observed[key];return{observed:obs,nullMean:v.reduce((a,b)=>a+b,0)/v.length,nullP95:v[Math.floor(.95*(v.length-1))],upperTail:(1+v.filter(x=>x>=obs).length)/(REPS+1)};}
const report={experiment:'EXP-225',title:'Circular-shift null calibration of conditional remainder information',seeds:'481..544',stepsPerSeed:STEPS,orbits:orbits.length,transitions:orbits.length*STEPS,bins:BINS,permutations:REPS,observed,calibration:{z:summary('z'),u:summary('u'),delta:summary('delta')},nullMethod:'For each orbit independently, circularly shift its next-state sequence by a deterministic nonzero offset; preserve next-state serial order and marginal counts while breaking alignment to current state and its Z/U bins.',interpretation:'Descriptive circular-shift calibration; not an iid significance test and not a proof of independence.'};
console.log(JSON.stringify(report,null,2));
