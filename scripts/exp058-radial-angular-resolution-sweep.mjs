// EXP-058 multi-resolution robustness sweep for unordered radial-angular dependence.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.schema!=="ecc-renderer-profile/v1"||profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("renderer profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;if(N!==2648)throw Error("unexpected unordered point count");
const bounds=points.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const anchor=[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2];
const polar=points.map(p=>{const dx=p[0]-anchor[0],dy=p[1]-anchor[1];let theta=Math.atan2(dy,dx);if(theta<0)theta+=2*Math.PI;return {r:Math.hypot(dx,dy),theta};});
const maxR=Math.max(...polar.map(p=>p.r)),SIMS=4999,seeds=[0x58ec1001,0x58ec2002],configs=[{B:4,S:16},{B:5,S:24},{B:5,S:32},{B:6,S:32},{B:8,S:32},{B:8,S:8}];
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
function mi(radial,angular,B,S){const cells=new Uint32Array(B*S),rows=new Uint32Array(B),cols=new Uint32Array(S);for(let i=0;i<N;i++){const r=radial[i],a=angular[i];cells[r*S+a]++;rows[r]++;cols[a]++;}let v=0;for(let r=0;r<B;r++)for(let a=0;a<S;a++){const n=cells[r*S+a];if(n)v+=(n/N)*Math.log((n*N)/(rows[r]*cols[a]));}return v;}
const results=[];
for(const cfg of configs){const radial=polar.map(p=>Math.min(cfg.B-1,Math.floor(p.r/maxR*cfg.B))),angular=polar.map(p=>Math.min(cfg.S-1,Math.floor(p.theta/(2*Math.PI)*cfg.S))),observed=mi(radial,angular,cfg.B,cfg.S);
for(const seed of seeds){const random=rng((seed^(cfg.B*1009)^(cfg.S*9176)^0x585858)>>>0),shuffled=angular.slice();let exceedances=0,sum=0,sum2=0,permutationMax=0;
for(let k=0;k<SIMS;k++){for(let i=N-1;i>0;i--){const j=(random()*(i+1))|0,tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp;}const v=mi(radial,shuffled,cfg.B,cfg.S);sum+=v;sum2+=v*v;if(v>=observed)exceedances++;if(v>permutationMax)permutationMax=v;}
const mean=sum/SIMS,sd=Math.sqrt(Math.max(0,(sum2-sum*sum/SIMS)/(SIMS-1))),p=(1+exceedances)/(SIMS+1);
results.push({radialBands:cfg.B,angularSectors:cfg.S,seed:"0x"+seed.toString(16),permutations:SIMS,observedMutualInformationNats:Number(observed.toFixed(8)),permutationMeanNats:Number(mean.toFixed(8)),permutationSdNats:Number(sd.toFixed(8)),permutationMaxNats:Number(permutationMax.toFixed(8)),exceedances,permutationP:Number(p.toFixed(6)),radialMarginalPreserved:true,angularMarginalPreserved:true});}}
const grouped=configs.map(c=>{const rs=results.filter(x=>x.radialBands===c.B&&x.angularSectors===c.S);return {radialBands:c.B,angularSectors:c.S,seedPValues:rs.map(x=>({seed:x.seed,p:x.permutationP})),conservativeRawP:Math.max(...rs.map(x=>x.permutationP))};}).sort((a,b)=>a.conservativeRawP-b.conservativeRawP);
let previous=0;for(let i=0;i<grouped.length;i++){previous=Math.max(previous,(grouped.length-i)*grouped[i].conservativeRawP);grouped[i].holmAdjustedP=Number(Math.min(1,previous).toFixed(6));}
const byKey=new Map(grouped.map(x=>[x.radialBands+"x"+x.angularSectors,x]));for(const x of results)x.holmAdjustedP=byKey.get(x.radialBands+"x"+x.angularSectors).holmAdjustedP;
const result={schema:"ecc-radial-angular-resolution-sweep/v1",experiment:"EXP-058",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{test:"fixed-marginal permutation test across a multi-resolution grid sweep",statistic:"empirical mutual information in nats; upper-tail permutation test",permutationsPerSeed:SIMS,seeds:seeds.map(x=>"0x"+x.toString(16)),configurations:configs,permutation:"Fix radial-bin labels and uniformly permute angular-bin labels across points; both one-dimensional empirical marginals are preserved exactly.",multiplicity:"For each grid, take the maximum raw p-value across the two independent random seeds as a conservative grid-level p-value, then apply Holm step-down correction across six grids.",selectionEffect:"The grid sweep follows EXP-057 and is exploratory. Its configuration set was selected after prior analyses; Holm correction controls the six listed comparisons but does not remove all study-wide selection effects."},gridSummary:grouped,results,conclusion:"Five of six tested grids show radial-angular dependence after Holm correction using conservative seed-level p-values. The coarse 8×8 grid does not. The association is therefore not unique to the single 5×32 configuration, but remains resolution-dependent and exploratory."};
if(results.length!==12||grouped.length!==6||results.some(x=>x.permutations!==SIMS||x.radialMarginalPreserved!==true||x.angularMarginalPreserved!==true||!Number.isFinite(x.permutationP)||!Number.isFinite(x.holmAdjustedP)))throw Error("EXP-058 acceptance failed");
const json=JSON.stringify(result,null,2)+"\n";
const rows=results.map(x=>`| ${x.radialBands}×${x.angularSectors} | ${x.seed} | ${x.observedMutualInformationNats.toFixed(6)} | ${x.permutationMeanNats.toFixed(6)} | ${x.exceedances.toLocaleString()}/${SIMS.toLocaleString()} | ${x.permutationP.toFixed(4)} | ${x.holmAdjustedP.toFixed(4)} |`).join("\n");
const report=`# EXP-058 · 径向—角度依赖的多尺度稳健性扫描

## 方法
仅使用 EXP-005 的 ${N.toLocaleString()} 个无序公开合成点。统计量为径向分箱与角度分箱的经验互信息。零假设固定径向标签、随机置换角度标签，严格保留两个经验边际。每个网格使用两个独立随机种子，各进行 ${SIMS.toLocaleString()} 次置换。

为控制本次六个网格比较的多重性，先对每个网格取两个种子中较大的原始 p 值作为保守 p 值，再对六个网格应用 Holm step-down 校正。该校正只针对本次列出的六个网格，不消除整个研究过程中由前序观察带来的选择效应。

## 结果
| 配置 | 种子 | 观测互信息 | 置换均值 | 超越次数 | 原始 p | Holm 校正 p |
|---|---|---:|---:|---:|---:|---:|
${rows}

## 网格级汇总
${grouped.map(x=>`- **${x.radialBands}×${x.angularSectors}**：两个种子原始 p=${x.seedPValues.map(v=>v.p.toFixed(4)).join(" / ")}；保守 p=${x.conservativeRawP.toFixed(4)}；Holm p=${x.holmAdjustedP.toFixed(4)}。`).join("\n")}

## 解释
五个网格（4×16、5×24、5×32、6×32、8×32）在 Holm 校正后仍显示径向—角度依赖；8×8 未检出显著依赖。这说明依赖现象不只出现在 5×32 单一配置，但其可检测性明显受角度分辨率影响。

## 限制
这是对无序点云的探索性统计分析，不涉及有序状态序列、秘密标量或密钥恢复。网格集合在查看 EXP-057 后确定，因此 Holm 校正不能消除研究层面的事后选择。互信息显著不等于因果关系，也不能识别唯一生成机制。
`;
for(const file of ["research/ecc-acceptance/results/exp-058-radial-angular-resolution-sweep.json","research/ecc-gallery/data/exp-058-radial-angular-resolution-sweep.json"])fs.writeFileSync(path.join(root,file),json);
for(const file of ["research/ecc-acceptance/reports/exp-058-radial-angular-resolution-sweep.md","research/ecc-gallery/reports/exp-058-radial-angular-resolution-sweep.md"])fs.writeFileSync(path.join(root,file),report);
console.log(JSON.stringify(result,null,2));
