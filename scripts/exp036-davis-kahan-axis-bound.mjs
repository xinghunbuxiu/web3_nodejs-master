import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;
if(N!==2648)throw Error("EXP-036 expected 2648 unique coordinates");
function covariance(data){let mx=0,my=0;for(const p of data){mx+=p[0]/N;my+=p[1]/N;}let xx=0,yy=0,xy=0;for(const p of data){const x=p[0]-mx,y=p[1]-my;xx+=x*x/N;yy+=y*y/N;xy+=x*y/N;}const disc=Math.hypot(xx-yy,2*xy),l1=(xx+yy+disc)/2,l2=(xx+yy-disc)/2;return{meanX:mx,meanY:my,xx,yy,xy,l1,l2,ratio:l1/l2,gap:l1-l2,angle:.5*Math.atan2(2*xy,xx-yy)*180/Math.PI};}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function angleDistance(a,b){return Math.abs(((a-b+90)%180+180)%180-90);}
function quantile(a,q){const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.ceil(q*s.length)-1)];}
function spectralNorm2(a,b,d){const mid=(a+d)/2,rad=Math.hypot((a-d)/2,b);return Math.max(Math.abs(mid+rad),Math.abs(mid-rad));}
const base=covariance(points),theta=base.angle*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta),trace=base.l1+base.l2;
const targets=[1,1.0025,1.005,1.01,1.02,1.042498826553464,1.06,1.1,1.2,1.5,2,3],jitter=.001,reps=199,rows=[];
for(let ri=0;ri<targets.length;ri++){
 const target=targets[ri],l1=trace*target/(target+1),l2=trace/(target+1),sx=Math.sqrt(l1/base.l1),sy=Math.sqrt(l2/base.l2);
 const shaped=points.map(([x,y])=>{const dx=x-base.meanX,dy=y-base.meanY,u=dx*c+dy*s,v=-dx*s+dy*c,U=u*sx,V=v*sy;return[base.meanX+U*c-V*s,base.meanY+U*s+V*c];});
 const clean=covariance(shaped),rand=rng(0x36da0001+ri),angles=[],bounds=[],norms=[],ratios=[],trivialBounds=[];
 for(let k=0;k<reps;k++){
  const noisy=shaped.map(([x,y])=>[x+(rand()*2-1)*jitter,y+(rand()*2-1)*jitter]),st=covariance(noisy);
  const e11=st.xx-clean.xx,e22=st.yy-clean.yy,e12=st.xy-clean.xy,eps=spectralNorm2(e11,e12,e22),delta=clean.gap;
  const bound=eps>=delta?90:Math.asin(Math.min(1,eps/(delta-eps)))*180/Math.PI;
  angles.push(angleDistance(st.angle,clean.angle));bounds.push(bound);norms.push(eps);ratios.push(eps/delta);trivialBounds.push(eps>=delta);
 }
 const defined=clean.gap/trace>=1e-6;
 const covered=defined?angles.every((a,i)=>a<=bounds[i]+1e-9):null;
 rows.push({targetEigenvalueRatio:target,achievedEigenvalueRatio:clean.ratio,eigenvalueGap:clean.gap,normalizedGap:clean.gap/trace,orientationDefined:defined,replicates:reps,jitterAmplitude:jitter,observedAngleMedianDeg:defined?quantile(angles,.5):null,observedAngleP90Deg:defined?quantile(angles,.9):null,observedAngleMaxDeg:defined?Math.max(...angles):null,davisKahanBoundMedianDeg:quantile(bounds,.5),davisKahanBoundP90Deg:quantile(bounds,.9),davisKahanBoundMaxDeg:Math.max(...bounds),perturbationNormMedian:quantile(norms,.5),perturbationToGapMedian:quantile(ratios,.5),trivial90DegreeBoundCount:trivialBounds.filter(Boolean).length,coverageCount:defined?angles.filter((a,i)=>a<=bounds[i]+1e-9).length:null,coveragePass:covered});
}
const result={schema:"ecc-davis-kahan-axis-bound/v1",experiment:"EXP-036",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,unorderedCoordinatesOnly:true},method:{theory:"Davis-Kahan eigenvector sin-theta perturbation bound with Weyl separation lower bound",covariancePerturbationNorm:"spectral norm ||C_noisy-C_clean||_2",eigenvalueGap:"delta=lambda1-lambda2",angleBound:"if epsilon<delta: asin(min(1,epsilon/(delta-epsilon))); otherwise 90 degrees",jitter:"independent uniform X/Y in [-0.001,+0.001]",replicatesPerCondition:reps,targetEigenvalueRatios:targets},baseline:{eigenvalueRatio:base.ratio,eigenvalueGap:base.gap,normalizedGap:base.gap/trace,principalAxisDeg:base.angle},summary:{conditionCount:rows.length,replicatesPerCondition:reps,totalReplicates:rows.length*reps,applicableReplicates:rows.filter(r=>r.orientationDefined).reduce((a,r)=>a+r.replicates,0),jitterAmplitude:jitter,allApplicableReplicatesCovered:rows.filter(r=>r.orientationDefined).every(r=>r.coveragePass),coveredReplicates:rows.filter(r=>r.orientationDefined).reduce((a,r)=>a+r.coverageCount,0),trivial90DegreeBoundCount:rows.reduce((a,r)=>a+r.trivial90DegreeBoundCount,0),orientationUndefinedAtIsotropy:!rows[0].orientationDefined},rows};
const json=JSON.stringify(result,null,2)+"\n";
for(const d of ["research/ecc-acceptance/results","research/ecc-gallery/data","research/ecc-acceptance/reports","research/ecc-gallery/reports"])fs.mkdirSync(path.join(root,d),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-036-davis-kahan-axis-bound.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-036-davis-kahan-axis-bound.json"),json);
const report=`# EXP-036 Davis–Kahan 主轴扰动上界验证

状态：待 CI 复算验收

## 研究问题
检验由协方差矩阵扰动谱范数和特征值间隙构造的 Davis–Kahan 保守角度界，是否覆盖本实验所有实际主轴角度漂移。

## 方法
- 输入：EXP-005 的公开背景点云，Profile v1 量化后去重为 2648 个唯一坐标。
- 12 个受控协方差特征值比条件，每档 199 次确定性独立均匀坐标扰动，幅度 [-0.001,+0.001]。
- 令 delta=lambda1-lambda2，epsilon=||C_noisy-C_clean||_2。
- 利用 Weyl 不等式，扰动后谱间隔至少为 delta-epsilon。若 epsilon<delta，使用角度上界 asin(min(1,epsilon/(delta-epsilon)))；否则使用平凡上界 90°。
- 比较每次实际无向主轴角漂移是否小于该次上界。

## 汇总
- 总重复数：${rows.length*reps}
- 有定义主轴的适用重复：${result.summary.applicableReplicates}\n- 理论界覆盖：${result.summary.coveredReplicates}/${result.summary.applicableReplicates}
- 全部适用重复均被覆盖：${result.summary.allApplicableReplicatesCovered}\n- 90° 平凡上界次数：${result.summary.trivial90DegreeBoundCount}

## 结果
| 目标特征值比 | 归一化间隙 | 实际角度 P90 | 理论界 P90 | 覆盖 |
|---:|---:|---:|---:|:---:|
${rows.map(r=>`| ${r.targetEigenvalueRatio} | ${r.normalizedGap.toFixed(6)} | ${r.orientationDefined?r.observedAngleP90Deg.toFixed(4)+"°":"—"} | ${r.davisKahanBoundP90Deg.toFixed(4)}° | ${r.orientationDefined?(r.coveragePass?"是":"否"):"不适用"} |`).join("\n")}

## 解释边界
该界是针对二维协方差主轴扰动的保守数学界，不是对任何秘密量或 ECC 离散对数的推断。特征值相等时主轴不可识别；90° 平凡界只表达无向二维主轴的最大角距离，不代表方向稳定。
`;
for(const p of ["research/ecc-acceptance/reports/exp-036-davis-kahan-axis-bound.md","research/ecc-gallery/reports/exp-036-davis-kahan-axis-bound.md"])fs.writeFileSync(path.join(root,p),report);
console.log(JSON.stringify({summary:result.summary,rows:rows.map(r=>({ratio:r.targetEigenvalueRatio,normalizedGap:r.normalizedGap,obsP90:r.observedAngleP90Deg,boundP90:r.davisKahanBoundP90Deg,covered:r.coverageCount}))}));
