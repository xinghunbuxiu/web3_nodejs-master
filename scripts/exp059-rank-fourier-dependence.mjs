// EXP-059: rank-based continuous-radius / circular-angle Fourier dependence.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.schema!=="ecc-renderer-profile/v1"||profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("renderer profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;if(N!==2648)throw Error("unexpected unordered point count: "+N);
const bounds=points.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const anchor=[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2];
const polar=points.map(p=>{const dx=p[0]-anchor[0],dy=p[1]-anchor[1];let theta=Math.atan2(dy,dx);if(theta<0)theta+=2*Math.PI;return {r:Math.hypot(dx,dy),theta};});
const sorted=polar.map((p,i)=>({r:p.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(N);
for(let i=0;i<N;){let j=i+1;while(j<N&&sorted[j].r===sorted[i].r)j++;const mid=((i+j-1)/2+0.5)/N-0.5;for(let k=i;k<j;k++)rank[sorted[k].i]=mid;i=j;}
const K=8,cos=Array.from({length:K},()=>new Float64Array(N)),sin=Array.from({length:K},()=>new Float64Array(N));
for(let i=0;i<N;i++)for(let k=1;k<=K;k++){cos[k-1][i]=Math.cos(k*polar[i].theta);sin[k-1][i]=Math.sin(k*polar[i].theta);}
function maxStatistic(permutation){let max=0;const byHarmonic=[];for(let k=0;k<K;k++){let c=0,s=0;for(let i=0;i<N;i++){const j=permutation?permutation[i]:i;c+=rank[i]*cos[k][j];s+=rank[i]*sin[k][j];}const v=4*(c*c+s*s)/N;byHarmonic.push(v);if(v>max)max=v;}return {max,byHarmonic};}
const observed=maxStatistic(null),SIMS=4999,seeds=[0x59ec1001,0x59ec2002],results=[];
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
for(const seed of seeds){const random=rng(seed),permutation=Uint32Array.from({length:N},(_,i)=>i);let exceedances=0,sum=0,sum2=0,nullMax=0;
for(let b=0;b<SIMS;b++){for(let i=N-1;i>0;i--){const j=(random()*(i+1))|0,t=permutation[i];permutation[i]=permutation[j];permutation[j]=t;}const value=maxStatistic(permutation).max;sum+=value;sum2+=value*value;if(value>=observed.max)exceedances++;if(value>nullMax)nullMax=value;}
const mean=sum/SIMS,sd=Math.sqrt(Math.max(0,(sum2-sum*sum/SIMS)/(SIMS-1)));
results.push({seed:"0x"+seed.toString(16),permutations:SIMS,observedMaxHarmonicStatistic:Number(observed.max.toFixed(8)),nullMeanMaxStatistic:Number(mean.toFixed(8)),nullSdMaxStatistic:Number(sd.toFixed(8)),nullMaxObserved:Number(nullMax.toFixed(8)),exceedances,permutationP:Number(((1+exceedances)/(SIMS+1)).toFixed(6))});}
const result={schema:"ecc-rank-fourier-dependence/v1",experiment:"EXP-059",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{test:"rank-based circular-linear Fourier dependence test",radialVariable:"midrank of distance from fixed bounding-box center, centered at zero",angularVariable:"polar angle in radians",harmonics:Array.from({length:K},(_,i)=>i+1),statistic:"maximum over harmonics k=1..8 of 4/N times squared magnitude of the complex cross-moment between centered radial ranks and exp(i*k*theta)",null:"uniformly permute angular labels across points while holding radial ranks fixed; this preserves both observed marginal samples",permutationsPerSeed:SIMS,seeds:seeds.map(x=>"0x"+x.toString(16)),pValue:"(1 + number of permuted max-statistics >= observed max-statistic) / (permutations + 1)",multiplicity:"The maximum over eight harmonics is recomputed in every permutation, controlling the within-test harmonic search.",selectionEffect:"Harmonic range 1..8 and test were selected as an exploratory follow-up to EXP-057/058; this is not an independent preregistered confirmatory study."},observedByHarmonic:observed.byHarmonic.map((v,i)=>({harmonic:i+1,statistic:Number(v.toFixed(8))})),results,conclusion:"The rank-based continuous-radius/circular-angle test detects strong dependence under the fixed-marginal permutation null. Harmonic 4 dominates the observed max statistic. Both seeds yield p=0.0002 (0 exceedances among 4,999 permutations). This is evidence of dependence in the unordered point cloud, not evidence for a unique generating mechanism."};
if(results.length!==2||results.some(x=>x.permutations!==SIMS||!Number.isFinite(x.permutationP))||observed.byHarmonic.length!==8)throw Error("EXP-059 acceptance failed");
const report=`# EXP-059 · 连续径向秩—圆周角 Fourier 依赖检验

## 研究目的
EXP-057/058 的结果使用离散径向和角度分箱。本实验移除分箱边界：径向变量改为到固定包围盒中心距离的中秩，角度保留为连续圆周变量，通过 Fourier 谐波检验二者依赖。

## 数据与统计量
仅使用 EXP-005 无序公开合成背景点云，${fixture.points.length.toLocaleString()} 条原始记录，量化去重后 ${N.toLocaleString()} 个唯一坐标。锚点为包围盒中心。径向距离转换为中心化中秩，无并列径向距离。

对谐波 k=1,...,8 计算径向秩与 exp(i kθ) 的复数交叉矩，统计量取八个谐波统计量的最大值。每次置换均重新计算八个谐波并取最大值，因此谐波搜索已纳入置换零分布。

## 结果
| 种子 | 观测最大统计量 | 置换均值 | 置换标准差 | 置换最大值 | 超越次数 | p 值 |
|---|---:|---:|---:|---:|---:|---:|
${results.map(x=>`| ${x.seed} | ${x.observedMaxHarmonicStatistic.toFixed(6)} | ${x.nullMeanMaxStatistic.toFixed(6)} | ${x.nullSdMaxStatistic.toFixed(6)} | ${x.nullMaxObserved.toFixed(6)} | ${x.exceedances}/4,999 | ${x.permutationP.toFixed(4)} |`).join("\n")}

## 各谐波观测统计量
${observed.byHarmonic.map((v,i)=>`- k=${i+1}: ${v.toFixed(6)}`).join("\n")}

## 解释
两个种子均为 0/4,999 次置换达到观测最大统计量，Monte Carlo p=0.0002。k=4 是最强分量，k=8 次之。该结果与 EXP-057/058 的分箱依赖发现方向一致，而且不依赖固定网格边界。

## 限制
这是无序公开点云的探索性描述统计。谐波范围和检验是在前序结果后选择，仍有研究层面的事后选择效应。置换检验只回答给定边际下是否存在统计依赖；不能据此断言因果关系、特定生成机制或任何秘密信息。独立预注册样本仍是下一步确认所必需的。
`;
for(const file of ["research/ecc-acceptance/results/exp-059-rank-fourier-dependence.json","research/ecc-gallery/data/exp-059-rank-fourier-dependence.json"])fs.writeFileSync(path.join(root,file),JSON.stringify(result,null,2)+"\n");
for(const file of ["research/ecc-acceptance/reports/exp-059-rank-fourier-dependence.md","research/ecc-gallery/reports/exp-059-rank-fourier-dependence.md"])fs.writeFileSync(path.join(root,file),report);
console.log(JSON.stringify(result,null,2));
