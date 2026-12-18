'use strict';

// Evaluator-side leakage diagnostics for secp256k1 public coordinates.
// Features consume Q.x/Q.y only; scalar bits are evaluator labels, never solver input.
const P=0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const N=0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
const G={
  x:0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
  y:0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
};
const LABEL_BITS=[0,1,2,7,31,42,43,85,86,127,128,191,255];
const FEATURE_NAMES=['xTop32','xLow32','yTop32','yLow32'];
const mod=(a,m=P)=>((a%m)+m)%m;
function inv(a){
  let b=P,x=1n,y=0n;a=mod(a);
  while(b){const q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}
  if(a!==1n)throw Error('non-invertible');
  return mod(x);
}
function add(A,B){
  if(!A)return B;if(!B)return A;
  if(A.x===B.x&&mod(A.y+B.y)===0n)return null;
  const slope=A.x===B.x?mod(3n*A.x*A.x*inv(2n*A.y)):mod((B.y-A.y)*inv(B.x-A.x));
  const x=mod(slope*slope-A.x-B.x);
  return{x,y:mod(slope*(A.x-x)-A.y)};
}
function mul(k,point=G){
  let r=null,a=point;
  while(k>0n){if(k&1n)r=add(r,a);a=add(a,a);k>>=1n;}
  return r;
}
function rng(seed){
  const mask=(1n<<256n)-1n;
  let x=(BigInt(seed)&mask)||1n;
  return()=>{
    x^=x<<13n;x&=mask;
    x^=x>>7n;x&=mask;
    x^=x<<17n;x&=mask;
    return x;
  };
}
function pearson(xs,ys){
  const n=xs.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;
  let cov=0,vx=0,vy=0;
  for(let i=0;i<n;i++){const dx=xs[i]-mx,dy=ys[i]-my;cov+=dx*dy;vx+=dx*dx;vy+=dy*dy;}
  return vx&&vy?cov/Math.sqrt(vx*vy):0;
}
const binFeature=(v,name)=>name.endsWith('Top32')?(v>>>28):(v&15);
function mutualInformation(features,labels,indices,name){
  const joint=Array.from({length:16},()=>[0,0]),totals=[0,0],n=indices.length;
  for(const i of indices){const b=binFeature(features[i],name),y=labels[i];joint[b][y]++;totals[y]++;}
  let mi=0;
  for(let b=0;b<16;b++)for(let y=0;y<2;y++){
    const c=joint[b][y];if(!c||!totals[y])continue;
    const pb=(joint[b][0]+joint[b][1])/n,py=totals[y]/n,pby=c/n;
    mi+=pby*Math.log2(pby/(pb*py));
  }
  return mi;
}
function evaluate(features,labels,name){
  const train=[],test=[];
  for(let i=0;i<labels.length;i++)(i%5===0?test:train).push(i);
  const counts=Array.from({length:16},()=>[0,0]);let trainPos=0;
  for(const i of train){const y=labels[i];counts[binFeature(features[i],name)][y]++;trainPos+=y;}
  const globalClass=trainPos*2>=train.length?1:0;
  const predictions=test.map(i=>{
    const c=counts[binFeature(features[i],name)];
    return c[0]===c[1]?globalClass:(c[1]>c[0]?1:0);
  });
  let tp=0,tn=0,positives=0,negatives=0;
  for(let j=0;j<test.length;j++){
    const y=labels[test[j]],p=predictions[j];
    if(y){positives++;if(p)tp++;}else{negatives++;if(!p)tn++;}
  }
  const sensitivity=positives?tp/positives:0,specificity=negatives?tn/negatives:0;
  const accuracy=(sensitivity+specificity)/2;
  const se=.5*Math.sqrt(sensitivity*(1-sensitivity)/Math.max(1,positives)+specificity*(1-specificity)/Math.max(1,negatives));
  return{
    heldOutBalancedAccuracy:accuracy,
    approximate95PercentInterval:[Math.max(0,accuracy-1.96*se),Math.min(1,accuracy+1.96*se)],
    heldOutMutualInformationBits:mutualInformation(features,labels,test,name),
    heldOutPositiveCount:positives,heldOutNegativeCount:negatives,
    trainSamples:train.length,testSamples:test.length
  };
}
function shuffle(values,next){
  const out=values.slice();
  for(let i=out.length-1;i>0;i--){const j=Number(next()%BigInt(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
function audit({samples=512,seed='20261218'}={}){
  if(!Number.isInteger(samples)||samples<100||samples>4096)throw Error('samples must be 100..4096');
  const next=rng(seed),features=Object.fromEntries(FEATURE_NAMES.map(n=>[n,[]]));
  const labels=Object.fromEntries(LABEL_BITS.map(b=>[b,[]]));
  for(let i=0;i<samples;i++){
    const d=(next()%(N-1n))+1n,q=mul(d);
    features.xTop32.push(Number(q.x>>224n));
    features.xLow32.push(Number(q.x&0xffffffffn));
    features.yTop32.push(Number(q.y>>224n));
    features.yLow32.push(Number(q.y&0xffffffffn));
    for(const bit of LABEL_BITS)labels[bit].push(Number((d>>BigInt(bit))&1n));
  }
  const results={};
  for(const bit of LABEL_BITS){
    const y=labels[bit],shuffled=shuffle(y,next);results[bit]={};
    for(const name of FEATURE_NAMES)results[bit][name]={
      observed:evaluate(features[name],y,name),
      shuffledLabelControl:evaluate(features[name],shuffled,name),
      correlation:pearson(features[name],y)
    };
  }
  return{
    curve:'secp256k1',samples,seed:String(seed),labelBits:LABEL_BITS,featureNames:FEATURE_NAMES,
    split:'Deterministic 80/20 split by sample index; scalar labels are evaluator-only.',
    binning:'Each 32-bit feature is reduced to one of 16 bins (top or bottom nibble).',
    results,
    interpretation:'Exploratory finite-sample diagnostics only. A signal must exceed shuffled controls and replicate on independent seeds before it is treated as evidence. This does not recover scalars.'
  };
}
if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={audit,add,mul,G,P,N,LABEL_BITS,rng};
