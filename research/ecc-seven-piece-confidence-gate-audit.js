'use strict';
// Preregistered confidence-gate confirmation on fresh synthetic routes.
// Calibration threshold 0.005 was selected from the earlier exploratory holdout;
// these seeds are fresh and are not used to tune the threshold.
const {spawnSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const seeds=['20270301','20270302','20270303'];
const samples=8;
const threshold=0.005;
const rows=[];
for(const seed of seeds){
  const run=spawnSync(process.execPath,[path.join(__dirname,'ecc-seven-piece-full-window-consensus-audit.js')],{
    input:JSON.stringify({seed,samples}),encoding:'utf8',maxBuffer:512*1024*1024
  });
  if(run.status!==0) throw new Error(`full-window audit failed for seed ${seed}: ${run.stderr}`);
  const result=JSON.parse(run.stdout);
  for(const row of result.rows){
    if(!row.skipped) rows.push({...row,seed});
  }
}
function summarize(group){
  const accepted=group.filter(r=>Number.isFinite(r.bestRmse)&&r.bestRmse<=threshold);
  const hits=accepted.filter(r=>r.top1).length;
  const allHits=group.filter(r=>r.top1).length;
  return {
    n:group.length,accepted:accepted.length,rejected:group.length-accepted.length,
    coverage:group.length?accepted.length/group.length:null,
    acceptedTop1:accepted.length?hits/accepted.length:null,
    acceptedHits:hits,acceptedErrors:accepted.length-hits,
    baselineTop1:group.length?allHits/group.length:null,
    recoveredCorrect:allHits?hits/allHits:null
  };
}
const byCommon={};
for(const count of [3,4,5,6]) byCommon[count]=summarize(rows.filter(r=>r.commonCount===count));
const result={
  experiment:'fresh-seed confidence gate confirmation',
  seeds,samplesPerSeed:samples,totalRoutes:seeds.length*samples,
  gate:{field:'bestRmse',operator:'<=',threshold,units:'normalized anchor-fit RMSE'},
  overall:summarize(rows),byCommon,
  rows,
  caveat:'Synthetic ordered trajectories only. Threshold was calibrated on a prior exploratory holdout and frozen before these fresh seeds. This does not validate raster-image extraction or private-key recovery.'
};
const out=process.argv[2]||'artifacts/ecc-confidence-gate';
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'confidence-gate-summary.json'),JSON.stringify(result,null,2)+'\\n');
process.stdout.write(JSON.stringify({overall:result.overall,byCommon:result.byCommon},null,2)+'\\n');
