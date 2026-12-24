// EXP-063: affine stability after covariance whitening; unordered public cloud only.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;if(N!==2648)throw Error("point count mismatch");
function whiten(data){const n=data.length,mx=data.reduce((s,p)=>s+p[0],0)/n,my=data.reduce((s,p)=>s+p[1],0)/n;let xx=0,xy=0,yy=0;for(const [x,y] of data){const a=x-mx,b=y-my;xx+=a*a;xy+=a*b;yy+=b*b;}xx/=n;xy/=n;yy/=n;const tr=xx+yy,disc=Math.sqrt((xx-yy)**2+4*xy*xy),l1=(tr+disc)/2,l2=(tr-disc)/2;if(!(l2>1e-16))throw Error("singular covariance");const angle=.5*Math.atan2(2*xy,xx-yy),c=Math.cos(angle),s=Math.sin(angle),i1=1/Math.sqrt(l1),i2=1/Math.sqrt(l2);return data.map(([x,y])=>{const a=x-mx,b=y-my,u=c*a+s*b,v=-s*a+c*b;return [c*u*i1-s*v*i2,s*u*i1+c*v*i2];});}
function spectrum(data){const p=data.map(([x,y])=>({r:Math.hypot(x,y),t:Math.atan2(y,x)})),sorted=p.map((v,i)=>({r:v.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(data.length);for(let i=0;i<sorted.length;){let j=i+1;while(j<sorted.length&&sorted[j].r===sorted[i].r)j++;const mid=((i+j-1)/2+.5)/sorted.length-.5;for(let k=i;k<j;k++)rank[sorted[k].i]=mid;i=j;}const h=[];for(let k=1;k<=8;k++){let c=0,s=0;for(let i=0;i<p.length;i++){c+=rank[i]*Math.cos(k*p[i].t);s+=rank[i]*Math.sin(k*p[i].t);}h.push(4*(c*c+s*s)/p.length);}return h;}
const transforms=[{name:"baseline",f:([x,y])=>[x,y]},{name:"translation",f:([x,y])=>[x+3.7,y-8.2]},{name:"rotation_37deg",f:([x,y])=>[x*Math.cos(.6457718232379019)-y*Math.sin(.6457718232379019),x*Math.sin(.6457718232379019)+y*Math.cos(.6457718232379019)]},{name:"uniform_scale_3",f:([x,y])=>[3*x,3*y]},{name:"anisotropic_x2",f:([x,y])=>[2*x,y]},{name:"anisotropic_y0_5",f:([x,y])=>[x,.5*y]},{name:"shear_x_from_y",f:([x,y])=>[x+.7*y,y]},{name:"affine_mix",f:([x,y])=>[1.4*x+.35*y,-.2*x+.8*y]}];
const base=spectrum(whiten(points)),rows=transforms.map(t=>{const h=spectrum(whiten(points.map(t.f))),diff=h.map((v,i)=>Math.abs(v-base[i]));return {transform:t.name,harmonics:h.map(v=>Number(v.toFixed(9))),dominantHarmonic:h.indexOf(Math.max(...h))+1,maxStatistic:Number(Math.max(...h).toFixed(9)),maxAbsDifference:Number(Math.max(...diff).toExponential(6)),pass:Math.max(...diff)<1e-8};});
const result={schema:"ecc-covariance-whitening-affine-stability/v1",experiment:"EXP-063",scope:"unordered public synthetic background point cloud only; no ordered trajectory or secret parameter analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{normalization:"center by arithmetic centroid and apply symmetric inverse-square-root covariance whitening",statistic:"radial midranks and angular Fourier cross-moment harmonics k=1..8 on whitened points",tolerance:1e-8,transforms:transforms.map(t=>t.name),permutationOrPValues:false},baseline:{dominantHarmonic:base.indexOf(Math.max(...base))+1,harmonics:base.map(v=>Number(v.toFixed(9)))},results:rows,summary:{tests:rows.length,passed:rows.filter(r=>r.pass).length,maxAbsDifference:Number(Math.max(...rows.map(r=>r.maxAbsDifference)).toExponential(6))},conclusion:"For this finite cloud, covariance whitening makes the tested radial-rank/angular harmonic spectrum numerically stable across the listed nonsingular affine transformations, up to orthogonal ambiguity. This is a normalization property, not evidence of a unique generating process."};
if(result.summary.passed!==8)throw Error("EXP-063 acceptance failed");
const md=\`# EXP-063 · 协方差白化与仿射变换稳定性

## 目的
检验对无序点云先进行协方差白化后，径向秩—角度 Fourier 统计谱是否对一组平移、旋转、尺度、各向异性缩放和剪切变换保持稳定。

## 数据与方法
- 来源：EXP-005 无序公开合成背景点云；\${fixture.points.length.toLocaleString()} 条原始记录，\${N.toLocaleString()} 个去重坐标。
- 先减去算术质心，再应用协方差矩阵的对称逆平方根。
- 在白化坐标上计算径向中秩与角度 Fourier 交叉矩，谐波 k=1…8。
- 与基线逐谐波比较，容差为 1e-8；仅做描述性数值检查，不计算 p 值。

## 结果

| 变换 | 主导谐波 | 最大统计量 | 相对基线最大绝对差 | 验收 |
|---|---:|---:|---:|---:|
\${rows.map(r=>\`| \${r.transform} | k=\${r.dominantHarmonic} | \${r.maxStatistic.toFixed(9)} | \${r.maxAbsDifference} | \${r.pass?"PASS":"FAIL"} |\`).join("\\n")}

通过 \${result.summary.passed}/\${result.summary.tests} 项。

## 解释与限制
协方差白化会消除二阶矩层面的线性尺度和剪切差异。白化结果仍允许正交旋转/镜像差异，而当前 Fourier 幅值统计对这类正交变换不敏感。本实验只说明这份有限点云和所列变换下的数值行为；它不是生成机制证明，也不包含任何秘密参数推断。白化会丢失原始尺度/方向信息，因此应同时保存原坐标与变换矩阵。
\`;
for(const p of ["research/ecc-acceptance/results/exp-063-covariance-whitening-affine-stability.json","research/ecc-gallery/data/exp-063-covariance-whitening-affine-stability.json"])fs.writeFileSync(path.join(root,p),JSON.stringify(result,null,2)+"\\n");
for(const p of ["research/ecc-acceptance/reports/exp-063-covariance-whitening-affine-stability.md","research/ecc-gallery/reports/exp-063-covariance-whitening-affine-stability.md"])fs.writeFileSync(path.join(root,p),md+"\\n");
console.log(JSON.stringify(result,null,2));
