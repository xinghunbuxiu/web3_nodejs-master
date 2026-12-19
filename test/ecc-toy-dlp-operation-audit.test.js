'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const curve = { p: 17, a: 2, b: 2 }, G = { x: 5, y: 1 }, order = 19;
let phase = 'search', counts;
function reset() { counts = { setup:{add:0,double:0}, search:{add:0,double:0}, verify:{add:0,double:0} }; phase='search'; }
function mark(name) { phase=name; }
const mod=(x,m)=>((x%m)+m)%m;
function inv(x,m){let a=mod(x,m),b=m,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}if(a!==1)throw Error('no inverse');return mod(u,m);}
function add(P,Q){
 if(P===null)return Q;if(Q===null)return P;
 counts[phase][P.x===Q.x&&P.y===Q.y?'double':'add']++;
 if(P.x===Q.x&&mod(P.y+Q.y,curve.p)===0)return null;
 const s=P.x===Q.x?mod((3*P.x*P.x+curve.a)*inv(2*P.y,curve.p),curve.p):mod((Q.y-P.y)*inv(Q.x-P.x,curve.p),curve.p);
 const x=mod(s*s-P.x-Q.x,curve.p);return{x,y:mod(s*(P.x-x)-P.y,curve.p)};
}
function neg(P){return P===null?null:{x:P.x,y:mod(-P.y,curve.p)};}
function mul(k,P=G){let R=null,A=P;while(k>0){if(k&1)R=add(R,A);A=add(A,A);k=Math.floor(k/2);}return R;}
function key(P){return P===null?'O':P.x+':'+P.y;}
function same(P,Q){return key(P)===key(Q);}
function finish(name,k,Q){mark('verify');assert.ok(Number.isInteger(k)&&k>=0&&k<order);assert.ok(same(mul(k),Q),name+' verification');return{algorithm:name,scalar:k,operations:structuredClone(counts)};}
function exhaustive(Q){reset();let P=null;for(let k=0;k<order;k++){if(same(P,Q))return finish('exhaustive',k,Q);P=add(P,G);}throw Error('not found');}
function bsgs(Q){
 reset();mark('setup');const m=Math.ceil(Math.sqrt(order)),baby=new Map();let P=null;
 for(let j=0;j<m;j++){if(!baby.has(key(P)))baby.set(key(P),j);P=add(P,G);}
 const jump=neg(mul(m));mark('search');let giant=Q;
 for(let i=0;i<=m;i++){const j=baby.get(key(giant));if(j!==undefined&&i*m+j<order)return finish('bsgs',i*m+j,Q);giant=add(giant,jump);}
 throw Error('not found');
}
function pollard(Q){
 reset();mark('setup');
 // Collision-table rho variant: deliberately exposes O(sqrt(n)) stored states.
 for(let restart=0;restart<128;restart++){
  const a0=mod(17*restart+1,order),b0=mod(29*restart+2,order);
  let P=add(mul(a0),mul(b0,Q)),a=a0,b=b0;mark('search');const seen=new Map();
  for(let step=0;step<500;step++){
   const id=key(P),old=seen.get(id);
   if(old){const den=mod(old.b-b,order);if(den!==0){const k=mod((a-old.a)*inv(den,order),order);mark('verify');if(same(mul(k),Q))return finish('pollard-rho-map',k,Q);}break;}
   seen.set(id,{a,b});const part=P===null?0:P.x%3;
   if(part===0){P=add(P,G);a=mod(a+1,order);}
   else if(part===1){P=add(P,P);a=mod(2*a,order);b=mod(2*b,order);}
   else{P=add(P,Q);b=mod(b+1,order);}
  }
  mark('setup');
 }
 throw Error('rho restart limit');
}
function mitm(Q){
 reset();mark('setup');const widths=[1,1,1,1,1,1],basis=[];let weight=1;
 for(let i=0;i<6;i++){basis.push(mul(weight));weight*=2;}
 function enumerate(start,end){
  const rows=[];
  function visit(i,P,k){
   if(i===end){rows.push({P,k});return;}
   let term=null;const w=2**widths.slice(0,i).reduce((s,n)=>s+n,0);
   for(let d=0;d<2**widths[i];d++){visit(i+1,add(P,term),k+d*w);term=add(term,basis[i]);}
  }
  visit(start,null,0);return rows;
 }
 const left=enumerate(0,3),table=new Map();for(const row of left)if(!table.has(key(row.P)))table.set(key(row.P),row.k);
 const right=enumerate(3,6);mark('search');
 for(const row of right){const found=table.get(key(add(Q,neg(row.P))));if(found!==undefined){const k=mod(found+row.k,order);mark('verify');if(same(mul(k),Q))return finish('six-limb-mitm',k,Q);}}
 throw Error('MITM failed');
}
test('uniform add/double operation audit across four public-key-only toy solvers',()=>{
 const reports=[];
 for(let secret=1;secret<order;secret++){reset();const Q=mul(secret);const rows=[exhaustive(Q),bsgs(Q),pollard(Q),mitm(Q)];for(const row of rows)assert.equal(row.scalar,secret);reports.push(...rows);}
 const summary={};
 for(const name of ['exhaustive','bsgs','pollard-rho-map','six-limb-mitm']){
  const rows=reports.filter(r=>r.algorithm===name),sum={setup:{add:0,double:0},search:{add:0,double:0},verify:{add:0,double:0}};
  for(const row of rows)for(const part of Object.keys(sum))for(const op of ['add','double'])sum[part][op]+=row.operations[part][op];
  summary[name]={cases:rows.length,successRate:rows.length/18,meanOperations:Object.fromEntries(Object.keys(sum).map(part=>[part,{add:sum[part].add/rows.length,double:sum[part].double/rows.length}]))};
 }
 console.log('TOY_DLP_OPERATION_AUDIT='+JSON.stringify(summary));
 assert.deepEqual(Object.values(summary).map(x=>x.successRate),[1,1,1,1]);
});
