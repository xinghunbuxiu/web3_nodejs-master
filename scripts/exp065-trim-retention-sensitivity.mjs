// EXP-065: retained-fraction sensitivity of robust covariance whitening on an unordered public point cloud.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("profile mismatch");
const div=BigInt(profile.quantization.divisorHex),uniq=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/div,y=BigInt(p.y)/div;uniq.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const base=[...uniq.values()];if(base.length!==2648)throw Error("unique point count mismatch");
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
function covariance(data){const mx=data.reduce((s,p)=>s+p[0],0)/data.length,my=data.reduce((s,p)=>s+p[1],0)/data.length;let xx=0,xy=0,yy=0;for(const [x,y] of data){const a=x-mx,b=y-my;xx+=a*a;xy+=a*b;yy+=b*b;}return {mx,my,xx:xx/data.length,xy:xy/data.length,yy:yy/data.length};}
function whiten(data,fit){const tr=fit.xx+fit.yy,disc=Math.sqrt((fit.xx-fit.yy)**2+4*fit.xy*fit.xy),l1=(tr+disc)/2,l2=(tr-disc)/2;if(!(l2>1e-16))throw Error("singular covariance");const a=.5*Math.atan2(2*fit.xy,fit.xx-fit.yy),c=Math.cos(a),s=Math.sin(a),i1=1/Math.sqrt(l1),i2=1/Math.sqrt(l2);return data.map(([x,y])=>{const u=c*(x-fit.mx)+s*(y-fit.my),v=-s*(x-fit.mx)+c*(y-fit.my);return [c*u*i1-s*v*i2,s*u*i1+c*v*i2];});}
function robustFit(data,retainedFraction){const mx=median(data.map(p=>p[0])),my=median(data.map(p=>p[1])),sx=1.4826*median(data.map(p=>Math.abs(p[0]-mx)))||1,sy=1.4826*median(data.map(p=>Math.abs(p[1]-my)))||1;const scores=data.map((p,i)=>({i,d:Math.hypot((p[0]-mx)/sx,(p[1]-my)/sy)})).sort((a,b)=>a.d-b.d||a.i-b.i);const keep=scores.slice(0,Math.floor(data.length*retainedFraction)).map(v=>data[v.i]);return {...covariance(keep),retainedCount:keep.length};}
function spectrum(data){const polar=data.map(([x,y])=>({r:Math.hypot(x,y),t:Math.atan2(y,x)})),s=polar.map((p,i)=>({r:p.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(data.length);for(let i=0;i<s.length;){let j=i+1;while(j<s.length&&s[j].r===s[i].r)j++;const v=((i+j-1)/2+.5)/s.length-.5;for(let k=i;k<j;k++)rank[s[k].i]=v;i=j;}const h=[];for(let k=1;k<=8;k++){let c=0,z=0;for(let i=0;i<polar.length;i++){c+=rank[i]*Math.cos(k*polar[i].t);z+=rank[i]*Math.sin(k*polar[i].t);}h.push(4*(c*c+z*z)/polar.length);}return h;}
const retentionFractions=[.90,.95,.975,.99],rates=[0,.0025,.01,.02,.05];
function contaminated(rate){if(rate===0)return base;const count=Math.ceil(base.length*rate/(1-rate)),radii=base.map(p=>Math.hypot(p[0]-.5,p[1]-.5)).sort((a,b)=>a-b),radius=6*median(radii),out=[];for(let i=0;i<count;i++){const a=(i+.5)*Math.PI*(3-Math.sqrt(5));out.push([.5+radius*Math.cos(a),.5+radius*Math.sin(a)]);}return [...base,...out];}
const cleanByRetention=Object.fromEntries(retentionFractions.map(f=>{const fit=robustFit(base,f),sp=spectrum(whiten(base,fit));return [String(f),{spectrum:sp,retainedCount:fit.retainedCount,fit:{xx:fit.xx,xy:fit.xy,yy:fit.yy}}];}));
const classicalClean=spectrum(whiten(base,covariance(base)));
const results=[];
for(const rate of rates){const data=contaminated(rate),classicalSpec=spectrum(whiten(data,covariance(data)));for(const f of retentionFractions){const fit=robustFit(data,f),sp=spectrum(whiten(data,fit)),clean=cleanByRetention[String(f)].spectrum;results.push({contaminationRate:rate,retainedFraction:f,addedPoints:data.length-base.length,totalPoints:data.length,retainedForFit:fit.retainedCount,robust:{dominantHarmonic:sp.indexOf(Math.max(...sp))+1,maxStatistic:Math.max(...sp),maxAbsSpectrumDeltaVsOwnCleanBaseline:Math.max(...sp.map((v,i)=>Math.abs(v-clean[i]))),covariance:{xx:fit.xx,xy:fit.xy,yy:fit.yy}},classical:rate===0?null:{dominantHarmonic:classicalSpec.indexOf(Math.max(...classicalSpec))+1,maxStatistic:Math.max(...classicalSpec),maxAbsSpectrumDeltaVsOwnCleanBaseline:Math.max(...classicalSpec.map((v,i)=>Math.abs(v-classicalClean[i])))}});}}
const result={schema:"ecc-whitening-trim-retention-sensitivity/v1",experiment:"EXP-065",scope:"unordered public synthetic background point cloud plus explicitly synthetic contamination; no ordered trajectory or secret parameter analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:base.length,coordinateOrderUsed:false},method:{contamination:"deterministic quasi-uniform synthetic outliers at six times the median radius from unit-square center",rates,retainedFractions:retentionFractions,robustEstimator:"coordinate median/MAD initialization; sort robust standardized distances with deterministic index tie-break; fit covariance on floor(n*retainedFraction) closest points",baseline:"each retention fraction compared only with its own clean-cloud robust baseline",statistic:"radial midranks paired with angular Fourier cross-moment, harmonics k=1..8",pValues:false},cleanBaselines:cleanByRetention,results,conclusion:"Descriptive sensitivity analysis. Retention fractions are tuning parameters; compare each estimator only with its matched clean baseline. This does not establish a universally optimal retention fraction or infer any generator."};
const table=results.map(x=>`| ${(100*x.contaminationRate).toFixed(2)}% | ${(100*x.retainedFraction).toFixed(1)}% | ${x.addedPoints} | ${x.retainedForFit} | ${x.robust.maxAbsSpectrumDeltaVsOwnCleanBaseline.toFixed(6)} | k=${x.robust.dominantHarmonic} |`).join("\n");
const report=`# EXP-065 · 稳健白化的样本保留比例敏感性

## 目的与方法
- 输入为 EXP-005 无序公开点云：${fixture.points.length} 条原始记录、${base.length} 个去重坐标。
- 评估保留比例 90%、95%、97.5%、99%；注意这是“保留比例”，对应剔除比例分别为 10%、5%、2.5%、1%。
- 污染率为 0%、0.25%、1%、2%、5%；污染点为确定性合成离群点。
- 稳健中心/尺度由坐标中位数与 MAD 初始化，按稳健标准化距离排序，确定性保留最近的 floor(n×比例) 个点估计协方差。
- 每种保留比例只与其自身的干净点云基线比较；不把不同截尾比例的基线混在一起。不计算 p 值。

## 结果
| 污染率 | 保留比例 | 新增点 | 协方差拟合点数 | 相对匹配干净基线最大谱差 | 主导谐波 |
|---:|---:|---:|---:|---:|---:|
${table}

## 解释边界
这是单一无序点云上的描述性敏感性实验。污染是人工构造压力测试，不代表真实误差分布。不同保留比例会改变估计样本与干净基线；不能仅凭本实验宣称某一比例普遍最优，也不构成生成机制或秘密信息证据。
`;
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-065-trim-retention-sensitivity.json"),JSON.stringify({...result,status:"complete"},null,2)+"\n");
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-065-trim-retention-sensitivity.json"),JSON.stringify({...result,status:"complete"},null,2)+"\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-065-trim-retention-sensitivity.md"),report+"\n");
fs.writeFileSync(path.join(root,"research/ecc-gallery/reports/exp-065-trim-retention-sensitivity.md"),report+"\n");
console.log(JSON.stringify({rawRecords:fixture.points.length,uniqueCoordinates:base.length,retainedFractions:retentionFractions,rates,rows:results.length,status:"complete"},null,2));
