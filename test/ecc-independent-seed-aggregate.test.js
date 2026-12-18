'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {aggregate}=require('../research/ecc-independent-seed-aggregate');
function report(seed,rows){return{seed,results:rows};}
function row(bit,feature,accuracy,trainControl,coordinateControl,qValueBH){
  return{bit,feature,independentTestBalancedAccuracy:accuracy,
    shuffledTrainingLabelBalancedAccuracy:trainControl,
    shuffledTestCoordinateBalancedAccuracy:coordinateControl,qValueBH};
}
test('replication gate requires both controls and FDR in every independent seed',()=>{
  const reports=[
    report('a',[row(7,'xTop32',0.58,0.51,0.52,0.01),row(7,'yTop32',0.56,0.51,0.52,0.01)]),
    report('b',[row(7,'xTop32',0.57,0.50,0.52,0.02),row(7,'yTop32',0.60,0.50,0.52,0.01)]),
    report('c',[row(7,'xTop32',0.59,0.52,0.53,0.03),row(7,'yTop32',0.61,0.50,0.52,0.20)])
  ];
  const result=aggregate(reports);
  assert.equal(result.replicatedSignalCount,1);
  const x=result.rows.find(item=>item.feature==='xTop32');
  const y=result.rows.find(item=>item.feature==='yTop32');
  assert.equal(x.replicatedSignal,true);
  assert.equal(y.replicatedSignal,false);
  assert.ok(x.minimumControlAdvantage>0);
});
test('aggregate rejects duplicate seeds and mismatched feature families',()=>{
  assert.throws(()=>aggregate([report('same',[row(1,'x',0.5,0.5,0.5,1)]),report('same',[row(1,'x',0.5,0.5,0.5,1)])]),/duplicate seed/);
  assert.throws(()=>aggregate([report('a',[row(1,'x',0.5,0.5,0.5,1)]),report('b',[row(1,'y',0.5,0.5,0.5,1)])]),/mismatched/);
});
test('aggregate requires at least two independent reports',()=>{
  assert.throws(()=>aggregate([report('a',[row(1,'x',0.5,0.5,0.5,1)])]),/at least two/);
});
