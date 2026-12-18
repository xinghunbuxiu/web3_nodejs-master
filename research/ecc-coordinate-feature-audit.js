'use strict';

// Coordinate-difference audit for secp256k1. Public-key candidate features are
// only Q.x/Q.y and points Q + mG; scalar labels remain evaluator-side.
const P = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
const G = {
  x: 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
  y: 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
};
const mod = (a, m = P) => ((a % m) + m) % m;
function inv(a) {
  let b=P, x=1n, y=0n; a=mod(a);
  while (b) { const q=a/b; [a,b]=[b,a-q*b]; [x,y]=[y,x-q*y]; }
  if (a!==1n) throw Error('non-invertible');
  return mod(x);
}
function add(A,B) {
  if (!A) return B; if (!B) return A;
  if (A.x===B.x && mod(A.y+B.y)===0n) return null;
  const l=A.x===B.x ? mod((3n*A.x*A.x)*inv(2n*A.y)) : mod((B.y-A.y)*inv(B.x-A.x));
  const x=mod(l*l-A.x-B.x);
  return {x,y:mod(l*(A.x-x)-A.y)};
}
function mul(k, point=G) {
  let r=null, a=point;
  while(k>0n){if(k&1n)r=add(r,a);a=add(a,a);k>>=1n;}
  return r;
}
function rng(seed) {
  let x=BigInt(seed)||1n;
  return () => { x ^= x<<13n; x ^= x>>7n; x ^= x<<17n; return x & ((1n<<256n)-1n); };
}
const asNumber = x => Number(x);
function corr(xs,ys) {
  const n=xs.length, mx=xs.reduce((a,b)=>a+b,0)/n, my=ys.reduce((a,b)=>a+b,0)/n;
  let a=0,b=0,c=0;
  for(let i=0;i<n;i++){const dx=xs[i]-mx,dy=ys[i]-my;a+=dx*dy;b+=dx*dx;c+=dy*dy;}
  return a/Math.sqrt(b*c);
}
function audit({samples=512, seed='20261218'}={}) {
  if(!Number.isInteger(samples)||samples<32||samples>10000)throw Error('samples must be 32..10000');
  const next=rng(seed), labels=[], xTop=[], yTop=[], xLow=[], yLow=[];
  const offsets=[1n,2n**8n,2n**43n,2n**86n,2n**129n];
  const deltaStats=offsets.map(offset=>({offset:offset.toString(),sameX:0,meanAbsTopDelta:0}));
  for(let i=0;i<samples;i++){
    const d=(next()% (N-1n))+1n, q=mul(d);
    labels.push(Number(d&1n));
    xTop.push(Number(q.x>>224n)); yTop.push(Number(q.y>>224n));
    xLow.push(Number(q.x&0xffffffffn)); yLow.push(Number(q.y&0xffffffffn));
    for(let j=0;j<offsets.length;j++){
      const shifted=add(q,mul(offsets[j]));
      if(shifted.x===q.x)deltaStats[j].sameX++;
      deltaStats[j].meanAbsTopDelta += Math.abs(Number((shifted.x>>224n)-(q.x>>224n)));
    }
  }
  for(const s of deltaStats)s.meanAbsTopDelta/=samples;
  return {
    curve:'secp256k1',samples,seed:String(seed),
    correlationsWithScalarLsb:{
      xTop:corr(xTop,labels),yTop:corr(yTop,labels),
      xLow:corr(xLow,labels),yLow:corr(yLow,labels)
    },
    shiftedPointCoordinateStats:deltaStats,
    interpretation:'Exploratory finite-sample diagnostics only; correlations are not a scalar-recovery method. Shift offsets are public constants, and the evaluator never supplies d to a candidate.'
  };
}
if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}')}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={audit,add,mul,G,P,N};
