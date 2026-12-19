'use strict';

// Preregistered 2D public-coordinate binning test for scalar bit 42.
// The predictor sees only the public (ddx1Top32, ddy1Top32) feature pair.
const crypto=require('node:crypto');
const {mul,add,N}=require('./ecc-coordinate-leakage-audit');
const {featureRow,OFFSETS,INVALID_FEATURE}=require('./ecc-multipoint-coordinate-audit');
const BIT=42,BINS=8,INVALID_BIN=8,GRID=BINS+1;
function makeRng(seed,domain){
  const digest=crypto.createHash('sha256').update(String(seed)+':'+domain).digest('hex');
  const mask=(1n<<256n)-1n;let state=BigInt('0x'+digest)&mask;if(!state)state=1n;
  return()=>{state^=state<<13n;state&=mask;state^=state>>7n;state&=mask;state^=state<<17n;state&=mask;return state;};
}
function shuffle(values,next){const out=values.slice();for(let i=out.length-1;i>0;i--){const j=Number(next()%BigInt(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function bin(value){return value===INVALID_FEATURE?INVALID_BIN:(value>>>29);}
function cell(x,y){return bin(x)*GRID+bin(y);}
function makeSet(count,seed,domain){
  const next=makeRng(seed,domain),xs=[],ys=[],labels=[];
  const {G}=require('./ecc-coordinate-leakage-audit');
  for(let i=0;i<count;i++){
    const scalar=(next()%(N-BigInt(OFFSETS)))+1n;
    let q=mul(scalar);const points=[];
    for(let j=0;j<OFFSETS;j++){points.push(q);q=add(q,G);}
    const row=featureRow(points);
    xs.push(row.ddx1Top32);ys.push(row.ddy1Top32);labels.push(Number((scalar>>BigInt(BIT))&1n));
  }
  return{xs,ys,labels};
}
function fit(xs,ys,labels){
  const counts=Array.from({length:GRID*GRID},()=>[0,0]);let positives=0;
  for(let i=0;i<labels.length;i++){counts[cell(xs[i],ys[i])][labels[i]]++;positives+=labels[i];}
  return{counts,fallback:positives*2>=labels.length?1:0};
}
function predict(model,xs,ys){return xs.map((x,i)=>{const c=model.counts[cell(x,ys[i])];return c[0]===c[1]?model.fallback:(c[1]>c[0]?1:0);});}
function balancedAccuracy(pred,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(pred[i])tp++;}else{nn++;if(!pred[i])tn++;}}
  return .5*((np?tp/np:0)+(nn?tn/nn:0));
}
function interval(pred,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(pred[i])tp++;}else{nn++;if(!pred[i])tn++;}}
  const acc=.5*((np?tp/np:0)+(nn?tn/nn:0));
  const se=.5*Math.sqrt((np?tp/np*(1-tp/np)/np:0)+(nn?tn/nn*(1-tn/nn)/nn:0));
  return{balancedAccuracy:acc,approximate95PercentInterval:[Math.max(0,acc-1.96*se),Math.min(1,acc+1.96*se)]};
}
function permutation(pred,labels,count,next){
  const observed=balancedAccuracy(pred,labels);let exceed=0;
  for(let i=0;i<count;i++)if(balancedAccuracy(pred,shuffle(labels,next))>=observed-1e-12)exceed++;
  return{pValue:(exceed+1)/(count+1),exceedances:exceed,permutations:count};
}
function audit({seed='20270110',trainSamples=4096,testSamples=4096,permutations=999}={}){
  for(const [name,v,min,max] of [['trainSamples',trainSamples,100,4096],['testSamples',testSamples,100,4096],['permutations',permutations,99,9999]])
    if(!Number.isInteger(v)||v<min||v>max)throw Error(name+' must be '+min+'..'+max);
  const train=makeSet(trainSamples,seed,'public-2d-bit42-training-v1');
  const test=makeSet(testSamples,seed,'public-2d-bit42-independent-test-v1');
  const model=fit(train.xs,train.ys,train.labels),pred=predict(model,test.xs,test.ys),observed=interval(pred,test.labels);
  const p=permutation(pred,test.labels,permutations,makeRng(seed,'public-2d-bit42-permutation-v1'));
  const trainShuffled=shuffle(train.labels,makeRng(seed,'public-2d-bit42-shuffled-training-labels-v1'));
  const trainControl=balancedAccuracy(predict(fit(train.xs,train.ys,trainShuffled),test.xs,test.ys),test.labels);
  const pairOrder=shuffle(Array.from({length:testSamples},(_,i)=>i),makeRng(seed,'public-2d-bit42-shuffled-test-pairs-v1'));
  const pairControl=balancedAccuracy(predict(model,pairOrder.map(i=>test.xs[i]),pairOrder.map(i=>test.ys[i])),test.labels);
  const yShuffled=shuffle(test.ys,makeRng(seed,'public-2d-bit42-shuffled-y-v1'));
  const decorrelatedControl=balancedAccuracy(predict(model,test.xs,yShuffled),test.labels);
  return{curve:'secp256k1',seed:String(seed),hypothesis:{features:['ddx1Top32','ddy1Top32'],binsPerAxis:BINS,scalarBit:BIT},
    training:{samples:trainSamples,domain:'public-2d-bit42-training-v1'},independentTest:{samples:testSamples,domain:'public-2d-bit42-independent-test-v1'},
    predictor:'9x9 majority classifier (8 bins per axis plus invalid sentinel); unseen/tied cells use training majority.',
    observed:{...observed,positiveCount:test.labels.filter(x=>x===1).length,negativeCount:test.labels.filter(x=>x===0).length},
    permutation:{...p,method:'shuffle independent-test labels with predictions fixed'},
    controls:{shuffledTrainingLabelBalancedAccuracy:trainControl,shuffledTestCoordinatePairsBalancedAccuracy:pairControl,independentlyShuffledYBalancedAccuracy:decorrelatedControl},
    passesAllControls:observed.balancedAccuracy>Math.max(trainControl,pairControl,decorrelatedControl),
    passesUnadjustedP05:p.pValue<=.05,
    interpretation:'A single-bit prediction test using public coordinate features only; a positive result would not recover a private scalar or establish a practical discrete-log attack.'};
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');}
module.exports={audit,bin,cell,fit,predict,balancedAccuracy,permutation};
