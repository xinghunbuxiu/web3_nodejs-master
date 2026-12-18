'use strict';
const fs=require('node:fs');
const keyOf=row=>String(row.bit)+':'+row.feature;
function aggregate(reports,{fdrThreshold=0.05}={}){
  if(!Array.isArray(reports)||reports.length<2)throw Error('at least two independent seed reports are required');
  if(!(fdrThreshold>0&&fdrThreshold<1))throw Error('fdrThreshold must be between 0 and 1');
  const seedNames=reports.map(report=>String(report.seed));
  if(new Set(seedNames).size!==seedNames.length)throw Error('duplicate seed report');
  if(!Array.isArray(reports[0].results))throw Error('report results must be an array');
  const keys=new Set(reports[0].results.map(keyOf));
  for(const report of reports){
    if(!Array.isArray(report.results))throw Error('report results must be an array');
    const current=new Set(report.results.map(keyOf));
    if(current.size!==keys.size||[...keys].some(key=>!current.has(key)))throw Error('reports have mismatched feature/bit families');
  }
  const rows=[];
  for(const key of keys){
    const observations=reports.map(report=>report.results.find(row=>keyOf(row)===key));
    const advantages=observations.map(row=>row.independentTestBalancedAccuracy-Math.max(row.shuffledTrainingLabelBalancedAccuracy,row.shuffledTestCoordinateBalancedAccuracy));
    const fdrPass=observations.every(row=>Number.isFinite(row.qValueBH)&&row.qValueBH<=fdrThreshold);
    const controlPass=advantages.every(value=>value>0);
    rows.push({
      bit:observations[0].bit,feature:observations[0].feature,seeds:seedNames.length,
      meanBalancedAccuracy:observations.reduce((sum,row)=>sum+row.independentTestBalancedAccuracy,0)/observations.length,
      minimumControlAdvantage:Math.min(...advantages),
      meanControlAdvantage:advantages.reduce((sum,value)=>sum+value,0)/advantages.length,
      maximumAdjustedQValue:Math.max(...observations.map(row=>row.qValueBH)),
      beatsBothControlsEverySeed:controlPass,passesFdrEverySeed:fdrPass,
      replicatedSignal:controlPass&&fdrPass
    });
  }
  rows.sort((a,b)=>Number(b.replicatedSignal)-Number(a.replicatedSignal)||b.minimumControlAdvantage-a.minimumControlAdvantage);
  return{
    reportCount:reports.length,seeds:seedNames,fdrThreshold,comparisonCount:rows.length,
    replicatedSignalCount:rows.filter(row=>row.replicatedSignal).length,rows,
    interpretation:'A replicatedSignal requires the same feature/bit to beat both controls and pass FDR in every supplied independent-seed report. This is a statistical signal criterion, not scalar recovery.'
  };
}
if(require.main===module){
  const files=process.argv.slice(2);
  if(files.length<2)throw Error('usage: node research/ecc-independent-seed-aggregate.js report1.json report2.json [report3.json ...]');
  const reports=files.map(file=>JSON.parse(fs.readFileSync(file,'utf8')));
  process.stdout.write(JSON.stringify(aggregate(reports),null,2)+'\n');
}
module.exports={aggregate};
