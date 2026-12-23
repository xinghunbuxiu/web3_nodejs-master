import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;
if(N!==2648)throw Error("EXP-034 expected 2648 unique coordinates");
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function covariance(data){let mx=0,my=0;for(const p of data){mx+=p[0]/N;my+=p[1]/N;}let xx=0,yy=0,xy=0;for(const p of data){const x=p[0]-mx,y=p[1]-my;xx+=x*x/N;yy+=y*y/N;xy+=x*y/N;}const disc=Math.hypot(xx-yy,2*xy),l1=(xx+yy+disc)/2,l2=(xx+yy-disc)/2;return{eigenvalueRatio:l1/l2,principalAxisDeg:0.5*Math.atan2(2*xy,xx-yy)*180/Math.PI,eigenvalueGapRatio:(l1-l2)/(l1+l2)};}
function angleDistance(a,b){return Math.abs(((a-b+90)%180+180)%180-90);}
function quantile(a,q){const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.ceil(q*s.length)-1)];}
const base=covariance(points),epsilons=[0,1e-5,2.5e-5,5e-5,1e-4,2.5e-4,5e-4,1e-3,2.5e-3,5e-3,1e-2],replicates=199,rows=[];
for(let ei=0;ei<epsilons.length;ei++){const eps=epsilons[ei],rngRep=rng(0x34a10001+ei),angles=[],ratios=[],gaps=[];for(let r=0;r<replicates;r++){const noisy=points.map(([x,y])=>[x+(rngRep()*2-1)*eps,y+(rngRep()*2-1)*eps]);const s=covariance(noisy);angles.push(angleDistance(s.principalAxisDeg,base.principalAxisDeg));ratios.push(s.eigenvalueRatio);gaps.push(s.eigenvalueGapRatio);}rows.push({jitterAmplitude:eps,replicates,axisDeltaMedianDeg:quantile(angles,.5),axisDeltaP90Deg:quantile(angles,.9),axisDeltaMaxDeg:Math.max(...angles),eigenvalueRatioMedian:quantile(ratios,.5),eigenvalueRatioP10:quantile(ratios,.1),eigenvalueRatioP90:quantile(ratios,.9),eigenvalueGapRatioMedian:quantile(gaps,.5)});}
const zero=rows[0];if(zero.axisDeltaMaxDeg>1e-9)throw Error("zero-noise axis identity failed");
if(rows.length!==epsilons.length||rows.some(r=>r.replicates!==199))throw Error("EXP-034 response structure failed");
const result={schema:"ecc-principal-axis-noise-sensitivity/v1",experiment:"EXP-034",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,unorderedCoordinatesOnly:true},method:{perturbation:"independent uniform coordinate jitter in [-epsilon,+epsilon] on normalized X and Y",replicatesPerAmplitude:replicates,amplitudes:epsilons,randomSeeds:"deterministic per amplitude",axisMetric:"undirected principal-axis angular distance modulo 180 degrees",statistics:["median/P90/max axis angular drift","median/P10/P90 covariance eigenvalue ratio","median normalized eigenvalue gap"]},baseline:base,summary:{amplitudeCount:epsilons.length,replicatesPerAmplitude:replicates,zeroNoisePass:zero.axisDeltaMaxDeg<=1e-9,baselineEigenvalueRatio:base.eigenvalueRatio,baselineEigenvalueGapRatio:base.eigenvalueGapRatio,axisOrientationConditioning:"orientation is weakly conditioned when covariance eigenvalue gap is small"},rows};
const json=JSON.stringify(result,null,2)+"\n";
for(const d of ["research/ecc-acceptance/results","research/ecc-gallery/data","research/ecc-acceptance/reports","research/ecc-gallery/reports"])fs.mkdirSync(path.join(root,d),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-034-principal-axis-noise-sensitivity.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-034-principal-axis-noise-sensitivity.json"),json);
const report="# EXP-034 主轴方向对坐标扰动的敏感性\n\n日期：2026-12-23  \n状态：待 CI 复算验收\n\n## 研究问题\n\nEXP-033 显示点云协方差特征值接近时，主轴角可能对轻微形状变化较敏感。本实验在固定无序点云上施加已知幅度的独立坐标微扰，测量主轴方向与特征值比的稳定性。\n\n## 数据与方法\n\n- 使用 EXP-005 的公开背景点云，经 Renderer Profile v1 量化、归一化并去重为 2648 个坐标。\n- 对 X/Y 坐标分别加入 [-epsilon,+epsilon] 均匀扰动，epsilon 从 0 到 0.01。\n- 每个扰动幅度使用 199 次确定性独立重复；不使用点的顺序或隐藏输入。\n- 统计无向主轴角漂移中位数、P90、最大值，以及协方差特征值比和归一化特征值间隙。\n\n## 解释边界\n\n这是对协方差主轴估计器的数值敏感性测试，不是原始点云生成机制的检验。主轴角在特征值近简并时可能不稳定；角度变化不能单独解释为点云整体形状发生同等幅度旋转。\n\n## 资产\n\n- 脚本：scripts/exp034-principal-axis-noise-sensitivity.mjs\n- 结果：research/ecc-acceptance/results/exp-034-principal-axis-noise-sensitivity.json\n- Gallery：research/ecc-gallery/index.html#exp034\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-034-principal-axis-noise-sensitivity.md"),report);
fs.writeFileSync(path.join(root,"research/ecc-gallery/reports/exp-034-principal-axis-noise-sensitivity.md"),report);
console.log(JSON.stringify({baseline:base,rows:rows.map(r=>({eps:r.jitterAmplitude,median:r.axisDeltaMedianDeg,p90:r.axisDeltaP90Deg,max:r.axisDeltaMaxDeg,gap:r.eigenvalueGapRatioMedian}))}));
