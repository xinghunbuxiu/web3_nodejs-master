'use strict';

// Similarity-shape descriptor from a public ECC point sequence.
// The extractor sees only affine public coordinates; scalar values are evaluator labels.
const crypto=require('node:crypto');
const {add,mul,G,P,N}=require('./ecc-coordinate-leakage-audit');
const OFFSETS=8,BINS=16,INVALID=Number.NaN;
function centeredDelta(a,b){
  let d=(b-a)%P;if(d<0n)d+=P;
  if(d>P/2n)d-=P;
  return d;
}
function shapeCompactness(points){
  if(!Array.isArray(points)||points.length!==OFFSETS)throw Error('expected exactly eight public points');
  if(points.some(q=>!q||typeof q.x!=='bigint'||typeof q.y!=='bigint'))throw Error('malformed or infinite public point');
  const distances=[];
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
    const dx=Number(centeredDelta(points[i].x,points[j].x))/Number(P);
    const dy=Number(centeredDelta(points[i].y,points[j].y))/Number(P);
    distances.push(Math.hypot(dx,dy));
  }
  const max=Math.max(...distances);
  if(!Number.isFinite(max)||max===0)return INVALID;
  // Sum of all pairwise distances divided by the diameter: invariant under
  // toroidal translation, reflection and axis swaps; scale-invariant when
  // scaling does not change the chosen modular geodesic branches.
  return distances.reduce((a,b)=>a+b,0)/max;
}
function makeRng(seed,domain){
  const digest=crypto.createHash('sha256').update(String(seed)+':'+domain).digest('hex');
  const mask=(1n<<256n)-1n;let state=BigInt('0x'+digest)&mask;if(state===0n)state=1n;
  return()=>{state^=state<<13n;state&=mask;state^=state>>7n;state&=mask;state^=state<<17n;state&=mask;return state;};
}
function shuffle(values,next){const out=values.slice();for(let i=out.length-1;i>0;i--){const j=Number(next()%BigInt(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function bin(value){if(!Number.isFinite(value))return BINS;return Math.min(BINS-1,Math.floor(value/28*BINS));}
function fit(values,labels){
  const counts=Array.from({length:BINS+1},()=>[0,0]);let positives=0;
  for(let i=0;i<labels.length;i++){counts[bin(values[i])][labels[i]]++;positives+=labels[i];}
  return{counts,fallback:positives*2>=labels.length?1:0};
}
function predict(model,values){return values.map(v=>{const c=model.counts[bin(v)];return c[0]===c[1]?model.fallback:(c[1]>c[0]?1:0);});}
function balancedAccuracy(pred,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(pred[i])tp++;}else{nn++;if(!pred[i])tn++;}}
  return .5*((np?tp/np:0)+(nn?tn/nn:0));
}
function wilson(successes,total,z=1.96){
  if(!total)return[0,1];
  const p=successes/total,z2=z*z,den=1+z2/total;
  const center=(p+z2/(2*total))/den;
  const radius=z*Math.sqrt((p*(1-p)/total)+z2/(4*total*total))/den;
  return[Math.max(0,center-radius),Math.min(1,center+radius)];
}
function interval(pred,labels){
  let tp=0,tn=0,np=0,nn=0;
  for(let i=0;i<labels.length;i++){if(labels[i]){np++;if(pred[i])tp++;}else{nn++;if(!pred[i])tn++;}}
  const sensitivity=np?tp/np:0,specificity=nn?tn/nn:0;
  const acc=.5*(sensitivity+specificity);
  const si=wilson(tp,np),ci=wilson(tn,nn);
  return{balancedAccuracy:acc,approximate95PercentInterval:[.5*(si[0]+ci[0]),.5*(si[1]+ci[1])]};
}
function descriptorSummary(values){
  const counts=Array.from({length:BINS+1},()=>0);
  for(const value of values)counts[bin(value)]++;
  const finite=values.filter(Number.isFinite);
  return{count:values.length,finiteCount:finite.length,min:finite.length?Math.min(...finite):null,max:finite.length?Math.max(...finite):null,mean:finite.length?finite.reduce((a,b)=>a+b,0)/finite.length:null,occupiedBins:counts.filter(x=>x>0).length,binCounts:counts};
}
function permutation(pred,labels,count,next){
  const observed=balancedAccuracy(pred,labels);let exceed=0;
  for(let i=0;i<count;i++)if(balancedAccuracy(pred,shuffle(labels,next))>=observed-1e-12)exceed++;
  return{pValue:(exceed+1)/(count+1),exceedances:exceed,permutations:count};
}
function makeSet(count,seed,domain){
  const next=makeRng(seed,domain),features=[],labels=[];
  for(let i=0;i<count;i++){
    const scalar=(next()%(N-BigInt(OFFSETS)))+1n;
    let q=mul(scalar);const points=[];
    for(let j=0;j<OFFSETS;j++){points.push(q);q=add(q,G);}
    features.push(shapeCompactness(points));
    labels.push(Number((scalar>>42n)&1n));
  }
  return{features,labels};
}
function audit({seed='20270120',trainSamples=2048,testSamples=2048,permutations=999}={}){
  for(const [name,v,min,max] of [['trainSamples',trainSamples,100,2048],['testSamples',testSamples,100,2048],['permutations',permutations,99,9999]])
    if(!Number.isInteger(v)||v<min||v>max)throw Error(name+' must be '+min+'..'+max);
  const train=makeSet(trainSamples,seed,'similarity-shape-training-v1');
  const test=makeSet(testSamples,seed,'similarity-shape-independent-test-v1');
  const model=fit(train.features,train.labels),pred=predict(model,test.features),observed=interval(pred,test.labels);
  const p=permutation(pred,test.labels,permutations,makeRng(seed,'similarity-shape-permutation-v1'));
  const shuffledTrain=shuffle(train.labels,makeRng(seed,'similarity-shape-shuffled-training-labels-v1'));
  const trainControl=balancedAccuracy(predict(fit(train.features,shuffledTrain),test.features),test.labels);
  const shuffledTestFeatures=shuffle(test.features,makeRng(seed,'similarity-shape-shuffled-test-features-v1'));
  const featureControl=balancedAccuracy(predict(model,shuffledTestFeatures),test.labels);
  return{curve:'secp256k1',seed:String(seed),hypothesis:{descriptor:'sum of 28 toroidal pairwise distances / maximum pairwise distance',sequence:'Q+jG, j=0..7',targetScalarBit:42,bins:BINS},
    training:{samples:trainSamples,domain:'similarity-shape-training-v1'},independentTest:{samples:testSamples,domain:'similarity-shape-independent-test-v1'},
    predictor:'16-bin majority classifier over one dimensionless public shape descriptor; unseen/tied bins use training majority.',
    observed:{...observed,positiveCount:test.labels.filter(x=>x===1).length,negativeCount:test.labels.filter(x=>x===0).length,trainingDescriptor:descriptorSummary(train.features),testDescriptor:descriptorSummary(test.features)},
    permutation:{...p,method:'shuffle independent-test labels while predictions are fixed'},
    controls:{shuffledTrainingLabelBalancedAccuracy:trainControl,shuffledTestShapeDescriptorBalancedAccuracy:featureControl},
    passesAllControls:observed.balancedAccuracy>Math.max(trainControl,featureControl),passesUnadjustedP05:p.pValue<=.05,
    invariances:['translation modulo p','reflection','axis swap / quarter-turn','uniform Euclidean similarity when no modular wrap changes geodesic branches'],
    interpretation:'This fixed shape descriptor tests one scalar bit only. A positive result would not recover the scalar or establish a practical discrete-log attack.'};
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');}
module.exports={shapeCompactness,centeredDelta,bin,fit,predict,balancedAccuracy,interval,wilson,audit};
