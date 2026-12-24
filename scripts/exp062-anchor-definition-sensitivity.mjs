// EXP-062: anchor-definition sensitivity on an unordered public synthetic point cloud.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;if(N!==2648)throw Error("point count mismatch");
const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
const anchors=[
{name:"bbox_center",x:(Math.min(...xs)+Math.max(...xs))/2,y:(Math.min(...ys)+Math.max(...ys))/2},
{name:"arithmetic_centroid",x:xs.reduce((a,b)=>a+b,0)/N,y:ys.reduce((a,b)=>a+b,0)/N},
{name:"coordinate_median",x:median(xs),y:median(ys)}
];
let gx=anchors[1].x,gy=anchors[1].y;
for(let z=0;z<2000;z++){let sx=0,sy=0,sw=0,hit=null;for(const [x,y] of points){const d=Math.hypot(x-gx,y-gy);if(d<1e-14){hit=[x,y];break;}sx+=x/d;sy+=y/d;sw+=1/d;}if(hit){[gx,gy]=hit;break;}const nx=sx/sw,ny=sy/sw;if(Math.hypot(nx-gx,ny-gy)<1e-14){gx=nx;gy=ny;break;}gx=nx;gy=ny;}
anchors.push({name:"geometric_median",x:gx,y:gy});
function statistic(a){
 const p=points.map(([x,y])=>({r:Math.hypot(x-a.x,y-a.y),t:Math.atan2(y-a.y,x-a.x)}));
 const s=p.map((v,i)=>({r:v.r,i})).sort((a,b)=>a.r-b.r),rank=new Float64Array(N);
 for(let i=0;i<N;){let j=i+1;while(j<N&&s[j].r===s[i].r)j++;const v=((i+j-1)/2+.5)/N-.5;for(let k=i;k<j;k++)rank[s[k].i]=v;i=j;}
 const h=[];for(let k=1;k<=8;k++){let c=0,v=0;for(let i=0;i<N;i++){c+=rank[i]*Math.cos(k*p[i].t);v+=rank[i]*Math.sin(k*p[i].t);}h.push(4*(c*c+v*v)/N);}
 return {dominantHarmonic:h.indexOf(Math.max(...h))+1,maxStatistic:Math.max(...h),harmonics:h};
}
const base=statistic(anchors[0]);
const rows=anchors.map(a=>{const v=statistic(a);return {...a,...v,deltaFromBBox:v.maxStatistic-base.maxStatistic,relativeDelta:v.maxStatistic/base.maxStatistic-1};});
const result={
 schema:"ecc-anchor-definition-sensitivity/v1",experiment:"EXP-062",
 scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",
 source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},
 method:{statistic:"radial midranks paired with continuous polar angle; maximum cross-moment over harmonics k=1..8",anchorDefinitions:["axis-aligned bounding-box center","arithmetic centroid","coordinate-wise median","geometric median (Weiszfeld iteration)"],comparison:"same points, coordinate system and statistic; only anchor definition changes",permutationOrPValues:false},
 baseline:{anchor:"bbox_center",dominantHarmonic:base.dominantHarmonic,maxStatistic:Number(base.maxStatistic.toFixed(9))},
 results:rows.map(v=>({...v,x:Number(v.x.toFixed(12)),y:Number(v.y.toFixed(12)),maxStatistic:Number(v.maxStatistic.toFixed(9)),deltaFromBBox:Number(v.deltaFromBBox.toFixed(9)),relativeDelta:Number(v.relativeDelta.toFixed(9)),harmonics:v.harmonics.map(z=>Number(z.toFixed(9)))})),
 summary:{anchorDefinitions:rows.length,distinctDominantHarmonics:[...new Set(rows.map(v=>v.dominantHarmonic))],maxStatisticRange:Number((Math.max(...rows.map(v=>v.maxStatistic))-Math.min(...rows.map(v=>v.maxStatistic))).toFixed(9))},
 conclusion:"The statistic depends on anchor definition. Anchor choice is a modeling parameter and must be fixed before interpreting or comparing results; this single-cloud descriptive comparison does not identify a generating mechanism."
};
if(result.results.length!==4||result.results.some(v=>!Number.isFinite(v.maxStatistic)))throw Error("EXP-062 acceptance failed");
const fmt=v=>v.toFixed(9);
const md=`# EXP-062 · 锚点定义敏感性分析

## 目的与边界
比较不同锚点定义对无序公开点云径向秩—角度 Fourier 描述统计的影响。只使用 EXP-005 无序公开合成背景点云，不使用有序轨迹或秘密参数。

## 方法
- 原始记录：${fixture.points.length.toLocaleString()}；量化去重后：${N.toLocaleString()} 个唯一坐标。
- 固定点集、坐标系、径向中秩算法及谐波范围 k=1…8，仅改变锚点。
- 比较包围盒中心、算术质心、坐标中位数、几何中位数（Weiszfeld 迭代）。
- 本实验为描述性敏感性分析，不计算置换 p 值。

## 结果

| 锚点 | x | y | 主导谐波 | 最大统计量 | 相对包围盒中心变化 |
|---|---:|---:|---:|---:|---:|
${rows.map(v=>`| ${v.name} | ${fmt(v.x)} | ${fmt(v.y)} | k=${v.dominantHarmonic} | ${fmt(v.maxStatistic)} | ${(100*v.relativeDelta).toFixed(3)}% |`).join("\n")}

最大统计量跨度：${result.summary.maxStatisticRange}。

## 解释
锚点变化会同时改变每个点的径向距离与极角，因此径向秩—角度配对统计量可能变化。锚点是统计量定义的一部分，而不是无关紧要的绘图参数。跨数据集比较必须预先固定锚点规则，或报告多种锚点下的敏感性。

## 限制
结果只描述这一份无序公开合成点云。统计差异不能证明生成机制，也不能推出秘密信息。锚点方案是在探索阶段选定，存在事后选择效应；需要预先注册的独立数据集才能做确认性验证。
`;
for(const p of ["research/ecc-acceptance/results/exp-062-anchor-definition-sensitivity.json","research/ecc-gallery/data/exp-062-anchor-definition-sensitivity.json"])fs.writeFileSync(path.join(root,p),JSON.stringify(result,null,2)+"\n");
for(const p of ["research/ecc-acceptance/reports/exp-062-anchor-definition-sensitivity.md","research/ecc-gallery/reports/exp-062-anchor-definition-sensitivity.md"])fs.writeFileSync(path.join(root,p),md+"\n");
console.log(JSON.stringify(result,null,2));
