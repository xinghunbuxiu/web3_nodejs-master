'use strict';

// Preregistered confirmation of the exploratory ddx1Top32 / scalar-bit-42 result.
// The predictor receives only one binned public feature. Scalars remain evaluator labels.
const crypto=require('node:crypto');
const {mul,add,G,N,LABEL_BITS}=require('./ecc-coordinate-leakage-audit');
const {featureRow,OFFSETS,INVALID_FEATURE}=require('./ecc-multipoint-coordinate-audit');
const FEATURE='ddx1Top32',BIT=42,INVALID_BIN=16;

function makeRng(seed,domain){
  const digest=crypto.createHash('sha256').update(String(seed)+':'+domain).digest('hex');
  const mask=(1n<<256n)-1n;
  let state=BigInt('0x'+digest)&mask;if(state===0n)state=1n;
  return()=>{state^=state<<13n;state&=mask;state^=state>>7n;state&=mask;state^=state<<17n;state&=mask;return state;};
}
function shuffle(values,next){
  const out=values.slice();
  for(let i=out.length-1;i>0;i--){const j=Number(next()%BigInt(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
function bin(value){return value===INVALID_FEATURE?INVALID_BIN:value>>>28;}
function makeSet(count,seed,domain){
  const next=makeRng(seed,domain),features=[],labels=[];
  for(let i=0;i<count;i++){
    const scalar=(next()%(N-BigInt(OFFSETS)))+1n;
    let point=mul(scalar);const sequence=[];
    for(let j=0;j<OFFSETS;j++){sequence.push(point);point=add(point,G);}
    features.push(featureRow(sequence)[FEATURE]);
    labels.push(Number((scalar>>BigInt(BIT))&1n));
  }
  return{features,labels};
}
function fit(features,labels){
  const counts=Array.from({length:17},()=>[0,0]);let positives=0;
  for(let i=0;i<labels.length;i++){counts[bin(features[i])][labels[i]]++;positives+=labels[i];}
  return{counts,fallback:positives*2>=labels.length?1:0};
}
function predict(model,features){
  return features.map(value=>{const c=model.counts[bin(value)];return c[0]===c[1]?model.fallback:(c[1]>c[0]?1:0);});
}
function balancedAccuracy(predictions,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(predictions[i])tp++;}else{nn++;if(!predictions[i])tn++;}}
  return .5*((np?tp/np:0)+(nn?tn/nn:0));
}
function interval(predictions,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(predictions[i])tp++;}else{nn++;if(!predictions[i])tn++;}}
  const acc=.5*((np?tp/np:0)+(nn?tn/nn:0));
  const se=.5*Math.sqrt((np?((tp/np)*(1-tp/np))/np:0)+(nn?((tn/nn)*(1-tn/nn))/nn:0));
  return{balancedAccuracy:acc,approximate95PercentInterval:[Math.max(0,acc-1.96*se),Math.min(1,acc+1.96*se)]};
}
function permutation(predictions,labels,count,next){
  const observed=balancedAccuracy(predictions,labels);let exceed=0;
  for(let i=0;i<count;i++)if(balancedAccuracy(predictions,shuffle(labels,next))>=observed-1e-12)exceed++;
  return{pValue:(exceed+1)/(count+1),exceedances:exceed};
}
function audit({seed='20261227',trainSamples=4096,testSamples=4096,permutations=999}={}){
  for(const [name,value,min,max] of [['trainSamples',trainSamples,100,4096],['testSamples',testSamples,100,4096],['permutations',permutations,99,9999]])
    if(!Number.isInteger(value)||value<min||value>max)throw Error(name+' must be '+min+'..'+max);
  const train=makeSet(trainSamples,seed,'targeted-ddx1-bit42-training-v1');
  const test=makeSet(testSamples,seed,'targeted-ddx1-bit42-independent-test-v1');
  const model=fit(train.features,train.labels),predictions=predict(model,test.features);
  const observed=interval(predictions,test.labels);
  const p=permutation(predictions,test.labels,permutations,makeRng(seed,'targeted-ddx1-bit42-permutation-v1'));
  const shuffledTrain=shuffle(train.labels,makeRng(seed,'targeted-ddx1-bit42-shuffled-training-labels-v1'));
  const trainingControl=balancedAccuracy(predict(fit(train.features,shuffledTrain),test.features),test.labels);
  const shuffledFeatures=shuffle(test.features,makeRng(seed,'targeted-ddx1-bit42-shuffled-test-features-v1'));
  const coordinateControl=balancedAccuracy(predict(model,shuffledFeatures),test.labels);
  return{
    curve:'secp256k1',seed:String(seed),preregisteredHypothesis:{feature:FEATURE,scalarBit:BIT},
    training:{samples:trainSamples,domain:'targeted-ddx1-bit42-training-v1'},
    independentTest:{samples:testSamples,domain:'targeted-ddx1-bit42-independent-test-v1'},
    predictor:'16-bin majority classifier over one public coordinate-sequence feature; scalar labels are evaluator-only.',
    observed:{...observed,positiveCount:test.labels.reduce((a,b)=>a+b,0),negativeCount:test.labels.filter(x=>x===0).length},
    permutation:{...p,permutations,method:'shuffle independent-test labels while holding predictions fixed'},
    controls:{shuffledTrainingLabelBalancedAccuracy:trainingControl,shuffledTestCoordinateBalancedAccuracy:coordinateControl},
    passesControls:observed.balancedAccuracy>trainingControl&&observed.balancedAccuracy>coordinateControl,
    passesUnadjustedP05:p.pValue<=.05,
    interpretation:'A targeted statistical confirmation only. Even a positive result predicts one scalar bit; it does not recover the scalar or establish a practical discrete-logarithm attack.'
  };
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2)+'\\n');}
module.exports={audit,makeRng,bin,fit,predict,balancedAccuracy,permutation};
