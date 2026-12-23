import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;
if(N!==2648)throw Error("EXP-035 expected 2648 unique coordinates");
function stats(data){let mx=0,my=0;for(const p of data){mx+=p[0]/N;my+=p[1]/N;}let xx=0,yy=0,xy=0;for(const p of data){const x=p[0]-mx,y=p[1]-my;xx+=x*x/N;yy+=y*y/N;xy+=x*y/N;}const disc=Math.hypot(xx-yy,2*xy),l1=(xx+yy+disc)/2,l2=(xx+yy-disc)/2;return{mx,my,xx,yy,xy,l1,l2,eigenvalueRatio:l1/l2,principalAxisDeg:.5*Math.atan2(2*xy,xx-yy)*180/Math.PI,eigenvalueGapRatio:(l1-l2)/(l1+l2)};}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function angleDistance(a,b){return Math.abs(((a-b+90)%180+180)%180-90);}
function quantile(a,q){const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.ceil(q*s.length)-1)];}
const base=stats(points),theta=base.principalAxisDeg*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta),trace=base.l1+base.l2;
const targetRatios=[1,1.0025,1.005,1.01,1.02,1.042498826553464,1.06,1.1,1.2,1.5,2,3],epsilon=.001,replicates=199,rows=[];
for(let ri=0;ri<targetRatios.length;ri++){
 const ratio=targetRatios[ri],targetL1=trace*ratio/(ratio+1),targetL2=trace/(ratio+1),a=Math.sqrt(targetL1/base.l1),b=Math.sqrt(targetL2/base.l2);
 const shaped=points.map(([x,y])=>{const dx=x-base.mx,dy=y-base.my,u=dx*c+dy*s,v=-dx*s+dy*c,uu=u*a,vv=v*b;return[base.mx+uu*c-vv*s,base.my+uu*s+vv*c];});
 const shapedStats=stats(shaped),rngRep=rng(0x35b20001+ri),angles=[],ratios=[],gaps=[];
 for(let rep=0;rep<replicates;rep++){const noisy=shaped.map(([x,y])=>[x+(rngRep()*2-1)*epsilon,y+(rngRep()*2-1)*epsilon]);const st=stats(noisy);angles.push(angleDistance(st.principalAxisDeg,shapedStats.principalAxisDeg));ratios.push(st.eigenvalueRatio);gaps.push(st.eigenvalueGapRatio);}
 const orientationDefined=shapedStats.eigenvalueGapRatio>=1e-6;rows.push({targetEigenvalueRatio:ratio,achievedEigenvalueRatio:shapedStats.eigenvalueRatio,achievedGapRatio:shapedStats.eigenvalueGapRatio,orientationDefined,jitterAmplitude:epsilon,replicates,axisDeltaMedianDeg:orientationDefined?quantile(angles,.5):null,axisDeltaP90Deg:orientationDefined?quantile(angles,.9):null,axisDeltaMaxDeg:orientationDefined?Math.max(...angles):null,noisyEigenvalueRatioMedian:quantile(ratios,.5),noisyEigenvalueGapRatioMedian:quantile(gaps,.5)});
}
const result={schema:"ecc-axis-conditioning-curve/v1",experiment:"EXP-035",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,unorderedCoordinatesOnly:true},method:{construction:"PCA-aligned deterministic anisotropic rescaling with total covariance trace preserved",jitter:"independent uniform X/Y coordinate noise in [-0.001,+0.001]",replicatesPerCondition:replicates,targetEigenvalueRatios:targetRatios,statistics:["median/P90/max undirected principal-axis drift","achieved covariance eigenvalue gap","noisy covariance eigenvalue ratio"],randomSeeds:"deterministic per target ratio"},baseline:{eigenvalueRatio:base.eigenvalueRatio,principalAxisDeg:base.principalAxisDeg,eigenvalueGapRatio:base.eigenvalueGapRatio},summary:{conditionCount:rows.length,replicatesPerCondition:replicates,jitterAmplitude:epsilon,minimumTargetRatio:Math.min(...targetRatios),maximumTargetRatio:Math.max(...targetRatios),isotropicOrientationUndefined:true},rows};
const json=JSON.stringify(result,null,2)+"\n";
for(const d of ["research/ecc-acceptance/results","research/ecc-gallery/data","research/ecc-acceptance/reports","research/ecc-gallery/reports"])fs.mkdirSync(path.join(root,d),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-035-axis-conditioning-curve.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-035-axis-conditioning-curve.json"),json);
const table=rows.map(r=>`| ${r.targetEigenvalueRatio} | ${r.achievedGapRatio.toFixed(6)} | ${r.orientationDefined?r.axisDeltaMedianDeg.toFixed(4)+"°":"—"} | ${r.orientationDefined?r.axisDeltaP90Deg.toFixed(4)+"°":"—"} | ${r.orientationDefined?"是":"否"} |`).join("\n");
const report=`# EXP-035 主轴估计的特征值间隙条件曲线\n\n日期：2026-12-23  \n状态：待 CI 复算验收\n\n## 研究问题\n\nEXP-034 显示固定点云在坐标噪声下存在主轴角漂移。本实验进一步控制协方差特征值比，研究主轴方向估计的敏感性是否随特征值间隙缩小而系统增加。\n\n## 方法\n\n- 使用 EXP-005 的 2648 个唯一公开背景坐标。\n- 在点云 PCA 坐标系中对两主轴确定性缩放，保持协方差迹不变，构造目标特征值比 1.0 至 3.0 的点云。\n- 每种形状施加相同的独立均匀坐标噪声 [-0.001,+0.001]，每档 199 次确定性重复。\n- 统计无向主轴角漂移中位数、P90、最大值，以及实际特征值间隙。\n\n## 结果\n\n| 目标特征值比 | 实际归一化间隙 | 主轴漂移中位数 | P90 | 方向是否可定义 |\n|---:|---:|---:|---:|:---:|\n${table}\n\n## 解释边界\n\n当特征值相等时，协方差矩阵没有唯一主轴，方向角在数学上不可识别；该档角度统计只作数值诊断，不作稳定性结论。该实验检验的是协方差主轴估计器的条件敏感性，不涉及任何秘密输入恢复。\n`;
for(const p of ["research/ecc-acceptance/reports/exp-035-axis-conditioning-curve.md","research/ecc-gallery/reports/exp-035-axis-conditioning-curve.md"])fs.writeFileSync(path.join(root,p),report);
console.log(JSON.stringify({baseline:result.baseline,rows:rows.map(r=>({ratio:r.targetEigenvalueRatio,gap:r.achievedGapRatio,median:r.axisDeltaMedianDeg,p90:r.axisDeltaP90Deg,max:r.axisDeltaMaxDeg,defined:r.orientationDefined}))}));
