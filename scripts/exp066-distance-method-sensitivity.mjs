// EXP-066: robust-distance definition sensitivity on an unordered public point cloud.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("profile mismatch");
const div=BigInt(profile.quantization.divisorHex),uniq=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/div,y=BigInt(p.y)/div;uniq.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const base=[...uniq.values()];if(base.length!==2648)throw Error("unique point count mismatch");
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
function covariance(data){const mx=data.reduce((s,p)=>s+p[0],0)/data.length,my=data.reduce((s,p)=>s+p[1],0)/data.length;let xx=0,xy=0,yy=0;for(const [x,y] of data){const a=x-mx,b=y-my;xx+=a*a;xy+=a*b;yy+=b*b;}return {mx,my,xx:xx/data.length,xy:xy/data.length,yy:yy/data.length,n:data.length};}
function inv2(f){const det=f.xx*f.yy-f.xy*f.xy;if(!(det>1e-20))throw Error("singular covariance");return {a:f.yy/det,b:-f.xy/det,c:f.xx/det};}
function maha(p,f){const q=inv2(f),x=p[0]-f.mx,y=p[1]-f.my;return Math.sqrt(Math.max(0,q.a*x*x+2*q.b*x*y+q.c*y*y));}
function initial(data){const mx=median(data.map(p=>p[0])),my=median(data.map(p=>p[1])),sx=1.4826*median(data.map(p=>Math.abs(p[0]-mx)))||1,sy=1.4826*median(data.map(p=>Math.abs(p[1]-my)))||1;return {mx,my,sx,sy};}
function select(data,scores,frac){return scores.map((d,i)=>({d,i})).sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,Math.floor(data.length*frac)).map(x=>data[x.i]);}
function fitByMethod(data,method,retainedFraction=.95){const init=initial(data);
 if(method==="coordinate-mad"){const scores=data.map(p=>Math.hypot((p[0]-init.mx)/init.sx,(p[1]-init.my)/init.sy));return covariance(select(data,scores,retainedFraction));}
 const seedScores=data.map(p=>Math.hypot((p[0]-init.mx)/init.sx,(p[1]-init.my)/init.sy));let fit=covariance(select(data,seedScores,.90));
 if(method==="robust-mahalanobis-one-step"){const scores=data.map(p=>maha(p,fit));return covariance(select(data,scores,retainedFraction));}
 if(method==="iterative-mahalanobis"){for(let i=0;i<6;i++){const scores=data.map(p=>maha(p,fit));fit=covariance(select(data,scores,retainedFraction));}return fit;}
 throw Error("unknown estimator "+method);
}
function whiten(data,fit){const tr=fit.xx+fit.yy,disc=Math.sqrt((fit.xx-fit.yy)**2+4*fit.xy*fit.xy),l1=(tr+disc)/2,l2=(tr-disc)/2;if(!(l2>1e-16))throw Error("singular covariance");const a=.5*Math.atan2(2*fit.xy,fit.xx-fit.yy),c=Math.cos(a),s=Math.sin(a),i1=1/Math.sqrt(l1),i2=1/Math.sqrt(l2);return data.map(([x,y])=>{const u=c*(x-fit.mx)+s*(y-fit.my),v=-s*(x-fit.mx)+c*(y-fit.my);return [c*u*i1-s*v*i2,s*u*i1+c*v*i2];});}
function spectrum(data){const polar=data.map(([x,y])=>({r:Math.hypot(x,y),t:Math.atan2(y,x)})),s=polar.map((p,i)=>({r:p.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(data.length);for(let i=0;i<s.length;){let j=i+1;while(j<s.length&&s[j].r===s[i].r)j++;const v=((i+j-1)/2+.5)/s.length-.5;for(let k=i;k<j;k++)rank[s[k].i]=v;i=j;}const h=[];for(let k=1;k<=8;k++){let c=0,z=0;for(let i=0;i<polar.length;i++){c+=rank[i]*Math.cos(k*polar[i].t);z+=rank[i]*Math.sin(k*polar[i].t);}h.push(4*(c*c+z*z)/polar.length);}return h;}
const methods=["coordinate-mad","robust-mahalanobis-one-step","iterative-mahalanobis"],rates=[0,.0025,.01,.02,.05],retainedFraction=.95;
function contaminated(rate){if(rate===0)return base;const count=Math.ceil(base.length*rate/(1-rate)),radii=base.map(p=>Math.hypot(p[0]-.5,p[1]-.5)).sort((a,b)=>a-b),radius=6*median(radii),out=[];for(let i=0;i<count;i++){const a=(i+.5)*Math.PI*(3-Math.sqrt(5));out.push([.5+radius*Math.cos(a),.5+radius*Math.sin(a)]);}return [...base,...out];}
const baselines={};for(const method of methods){const fit=fitByMethod(base,method),sp=spectrum(whiten(base,fit));baselines[method]={spectrum:sp,fitCount:fit.n,covariance:{xx:fit.xx,xy:fit.xy,yy:fit.yy}};}
const results=[];for(const rate of rates){const data=contaminated(rate);for(const method of methods){const fit=fitByMethod(data,method),sp=spectrum(whiten(data,fit)),clean=baselines[method].spectrum;results.push({contaminationRate:rate,method,retainedFraction,addedPoints:data.length-base.length,totalPoints:data.length,fitCount:fit.n,robust:{dominantHarmonic:sp.indexOf(Math.max(...sp))+1,maxStatistic:Math.max(...sp),maxAbsSpectrumDeltaVsOwnCleanBaseline:Math.max(...sp.map((v,i)=>Math.abs(v-clean[i]))),covariance:{xx:fit.xx,xy:fit.xy,yy:fit.yy}}});}}
const result={schema:"ecc-whitening-distance-method-sensitivity/v1",experiment:"EXP-066",scope:"unordered public synthetic background point cloud plus explicitly synthetic contamination; no ordered trajectory or secret parameter analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:base.length,coordinateOrderUsed:false},method:{contamination:"deterministic quasi-uniform synthetic outliers at six times the median radius from unit-square center",rates,retainedFraction,estimators:{coordinateMad:"Euclidean distance in coordinate-wise median/MAD standardized space",robustMahalanobisOneStep:"initialize covariance from closest 90% under coordinate-MAD distance; compute Mahalanobis distances once; refit covariance on closest 95%",iterativeMahalanobis:"same 90% initialization, then six deterministic Mahalanobis-distance/refit iterations at 95% retention"},baseline:"each estimator compared only with its own clean-cloud baseline",statistic:"radial midranks paired with angular Fourier cross-moment, harmonics k=1..8",pValues:false},cleanBaselines:baselines,results,conclusion:"Descriptive estimator sensitivity on one unordered point cloud. Distance definitions are compared at a common 95% retained fraction and against estimator-matched clean baselines; no estimator is asserted universally optimal."};
const table=results.map(x=>`| ${(100*x.contaminationRate).toFixed(2)}% | ${x.method} | ${x.addedPoints} | ${x.fitCount} | ${x.robust.maxAbsSpectrumDeltaVsOwnCleanBaseline.toFixed(6)} | k=${x.robust.dominantHarmonic} |`).join("\n");
const report=`# EXP-066 · 稳健协方差距离定义敏感性

## 目的与方法
- 输入：EXP-005 无序公开点云，${fixture.points.length} 条原始记录，${base.length} 个去重坐标。
- 固定保留比例 95%，污染率 0%、0.25%、1%、2%、5%。
- 比较三种距离定义：坐标 MAD 标准化欧氏距离；用坐标 MAD 初筛 90% 后计算一次 Mahalanobis 距离；相同初始化后迭代 Mahalanobis 距离与协方差拟合六轮。
- 每种估计器只与自身干净数据基线比较；不计算 p 值。

## 结果
| 污染率 | 距离方法 | 新增点 | 协方差拟合点数 | 相对匹配干净基线最大谱差 | 主导谐波 |
|---:|---|---:|---:|---:|---:|
${table}

## 解释边界
本实验只比较同一无序点云上的三种稳健距离规则。迭代过程是固定六轮的确定性算法，不等同于全局最优稳健协方差估计。合成污染不代表真实测量误差；不能据此宣称某方法普遍最优，也不构成生成机制或秘密信息证据。
`;
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-066-distance-method-sensitivity.json"),JSON.stringify({...result,status:"complete"},null,2)+"\n");
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-066-distance-method-sensitivity.json"),JSON.stringify({...result,status:"complete"},null,2)+"\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-066-distance-method-sensitivity.md"),report+"\n");
fs.writeFileSync(path.join(root,"research/ecc-gallery/reports/exp-066-distance-method-sensitivity.md"),report+"\n");
console.log(JSON.stringify({rawRecords:fixture.points.length,uniqueCoordinates:base.length,methods,rates,rows:results.length,status:"complete"},null,2));
