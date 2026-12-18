'use strict';

// Public-input-only sequence feature audit for Q, Q+G, ..., Q+7G.
// Scalar values are retained only by the evaluator to produce labels.
// The feature extractor receives public curve points, never scalar labels.
const {add,mul,G,P,N,LABEL_BITS}=require('./ecc-coordinate-leakage-audit');
const OFFSETS=8;
// 2^32 is outside the complete uint32 feature domain (0..2^32-1).
const INVALID_FEATURE=0x100000000;
const FEATURES=['x0Top32','y0Top32','dx1Top32','dy1Top32','ddx1Top32','ddy1Top32','slope0Top32','slopeDeltaTop32','xCrossRatioSumTop32','slopeCrossRatioSumTop32'];
const mod=(a)=>((a%P)+P)%P;
function inv(a){
  let b=P,x=1n,y=0n;a=mod(a);
  while(b){const q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}
  if(a!==1n)throw Error('non-invertible field element');
  return mod(x);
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
function top32(v){return Number((v&((1n<<256n)-1n))>>224n);}
function crossRatio(a,b,c,d){
  const denominator=mod((a-d)*(b-c));
  if(denominator===0n)return null;
  return mod(mod((a-c)*(b-d))*inv(denominator));
}
function crossRatioWindowSum(values){
  let sum=0n;
  for(let i=0;i<=values.length-4;i++){
    const value=crossRatio(values[i],values[i+1],values[i+2],values[i+3]);
    if(value===null)return null;
    sum=mod(sum+value);
  }
  return sum;
}
function featureRow(points){
  if(!Array.isArray(points)||points.length!==OFFSETS)throw Error(`expected exactly ${OFFSETS} finite public points`);
  if(points.some(point=>!point||typeof point.x!=='bigint'||typeof point.y!=='bigint'))throw Error('point at infinity or malformed affine point in public sequence');
  const dx=[],dy=[],slopes=[];
  for(let i=0;i<points.length-1;i++){
    const a=points[i],b=points[i+1];
    dx.push(mod(b.x-a.x));dy.push(mod(b.y-a.y));
    if(b.x===a.x){
      // Same point means tangent/doubling; opposite points mean a vertical chord.
      slopes.push(b.y===a.y?mod(3n*a.x*a.x*inv(2n*a.y)):null);
    }else slopes.push(mod((b.y-a.y)*inv(b.x-a.x)));
  }
  const ddx=mod(dx[1]-dx[0]),ddy=mod(dy[1]-dy[0]);
  return {
    x0Top32:top32(points[0].x),y0Top32:top32(points[0].y),
    dx1Top32:top32(dx[0]),dy1Top32:top32(dy[0]),
    ddx1Top32:top32(ddx),ddy1Top32:top32(ddy),
    slope0Top32:slopes[0]===null?INVALID_FEATURE:top32(slopes[0]),
    slopeDeltaTop32:slopes[0]===null||slopes[1]===null?INVALID_FEATURE:top32(mod(slopes[1]-slopes[0])),
    xCrossRatioSumTop32:(()=>{const v=crossRatioWindowSum(points.map(point=>point.x));return v===null?INVALID_FEATURE:top32(v);})(),
    slopeCrossRatioSumTop32:(()=>{if(slopes.some(v=>v===null))return INVALID_FEATURE;const v=crossRatioWindowSum(slopes);return v===null?INVALID_FEATURE:top32(v);})()
  };
}
function bin(v){return v===INVALID_FEATURE?16:v>>>28;}
function mi(values,labels,indices){
  const joint=Array.from({length:17},()=>[0,0]),tot=[0,0],n=indices.length;
  for(const i of indices){const b=bin(values[i]),y=labels[i];joint[b][y]++;tot[y]++;}
  let out=0;
  for(let b=0;b<17;b++)for(let y=0;y<2;y++){
    const c=joint[b][y];if(!c||!tot[y])continue;
    const pb=(joint[b][0]+joint[b][1])/n,py=tot[y]/n,p=c/n;
    out+=p*Math.log2(p/(pb*py));
  }
  return out;
}
function evaluate(values,labels){
  const train=[],test=[];
  for(let i=0;i<labels.length;i++)(i%5===0?test:train).push(i);
  const counts=Array.from({length:17},()=>[0,0]);let pos=0;
  for(const i of train){const y=labels[i];counts[bin(values[i])][y]++;pos+=y;}
  const fallback=pos*2>=train.length?1:0;
  let tp=0,tn=0,np=0,nn=0;
  for(const i of test){
    const y=labels[i],c=counts[bin(values[i])];
    const pred=c[0]===c[1]?fallback:(c[1]>c[0]?1:0);
    if(y){np++;if(pred)tp++;}else{nn++;if(!pred)tn++;}
  }
  const sens=np?tp/np:0,spec=nn?tn/nn:0,acc=(sens+spec)/2;
  const se=.5*Math.sqrt(sens*(1-sens)/Math.max(1,np)+spec*(1-spec)/Math.max(1,nn));
  return {heldOutBalancedAccuracy:acc,approximate95PercentInterval:[Math.max(0,acc-1.96*se),Math.min(1,acc+1.96*se)],heldOutMutualInformationBits:mi(values,labels,test),trainSamples:train.length,testSamples:test.length};
}
function shuffle(a,next){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Number(next()%BigInt(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function audit({samples=512,seed='20261221'}={}){
  if(!Number.isInteger(samples)||samples<100||samples>2048)throw Error('samples must be 100..2048');
  const next=rng(seed),features=Object.fromEntries(FEATURES.map(k=>[k,[]]));
  const labels=Object.fromEntries(LABEL_BITS.map(b=>[b,[]]));
  for(let i=0;i<samples;i++){
    // Keep d+7 below the group order so every Q+jG remains affine.
    const d=(next()%(N-BigInt(OFFSETS)))+1n;
    let q=mul(d),points=[];
    for(let j=0;j<OFFSETS;j++){points.push(q);q=add(q,G);}
    const row=featureRow(points);
    for(const name of FEATURES)features[name].push(row[name]);
    for(const bit of LABEL_BITS)labels[bit].push(Number((d>>BigInt(bit))&1n));
  }
  const results={};
  for(const bit of LABEL_BITS){
    const y=labels[bit],shuffledY=shuffle(y,next);results[bit]={};
    for(const name of FEATURES){
      const values=features[name],shuffledValues=shuffle(values,next);
      results[bit][name]={
        observed:evaluate(values,y),
        shuffledLabelControl:evaluate(values,shuffledY),
        shuffledCoordinateControl:evaluate(shuffledValues,y)
      };
    }
  }
  return {
    curve:'secp256k1',samples,seed:String(seed),sequence:'Q+jG, j=0..7',
    offsets:OFFSETS,features:FEATURES,labelBits:LABEL_BITS,results,
    arithmetic:'All differences and slopes are exact modulo p. Slope is (y[i+1]-y[i])/(x[i+1]-x[i]) mod p.',
    split:'Deterministic 80/20 held-out split by sample index. Scalar bits are evaluator-only labels.',
    controls:'Label-shuffled and cross-sample coordinate-shuffled controls; each control breaks the original sample-to-label association.',
    interpretation:'Exploratory finite-sample diagnostics. The sequence is a deterministic public transformation of Q and cannot add information-theoretic entropy. Any predictive gain must replicate on independent seeds and beat both controls; this experiment does not recover private scalars.'
  };
}
if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={audit,featureRow,FEATURES,OFFSETS,INVALID_FEATURE,crossRatio,crossRatioWindowSum,mod,inv,rng};
