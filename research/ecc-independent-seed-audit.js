'use strict';

// Independent-seed public-coordinate generalization audit.
// Scalars are evaluator-only labels; the predictor receives coordinate features only.
const crypto=require('node:crypto');
const {mul,add,G,N,LABEL_BITS}=require('./ecc-coordinate-leakage-audit');
const {featureRow,FEATURES:MULTI_FEATURES,OFFSETS,INVALID_FEATURE}=require('./ecc-multipoint-coordinate-audit');
const SINGLE_FEATURES=['xTop32','xLow32','yTop32','yLow32'];
const FEATURE_NAMES=[...SINGLE_FEATURES,...MULTI_FEATURES];
const INVALID_BIN=16;

function makeRng(seed,split){
  const digest=crypto.createHash('sha256').update(String(seed)+':'+split).digest('hex');
  const mask=(1n<<256n)-1n;
  let state=BigInt('0x'+digest)&mask;
  if(state===0n)state=1n;
  return()=>{
    state^=state<<13n;state&=mask;
    state^=state>>7n;state&=mask;
    state^=state<<17n;state&=mask;
    return state;
  };
}
function shuffle(values,next){
  const out=values.slice();
  for(let i=out.length-1;i>0;i--){
    const j=Number(next()%BigInt(i+1));
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}
function bin(value){return value===INVALID_FEATURE?INVALID_BIN:value>>>28;}
function makeSampleSet(count,seed,split){
  const next=makeRng(seed,split);
  const features=Object.fromEntries(FEATURE_NAMES.map(name=>[name,[]]));
  const labels=Object.fromEntries(LABEL_BITS.map(bit=>[bit,[]]));
  for(let i=0;i<count;i++){
    const d=(next()%(N-BigInt(OFFSETS)))+1n;
    const q=mul(d);
    const single={
      xTop32:Number(q.x>>224n),xLow32:Number(q.x&0xffffffffn),
      yTop32:Number(q.y>>224n),yLow32:Number(q.y&0xffffffffn)
    };
    let point=q;
    const sequence=[];
    for(let j=0;j<OFFSETS;j++){sequence.push(point);point=add(point,G);}
    const multi=featureRow(sequence);
    for(const name of SINGLE_FEATURES)features[name].push(single[name]);
    for(const name of MULTI_FEATURES)features[name].push(multi[name]);
    for(const bit of LABEL_BITS)labels[bit].push(Number((d>>BigInt(bit))&1n));
  }
  return{features,labels,count};
}
function fit(values,labels){
  const counts=Array.from({length:17},()=>[0,0]);let positives=0;
  for(let i=0;i<labels.length;i++){counts[bin(values[i])][labels[i]]++;positives+=labels[i];}
  return{counts,fallback:positives*2>=labels.length?1:0};
}
function predict(model,values){
  return values.map(value=>{
    const c=model.counts[bin(value)];
    return c[0]===c[1]?model.fallback:(c[1]>c[0]?1:0);
  });
}
function balancedAccuracy(predictions,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){
    if(labels[i]){np++;if(predictions[i])tp++;}
    else{nn++;if(!predictions[i])tn++;}
  }
  return 0.5*((np?tp/np:0)+(nn?tn/nn:0));
}
function permutationPValue(predictions,labels,permutations,next){
  const observed=balancedAccuracy(predictions,labels);let exceed=0;
  for(let i=0;i<permutations;i++){
    if(balancedAccuracy(predictions,shuffle(labels,next))>=observed-1e-12)exceed++;
  }
  return{observed,pValue:(exceed+1)/(permutations+1),exceedances:exceed};
}
function benjaminiHochberg(rows){
  const pValue = row => row.permutationPValue ?? row.pValue;
  const ordered=rows.slice().sort((a,b)=>pValue(a)-pValue(b));
  let nextQ=1;
  for(let i=ordered.length-1;i>=0;i--){
    nextQ=Math.min(nextQ,pValue(ordered[i])*ordered.length/(i+1));
    ordered[i].qValueBH=Math.min(1,nextQ);
  }
}
function audit({seed='20261224',trainSamples=512,testSamples=256,permutations=999}={}){
  for(const [name,value,min,max] of [
    ['trainSamples',trainSamples,100,4096],
    ['testSamples',testSamples,100,4096],
    ['permutations',permutations,99,9999]
  ])if(!Number.isInteger(value)||value<min||value>max)throw Error(name+' must be '+min+'..'+max);
  const train=makeSampleSet(trainSamples,seed,'training-private-scalar-set-v1');
  const test=makeSampleSet(testSamples,seed,'independent-test-private-scalar-set-v1');
  const rows=[];
  for(const bit of LABEL_BITS){
    const trainLabels=train.labels[bit],testLabels=test.labels[bit];
    const shuffledTrainLabels=shuffle(trainLabels,makeRng(seed,'train-label-control-'+bit));
    for(const feature of FEATURE_NAMES){
      const model=fit(train.features[feature],trainLabels);
      const predictions=predict(model,test.features[feature]);
      const permuted=permutationPValue(predictions,testLabels,permutations,makeRng(seed,'test-permutation-'+bit+'-'+feature));
      const labelModel=fit(train.features[feature],shuffledTrainLabels);
      const labelControl=balancedAccuracy(predict(labelModel,test.features[feature]),testLabels);
      const shuffledTestFeatures=shuffle(test.features[feature],makeRng(seed,'test-coordinate-control-'+bit+'-'+feature));
      const coordinateControl=balancedAccuracy(predict(model,shuffledTestFeatures),testLabels);
      const positiveCount=testLabels.reduce((a,b)=>a+b,0);
      rows.push({
        bit,feature,independentTestBalancedAccuracy:permuted.observed,
        permutationPValue:permuted.pValue,permutationExceedances:permuted.exceedances,
        shuffledTrainingLabelBalancedAccuracy:labelControl,
        shuffledTestCoordinateBalancedAccuracy:coordinateControl,
        testPositiveCount:positiveCount,testNegativeCount:testLabels.length-positiveCount
      });
    }
  }
  benjaminiHochberg(rows);
  return{
    curve:'secp256k1',seed:String(seed),
    training:{samples:trainSamples,seedDomain:'training-private-scalar-set-v1'},
    independentTest:{samples:testSamples,seedDomain:'independent-test-private-scalar-set-v1'},
    featureNames:FEATURE_NAMES,featureCount:FEATURE_NAMES.length,labelBits:LABEL_BITS,
    comparisonCount:rows.length,permutationsPerComparison:permutations,
    multipleComparisonCorrection:'Benjamini-Hochberg false-discovery-rate adjustment across all feature × bit comparisons.',
    controls:['training labels shuffled independently per bit','test coordinate feature rows shuffled independently per feature × bit'],
    significantAtFDR05:rows.filter(row=>row.qValueBH<=0.05).length,
    results:rows,
    interpretation:'Independent-seed generalization diagnostic only. A statistical signal is not private-key recovery; replication and measurable candidate-space reduction are required.'
  };
}
if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={audit,FEATURE_NAMES,LABEL_BITS,bin,fit,predict,balancedAccuracy,benjaminiHochberg};
