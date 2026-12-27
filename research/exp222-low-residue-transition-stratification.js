#!/usr/bin/env node
'use strict';

// EXP-222: test whether low integer residues of the current public x-coordinate
// explain the next five-state class. Deterministic public points only.
const P=(1n<<256n)-(1n<<32n)-977n;
const G={x:BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),y:BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8')};
const mod=(a,m)=>((a%m)+m)%m;
function egcd(a,b){if(b===0n)return[a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-(a/b)*y];}
function inv(a,m){const[g,x]=egcd(mod(a,m),m);if(g!==1n)throw Error('inverse');return mod(x,m);}
function add(A,B){if(!A)return B;if(!B)return A;if(A.x===B.x&&mod(A.y+B.y,P)===0n)return null;let s;if(A.x===B.x&&A.y===B.y)s=mod(3n*A.x*A.x*inv(2n*A.y,P),P);else s=mod((B.y-A.y)*inv(B.x-A.x,P),P);const x=mod(s*s-A.x-B.x,P);return{x,y:mod(s*(A.x-x)-A.y,P)};}
function mul(k){let R=null,Q=G;while(k>0n){if(k&1n)R=add(R,Q);Q=add(Q,Q);k>>=1n;}return R;}
function state(x){const C=x**3n+7n,A=x**4n-56n*x;const r=mod(-63n*x*inv(P,C),C);const q=mod(A*inv(P,4n*C),4n*C);const m=q/C;const b=m===0n&&P*r<=A?1n:0n;return{m:Number(m),b:Number(b)};}
function cls(s){return s.m===0?(s.b===0?0:1):s.m+1;}
const N=5,RES=16,seeds=Array.from({length:64},(_,i)=>BigInt(353+i)),steps=4096;
const joint=Array.from({length:N},()=>Array(N).fill(0));
const residueTables=Array.from({length:N},()=>Array.from({length:RES},()=>Array(N).fill(0)));
const counts=Array(N).fill(0), residueCounts=Array.from({length:N},()=>Array(RES).fill(0));
for(const seed of seeds){let point=mul(seed);for(let i=0;i<steps;i++){const s=state(point.x),a=cls(s),r=Number(point.x%16n);const next=add(point,point);const b=cls(state(next.x));joint[a][b]++;residueTables[a][r][b]++;counts[a]++;residueCounts[a][r]++;point=next;}}
function mi(table){let total=0;for(const row of table)for(const v of row)total+=v;let out=0;for(let i=0;i<table.length;i++)for(let j=0;j<table[i].length;j++){const v=table[i][j];if(!v)continue;let ri=0,cj=0;for(const z of table[i])ri+=z;for(const row of table)cj+=row[j];out+=(v/total)*Math.log((v*total)/(ri*cj));}return out;}
function conditionalMI(tables){let total=0,weighted=0;for(let a=0;a<N;a++){const t=tables[a],n=t.flat().reduce((x,y)=>x+y,0);if(!n)continue;weighted+=n*mi(t);total+=n;}return weighted/total;}
const conditionalByState=[];
for(let a=0;a<N;a++){const t=residueTables[a];conditionalByState.push({state:a,samples:counts[a],residueSupport:residueCounts[a].filter(x=>x>0).length,miResidueToNextState:mi(t)});}
const transitions=joint.map(row=>{const n=row.reduce((a,b)=>a+b,0);return row.map(v=>v/n);});
const target=[[1/48,11/48,1/4,1/4,1/4],[11/48,1/48,1/4,1/4,1/4],[1/16,3/16,1/4,1/4,1/4],[1/8,1/8,1/4,1/4,1/4],[3/16,1/16,1/4,1/4,1/4]];
let maxAbs=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)maxAbs=Math.max(maxAbs,Math.abs(transitions[i][j]-target[i][j]));
const report={experiment:'EXP-222',title:'Low-residue stratification of five-state transitions',curve:'secp256k1',deterministicPublicSeeds:'353..416',stepsPerSeed:steps,pointTransitions:seeds.length*steps,stateOrder:['m0-b0','m0-b1','m1','m2','m3'],transitionMatrix:transitions,countsByState:counts,conditionalResidueAnalysis:conditionalByState,weightedConditionalMutualInformationNat:conditionalMI(residueTables),candidateRationalMatrixMaxAbsDeviation:maxAbs,interpretation:'This is a descriptive finite-sample test of whether x mod 16 stratifies the next state within each current state. It does not establish independence or derive the candidate rational transition law.'};
console.log(JSON.stringify(report,null,2));
