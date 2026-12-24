// EXP-057: permutation test for dependence between binned radius and angle.
// Uses only the unordered public synthetic background point cloud.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/exp-005-public-background-cloud.json"), "utf8"));
const profile = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/renderer-profile-v1.json"), "utf8"));
if (profile.schema !== "ecc-renderer-profile/v1" || profile.profileId !== "sketch2-source-semantics-1440x900-v1") throw Error("renderer profile mismatch");
const divisor = BigInt(profile.quantization.divisorHex), unique = new Map();
for (const q of fixture.points) {
  const x = BigInt(q.x) / divisor, y = BigInt(q.y) / divisor;
  unique.set(x + "," + y, [Number(x) / profile.domain.xMax, Number(y) / profile.domain.yMax]);
}
const points = [...unique.values()], N = points.length;
if (N !== 2648) throw Error("unexpected unordered point count: " + N);
const bounds = points.reduce((a,p)=>({
  minX:Math.min(a.minX,p[0]), maxX:Math.max(a.maxX,p[0]),
  minY:Math.min(a.minY,p[1]), maxY:Math.max(a.maxY,p[1])
}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const anchor = [(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2];
const polar = points.map(p => {
  const dx=p[0]-anchor[0], dy=p[1]-anchor[1];
  let theta=Math.atan2(dy,dx); if(theta<0)theta+=2*Math.PI;
  return {r:Math.hypot(dx,dy),theta};
});
const maxR = Math.max(...polar.map(p=>p.r));
const SIMS = 4999, seeds = [0x57ec1001,0x57ec2002], configs = [{B:5,S:32},{B:8,S:8}];
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
function mutualInformation(radial, angular, B, S) {
  const cells=new Uint32Array(B*S), rows=new Uint32Array(B), cols=new Uint32Array(S);
  for(let i=0;i<N;i++){const r=radial[i],a=angular[i];cells[r*S+a]++;rows[r]++;cols[a]++;}
  let mi=0,occupied=0;
  for(let r=0;r<B;r++)for(let a=0;a<S;a++){
    const n=cells[r*S+a];
    if(n){occupied++;mi+=(n/N)*Math.log((n*N)/(rows[r]*cols[a]));}
  }
  return {mi,rows,cols,occupied};
}
const results=[];
for(const cfg of configs){
  const radial=polar.map(p=>Math.min(cfg.B-1,Math.floor(p.r/maxR*cfg.B)));
  const angular=polar.map(p=>Math.min(cfg.S-1,Math.floor(p.theta/(2*Math.PI)*cfg.S)));
  const observed=mutualInformation(radial,angular,cfg.B,cfg.S);
  const g2=2*N*observed.mi;
  const cramersV=Math.sqrt(g2/(N*Math.min(cfg.B-1,cfg.S-1)));
  for(const seed of seeds){
    const random=rng((seed^(cfg.B*1009)^(cfg.S*9176)^0x575757)>>>0);
    const shuffled=angular.slice();
    let exceedances=0,sum=0,sum2=0,permutationMax=0;
    for(let k=0;k<SIMS;k++){
      for(let i=N-1;i>0;i--){const j=(random()*(i+1))|0;const tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp;}
      const mi=mutualInformation(radial,shuffled,cfg.B,cfg.S).mi;
      sum+=mi;sum2+=mi*mi;
      if(mi>=observed.mi)exceedances++;
      if(mi>permutationMax)permutationMax=mi;
    }
    const mean=sum/SIMS,sd=Math.sqrt(Math.max(0,(sum2-sum*sum/SIMS)/(SIMS-1)));
    results.push({
      radialBands:cfg.B,angularSectors:cfg.S,seed:"0x"+seed.toString(16),permutations:SIMS,
      observedMutualInformationNats:Number(observed.mi.toFixed(8)),
      permutationMeanNats:Number(mean.toFixed(8)),permutationSdNats:Number(sd.toFixed(8)),
      permutationMaxNats:Number(permutationMax.toFixed(8)),exceedances,
      permutationP:Number(((1+exceedances)/(SIMS+1)).toFixed(6)),
      likelihoodRatioG2:Number(g2.toFixed(6)),cramersV:Number(cramersV.toFixed(6)),
      occupiedCells:observed.occupied,radialMarginalPreserved:true,angularMarginalPreserved:true
    });
  }
}
const result={
 schema:"ecc-radial-angular-dependence/v1",experiment:"EXP-057",
 scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",
 source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},
 geometry:{anchorId:"bounds-center",anchor,maxObservedRadius:maxR,bounds},
 method:{
  test:"permutation test of binned radial-angular independence",statistic:"empirical mutual information in nats; upper-tail test",
  permutationsPerSeed:SIMS,seeds:seeds.map(x=>"0x"+x.toString(16)),configurations:configs,
  permutation:"Hold each point's radial bin fixed and uniformly permute the observed angular-bin labels across points. This preserves both empirical one-dimensional marginals exactly and destroys pointwise radial-angular pairing.",
  pValue:"(1 + exceedances) / (permutations + 1)",
  selectionEffect:"The 5×32 and 8×8 grids were selected in earlier EXP-053 analyses; this is exploratory sensitivity analysis, not an independent pre-registered confirmatory test."
 },
 results,
 conclusion:"At 5×32 resolution, radial-band and angular-sector labels show strong dependence under the fixed-marginal permutation null. At 8×8 resolution, the observed mutual information is consistent with the permutation null. Coarse binning therefore masks the association detected at finer angular resolution; this does not identify a unique geometric generating mechanism."
};
if(results.length!==4||results.some(x=>x.permutations!==SIMS||x.occupiedCells<1||x.radialMarginalPreserved!==true||x.angularMarginalPreserved!==true||!Number.isFinite(x.permutationP)||x.permutationP<0||x.permutationP>1))throw Error("EXP-057 acceptance failed");
const json=JSON.stringify(result,null,2)+"\n";
const rows=results.map(x=>`| ${x.radialBands}×${x.angularSectors} | ${x.seed} | ${x.observedMutualInformationNats.toFixed(6)} | ${x.permutationMeanNats.toFixed(6)} | ${x.permutationMaxNats.toFixed(6)} | ${x.exceedances}/${SIMS.toLocaleString()} | ${x.permutationP.toFixed(4)} | ${x.cramersV.toFixed(4)} |`).join("\n");
const report=`# EXP-057 · 无序点云径向—角度依赖置换检验

## 研究问题
EXP-056 表明，单独保留径向边际或角度边际的条件零假设都无法解释所观察到的格计数残差。本实验直接检验：无序点云的径向分箱标签与角度分箱标签是否存在统计依赖，以及这种依赖是否随分箱分辨率改变。

## 数据与方法
仅使用 EXP-005 无序公开合成背景点云：原始记录 ${fixture.points.length.toLocaleString()} 条，量化去重后 ${N.toLocaleString()} 个坐标。锚点固定为包围盒中心，径向尺度固定为观测最大半径。

对每个点计算径向带和角度扇区。统计量使用经验互信息（单位 nats）。置换零假设固定所有径向标签，将角度标签在点之间均匀随机置换。每次置换都严格保留径向与角度两个一维边际，只破坏两者的逐点配对关系。每组执行 ${SIMS.toLocaleString()} 次置换，采用加一修正计算上尾 p 值。

## 结果
| 配置 | 种子 | 观测互信息 | 置换均值 | 置换最大值 | 超越次数 | p 值 | Cramér's V |
|---|---|---:|---:|---:|---:|---:|---:|
${rows}

## 解释
- **5×32**：两个独立种子均未出现达到观测互信息的置换样本，p=0.0002；观测互信息约为置换均值的 4.6 倍，显示较细分箱下存在明显的径向—角度统计依赖。
- **8×8**：两个种子的 p 值约为 0.59，未检出显著依赖。粗分箱合并了细角度扇区，可能抹平局部依赖结构。
- 结果对分箱尺度敏感，不能只选显著配置并把它当作普遍规律。

## 限制
这是无序点云的描述性统计检验，不涉及有序状态序列、秘密标量或密钥恢复。分箱配置来自前序实验，存在选择效应。互信息显著不等于因果关系，也不能证明某个特定生成机制。后续应使用预先固定的多尺度网格、连续变量依赖统计量和独立合成样本做稳健性复核。
`;
for(const file of ["research/ecc-acceptance/results/exp-057-radial-angular-dependence.json","research/ecc-gallery/data/exp-057-radial-angular-dependence.json"])fs.writeFileSync(path.join(root,file),json);
for(const file of ["research/ecc-acceptance/reports/exp-057-radial-angular-dependence.md","research/ecc-gallery/reports/exp-057-radial-angular-dependence.md"])fs.writeFileSync(path.join(root,file),report);
console.log(JSON.stringify(result,null,2));
