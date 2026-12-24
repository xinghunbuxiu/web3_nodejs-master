// EXP-056 runner; deterministic simulation and publication are CI-validated.
// EXP-056 radial-versus-angular marginal sensitivity; unordered public cloud only.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/exp-005-public-background-cloud.json"), "utf8"));
const profile = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/renderer-profile-v1.json"), "utf8"));
if (profile.schema !== "ecc-renderer-profile/v1" || profile.profileId !== "sketch2-source-semantics-1440x900-v1") throw Error("renderer profile mismatch");

const divisor = BigInt(profile.quantization.divisorHex);
const unique = new Map();
for (const q of fixture.points) {
  const x = BigInt(q.x) / divisor, y = BigInt(q.y) / divisor;
  unique.set(x + "," + y, [Number(x) / profile.domain.xMax, Number(y) / profile.domain.yMax]);
}
const points = [...unique.values()], N = points.length;
if (N !== 2648) throw Error("unexpected unordered public point count: " + N);

const bounds = points.reduce((a,p)=>({
  minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),
  minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])
}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const anchor=[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2];
const polar=points.map(p=>{
  const dx=p[0]-anchor[0],dy=p[1]-anchor[1];
  let theta=Math.atan2(dy,dx);if(theta<0)theta+=2*Math.PI;
  return {r:Math.hypot(dx,dy),theta};
});
const radii=polar.map(p=>p.r),angles=polar.map(p=>p.theta);
const maxR=Math.max(...radii);
const targets=[{B:5,S:32,priorP:0.085},{B:8,S:8,priorP:0.09}];
const SIMS=4999,seeds=[0x56ec1001,0x56ec2002];

function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
function inBounds(x,y){return x>=bounds.minX&&x<=bounds.maxX&&y>=bounds.minY&&y<=bounds.maxY;}
function sample(random,model,stats){
  const out=new Array(N);let i=0,proposals=0;
  while(i<N){
    proposals++;
    const r=model==="preserve-radial-randomize-angle"?radii[Math.floor(random()*N)]:radii[Math.floor(random()*N)];
    const theta=model==="preserve-radial-randomize-angle"?random()*2*Math.PI:angles[Math.floor(random()*N)];
    const x=anchor[0]+r*Math.cos(theta),y=anchor[1]+r*Math.sin(theta);
    if(inBounds(x,y))out[i++]=[x,y];
  }
  stats.proposals+=proposals;stats.accepted+=N;
  return out;
}
function cells(ps,B,S){
  const out=new Uint32Array(B*S);
  for(const p of ps){
    const dx=p[0]-anchor[0],dy=p[1]-anchor[1];
    const rr=Math.min(B-1,Math.floor(Math.hypot(dx,dy)/maxR*B));
    let a=Math.atan2(dy,dx);if(a<0)a+=2*Math.PI;
    const ss=Math.min(S-1,Math.floor(a/(2*Math.PI)*S));
    out[rr*S+ss]++;
  }
  return out;
}
function run(model,target,seed){
  const salt=model==="preserve-radial-randomize-angle"?0x11111:0x22222;
  const baseSeed=(seed^(target.B*1009)^(target.S*9176)^salt)>>>0;
  const observed=cells(points,target.B,target.S),K=target.B*target.S;
  const pilotRandom=rng(baseSeed^0x6a09e667),pilotStats={proposals:0,accepted:0};
  const sum=new Float64Array(K),sum2=new Float64Array(K);
  for(let k=0;k<SIMS;k++){const c=cells(sample(pilotRandom,model,pilotStats),target.B,target.S);for(let j=0;j<K;j++){sum[j]+=c[j];sum2[j]+=c[j]*c[j];}}
  const mean=Array.from(sum,v=>v/SIMS);
  const sd=Array.from(sum2,(v,j)=>Math.sqrt(Math.max(0,(v-sum[j]*sum[j]/SIMS)/(SIMS-1))));
  const zeroVarianceCells=sd.filter(v=>v===0).length;
  const observedZeroVarianceMismatches=Array.from(observed,(v,j)=>sd[j]===0&&v!==mean[j]?1:0).reduce((a,b)=>a+b,0);
  const usable=Array.from({length:K},(_,j)=>j).filter(j=>sd[j]>0);
  const observedMax=usable.length?Math.max(...usable.map(j=>Math.abs((observed[j]-mean[j])/sd[j]))):null;
  const calibrationRandom=rng(baseSeed^0xbb67ae85),calibrationStats={proposals:0,accepted:0};
  let exceed=0,calibrationMaxSeen=0;
  const conclusive=observedZeroVarianceMismatches===0&&usable.length>0;
  if(conclusive){for(let k=0;k<SIMS;k++){const c=cells(sample(calibrationRandom,model,calibrationStats),target.B,target.S);let m=0;for(const j of usable)m=Math.max(m,Math.abs((c[j]-mean[j])/sd[j]));if(m>=observedMax)exceed++;calibrationMaxSeen=Math.max(calibrationMaxSeen,m);}}
  const p=conclusive?(1+exceed)/(SIMS+1):null,se=conclusive?Math.sqrt(p*(1-p)/(SIMS+1)):null;
  return {model,radialBands:target.B,angularSectors:target.S,priorEXP053P:target.priorP,seed:"0x"+seed.toString(16),
    pilotSimulations:SIMS,calibrationSimulations:SIMS,simulations:SIMS,totalSimulations:SIMS*2,zeroVarianceCells,usableCells:usable.length,observedZeroVarianceMismatches,
    maxAbsStandardScore:observedMax===null?null:Number(observedMax.toFixed(6)),calibrationMaxSeen:Number(calibrationMaxSeen.toFixed(6)),
    exceedances:conclusive?exceed:null,jointMonteCarloP:p===null?null:Number(p.toFixed(6)),monteCarloSE:se===null?null:Number(se.toFixed(6)),
    approx95CI:se===null?null:[Number(Math.max(0,p-1.96*se).toFixed(6)),Number(Math.min(1,p+1.96*se).toFixed(6))],
    status:conclusive?"calibrated":"inconclusive-zero-variance",observedCellTotal:observed.reduce((a,b)=>a+b,0),
    pilotAcceptanceRate:Number((pilotStats.accepted/pilotStats.proposals).toFixed(6)),
    calibrationAcceptanceRate:conclusive?Number((calibrationStats.accepted/calibrationStats.proposals).toFixed(6)):null};
}
const models=["preserve-radial-randomize-angle","preserve-angle-randomize-radius"];
const results=[];
for(const target of targets)for(const model of models)for(const seed of seeds)results.push(run(model,target,seed));
const result={
 schema:"ecc-radial-angular-marginal-sensitivity/v1",experiment:"EXP-056",
 scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",
 source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},
 geometry:{anchorId:"bounds-center",anchor,maxObservedRadius:maxR,bounds},
 method:{
  simulationsPerSeed:SIMS,pilotSimulationsPerSeed:SIMS,independentCalibrationSimulationsPerSeed:SIMS,totalSimulationsPerCase:SIMS*2,seeds:seeds.map(x=>"0x"+x.toString(16)),
  configurations:targets,models:[
   {id:models[0],description:"Resample observed empirical radii with replacement; draw independent uniform angles; reject samples outside the fixed observed rectangle."},
   {id:models[1],description:"Resample observed empirical angles with replacement; draw independent radii from the observed empirical radial distribution; reject samples outside the fixed observed rectangle."}
  ],
  statistic:"Maximum absolute standardized residual across nonzero-variance cells. Means and standard deviations are estimated on an independent pilot set; tail calibration uses a separate independent simulation set. Cases with observed mismatches in zero-variance cells are marked inconclusive.",
  fixedObservedAnchor:true,fixedObservedMaxRadius:true,fixedObservedRectangle:true,
  conditioningNote:"Rejection at the fixed rectangle boundary means the corresponding marginal is preserved at proposal level, not exactly after conditioning.",
  selectionEffect:"Configurations were selected after EXP-053 results; this is a sensitivity analysis, not an independent confirmatory test."
 },
 results,
 conclusion:"Contrast radial-preserving/angular-randomized and angle-preserving/radial-randomized nulls. A difference indicates whether the observed radial or angular marginal is sufficient to explain the cell-count statistic under the stated conditional models; neither null is asserted to be the true generating mechanism."
};
if(results.length!==8||results.some(x=>x.simulations!==SIMS||x.totalSimulations!==SIMS*2||x.pilotSimulations!==SIMS||x.calibrationSimulations!==SIMS||x.observedCellTotal!==N||x.usableCells+x.zeroVarianceCells!==x.radialBands*x.angularSectors||(x.status==="calibrated"&&(!Number.isFinite(x.jointMonteCarloP)||x.jointMonteCarloP<0||x.jointMonteCarloP>1))||(x.status!=="calibrated"&&x.jointMonteCarloP!==null)))throw Error("EXP-056 independent-calibration acceptance failed");
const json=JSON.stringify(result,null,2)+"\n";
for(const file of ["research/ecc-acceptance/results/exp-056-radial-angular-marginal-sensitivity.json","research/ecc-gallery/data/exp-056-radial-angular-marginal-sensitivity.json"]){
 const p=path.join(root,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,json);
}
const rows=results.map(x=>`| ${x.model} | ${x.radialBands}×${x.angularSectors} | ${x.seed} | ${x.status} | ${x.jointMonteCarloP===null?"N/A":x.jointMonteCarloP.toFixed(4)} | ${x.zeroVarianceCells} | ${x.observedZeroVarianceMismatches} | ${x.exceedances===null?"N/A":x.exceedances+"/"+SIMS} |`).join("\n");
const report=`# EXP-056 · 径向与角度边际敏感性分析

## 范围
仅使用 EXP-005 无序公开合成背景点云：原始记录 ${fixture.points.length}，量化去重后 ${N} 点。不读取或使用有序状态序列、秘密标量或秘密索引。

## 设计
固定包围盒中心锚点、观测最大半径、观测矩形支持域，以及 EXP-053 的 5×32、8×8 两个配置。每个模型、配置、种子使用 ${SIMS.toLocaleString()} 次独立 pilot 模拟和 ${SIMS.toLocaleString()} 次独立 calibration 模拟，合计 ${(SIMS*2).toLocaleString()} 次。

## 两个条件零假设
1. **保留径向边际、随机化角度**：有放回抽取观测半径，角度独立均匀抽取；矩形外样本拒绝。
2. **保留角度边际、随机化半径**：有放回抽取观测角度，半径从观测半径经验分布独立抽取；矩形外样本拒绝。

拒绝采样意味着保留的是提议阶段的边际；条件化后边际会有变化。两个模型均是敏感性对照，不是对真实生成过程的断言。

## 结果
| 模型 | 配置 | 种子 | 联合 p | 近似 95% 区间 | 最大 |z| | 超越次数 | 接受率 |
|---|---|---|---:|---:|---:|---:|---:|
${rows}

## 解释与限制
若保留径向边际的模型能解释观测统计量，而保留角度边际的模型不能，结果更符合径向分布对该统计量有较强解释力的情形；反之亦然。两者均不能解释时，可能存在径向—角度联合结构或模型错设。配置由 EXP-053 筛选，存在选择效应，因此本实验不是独立预注册确认检验。模拟结果只描述无序公开点云相对于指定模型的差异，不提供任何密码学秘密或恢复信息。
`;
for(const file of ["research/ecc-acceptance/reports/exp-056-radial-angular-marginal-sensitivity.md","research/ecc-gallery/reports/exp-056-radial-angular-marginal-sensitivity.md"])fs.writeFileSync(path.join(root,file),report);
console.log(JSON.stringify({points:N,models:models.length,configurations:targets.length,seeds:seeds.length,simulationsPerCase:SIMS,results},null,2));
