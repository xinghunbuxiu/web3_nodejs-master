// EXP-061: similarity-invariance audit on an unordered public synthetic point cloud.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;if(N!==2648)throw Error("point count mismatch");
const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),ax=(Math.min(...xs)+Math.max(...xs))/2,ay=(Math.min(...ys)+Math.max(...ys))/2;
function statistic(P,aX,aY){const polar=P.map(([x,y])=>({r:Math.hypot(x-aX,y-aY),theta:Math.atan2(y-aY,x-aX)})),sorted=polar.map((p,i)=>({r:p.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(N);
 for(let i=0;i<N;){let j=i+1;while(j<N&&sorted[j].r===sorted[i].r)j++;const mid=((i+j-1)/2+.5)/N-.5;for(let k=i;k<j;k++)rank[sorted[k].i]=mid;i=j;}
 const harmonics=[];for(let k=1;k<=8;k++){let c=0,s=0;for(let i=0;i<N;i++){c+=rank[i]*Math.cos(k*polar[i].theta);s+=rank[i]*Math.sin(k*polar[i].theta);}harmonics.push(4*(c*c+s*s)/N);}
 const maximum=Math.max(...harmonics);return {dominantHarmonic:harmonics.indexOf(maximum)+1,maxStatistic:maximum,harmonics};
}
const base=statistic(points,ax,ay),rows=[];
function run(name,fn,anchorFn,expectedInvariant){const transformed=points.map(([x,y])=>fn(x,y)),anchor=anchorFn(ax,ay),z=statistic(transformed,anchor[0],anchor[1]),diff=Math.max(...z.harmonics.map((v,i)=>Math.abs(v-base.harmonics[i])));rows.push({transform:name,expectedInvariant,dominantHarmonic:z.dominantHarmonic,maxStatistic:Number(z.maxStatistic.toFixed(9)),relativeMaxDifference:Number(((z.maxStatistic-base.maxStatistic)/base.maxStatistic).toExponential(6)),maxHarmonicAbsoluteDifference:Number(diff.toExponential(6)),pass:expectedInvariant?diff<1e-9:true});}
run("translation_x_plus_17.25_y_minus_9.5",(x,y)=>[x+17.25,y-9.5],(x,y)=>[x+17.25,y-9.5],true);
run("rotation_37_degrees_about_anchor",(x,y)=>{const t=37*Math.PI/180,dx=x-ax,dy=y-ay;return [ax+dx*Math.cos(t)-dy*Math.sin(t),ay+dx*Math.sin(t)+dy*Math.cos(t)];},(x,y)=>[x,y],true);
run("uniform_scale_0.25",(x,y)=>[ax+.25*(x-ax),ay+.25*(y-ay)],(x,y)=>[x,y],true);
run("uniform_scale_4",(x,y)=>[ax+4*(x-ax),ay+4*(y-ay)],(x,y)=>[x,y],true);
run("reflect_x",(x,y)=>[2*ax-x,y],(x,y)=>[x,y],true);
run("reflect_y",(x,y)=>[x,2*ay-y],(x,y)=>[x,y],true);
run("anisotropic_scale_x2",(x,y)=>[ax+2*(x-ax),y],(x,y)=>[x,y],false);
run("anisotropic_scale_y2",(x,y)=>[x,ay+2*(y-ay)],(x,y)=>[x,y],false);
if(rows.slice(0,6).some(x=>!x.pass)||rows[6].dominantHarmonic!==2||rows[7].dominantHarmonic!==2)throw Error("EXP-061 acceptance failed");
const result={schema:"ecc-similarity-invariance/v1",experiment:"EXP-061",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{anchor:"fixed bounding-box center, transformed together with coordinates",statistic:"radial midranks paired with continuous polar angle; maximum cross-moment over harmonics k=1..8",invarianceCriterion:"all eight harmonic statistics agree within absolute tolerance 1e-9",note:"rotation is applied about the anchor; the anchor is not recomputed from the transformed axis-aligned bounding box"},baseline:{anchor:[ax,ay],dominantHarmonic:base.dominantHarmonic,maxStatistic:Number(base.maxStatistic.toFixed(9)),harmonics:base.harmonics.map(x=>Number(x.toFixed(9)))},transforms:rows,summary:{similarityAndReflectionTests:6,passed:rows.slice(0,6).filter(x=>x.pass).length,anisotropicTests:2,anisotropicDominantK2:rows.slice(6).filter(x=>x.dominantHarmonic===2).length},conclusion:"The statistic is numerically invariant under the tested translations, rotations about the transported anchor, uniform scales, and axis reflections. It is not invariant under anisotropic scaling, which changes the dominant harmonic from k=4 to k=2. This separates similarity/reflection invariance from dependence on the coordinate metric."};
const report="";
const md=`# EXP-061 · 相似变换不变量审计

## 目的与边界
审计 EXP-059 的无序点云描述统计在平移、旋转、统一缩放、镜像及各向异性缩放下的行为。只使用 EXP-005 无序公开合成背景点云，不使用任何有序轨迹或秘密参数。

## 方法
- 原始记录：${fixture.points.length.toLocaleString()}；量化去重后：${N.toLocaleString()} 个唯一坐标。
- 锚点：包围盒中心；进行变换时同步变换锚点，不在变换后重新拟合轴对齐包围盒中心。
- 统计量：径向中秩与连续角度的 Fourier 交叉矩，谐波 k=1…8 取最大值。
- 不变量验收：八个谐波统计量的最大绝对差小于 1e-9。

## 结果
基线主导谐波 k=${base.dominantHarmonic}，最大统计量 ${base.maxStatistic.toFixed(9)}。

| 变换 | 主导谐波 | 最大统计量 | 最大谐波绝对差 | 结果 |
|---|---:|---:|---:|---|
${rows.map(x=>`| ${x.transform} | k=${x.dominantHarmonic} | ${x.maxStatistic.toFixed(9)} | ${x.maxHarmonicAbsoluteDifference} | ${x.expectedInvariant?(x.pass?"通过":"失败"):"非不变量对照"} |`).join("\n")}

六种相似变换/镜像测试全部通过数值不变量验收。两种各向异性缩放均使主导谐波转为 k=2。

## 解释
- 平移、绕同步锚点旋转、统一缩放及镜像：本统计量在本次有限测试中保持不变。
- 各向异性缩放：改变角度与径向秩的联合结构，统计量不保持不变。
- 因此，这个统计量更接近相似变换与镜像下的不变量，而不是一般仿射变换不变量。

## 限制
这是针对一个公开合成点云的数值审计，不是生成机制证明，也不是对未知数据的普遍定理证明。EXP-060 已显示各向异性变形敏感；本实验明确同步运输锚点，避免把锚点重估造成的差异误判为旋转本身的影响。
`;
for(const file of ["research/ecc-acceptance/results/exp-061-similarity-invariance.json","research/ecc-gallery/data/exp-061-similarity-invariance.json"])fs.writeFileSync(path.join(root,file),JSON.stringify(result,null,2)+"\n");
for(const file of ["research/ecc-acceptance/reports/exp-061-similarity-invariance.md","research/ecc-gallery/reports/exp-061-similarity-invariance.md"])fs.writeFileSync(path.join(root,file),md);
console.log(JSON.stringify(result,null,2));
