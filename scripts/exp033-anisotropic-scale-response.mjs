import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),map=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;map.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...map.values()],N=points.length;if(N!==2648)throw Error("EXP-033 expected 2648 unique coordinates");
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
const rand=rng(0x33a10001),pairs=[];
for(let i=0;i<120000;i++){const a=Math.floor(rand()*N);let b=Math.floor(rand()*(N-1));if(b>=a)b++;pairs.push([a,b]);}
function stats(data){let mx=0,my=0;for(const p of data){mx+=p[0]/N;my+=p[1]/N;}let xx=0,yy=0,xy=0;for(const p of data){const x=p[0]-mx,y=p[1]-my;xx+=x*x/N;yy+=y*y/N;xy+=x*y/N;}const disc=Math.hypot(xx-yy,2*xy),l1=(xx+yy+disc)/2,l2=(xx+yy-disc)/2;return{centroid:[mx,my],covariance:{xx,yy,xy},eigenvalueRatio:l2>0?l1/l2:null,principalAxisDeg:0.5*Math.atan2(2*xy,xx-yy)*180/Math.PI};}
function signature(data){const st=stats(data),r=Math.sqrt(st.covariance.xx+st.covariance.yy);return{stats:st,dist:pairs.map(([a,b])=>Math.hypot(data[a][0]-data[b][0],data[a][1]-data[b][1])/r)};}
const base=signature(points),factors=[0.5,0.6,0.7,0.8,0.9,0.95,1,1.05,1.1,1.2,1.3,1.4,1.5,1.6,1.8,2];
const rows=factors.map(f=>{const data=points.map(p=>[(p[0]-base.stats.centroid[0])*f,p[1]-base.stats.centroid[1]]),s=signature(data);let sum=0,sq=0,max=0;for(let i=0;i<pairs.length;i++){const e=Math.abs(s.dist[i]-base.dist[i]);sum+=e;sq+=e*e;max=Math.max(max,e);}const a0=base.stats.principalAxisDeg,a1=s.stats.principalAxisDeg,axisDelta=((a1-a0+90)%180+180)%180-90;return{stretchX:f,sampledPairs:pairs.length,meanAbsNormalizedDistanceError:sum/pairs.length,rmsAbsNormalizedDistanceError:Math.sqrt(sq/pairs.length),maxAbsNormalizedDistanceError:max,covarianceEigenvalueRatio:s.stats.eigenvalueRatio,principalAxisDeltaDeg:axisDelta};});
const identity=rows.find(r=>r.stretchX===1),at15=rows.find(r=>r.stretchX===1.5);
if(identity.meanAbsNormalizedDistanceError>1e-12||identity.maxAbsNormalizedDistanceError>1e-12)throw Error("identity transform numerical gate failed");
if(!(at15.meanAbsNormalizedDistanceError>0.01))throw Error("1.5x anisotropic sensitivity gate failed");
const result={schema:"ecc-anisotropic-scale-response/v1",experiment:"EXP-033",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,unorderedCoordinatesOnly:true},method:{sampledUnorderedPairs:pairs.length,pairSampling:"deterministic uniform sample of distinct point-index pairs; same pairs for every scale",transform:"centered anisotropic X stretch; Y unchanged",signature:"pairwise Euclidean distance divided by RMS radius",scaleFactors:factors,statistics:["mean/rms/max normalized pair-distance error","covariance eigenvalue ratio","principal-axis angular shift"]},summary:{identityMeanAbsError:identity.meanAbsNormalizedDistanceError,identityMaxAbsError:identity.maxAbsNormalizedDistanceError,stretch1_5MeanAbsError:at15.meanAbsNormalizedDistanceError,stretch1_5MaxAbsError:at15.maxAbsNormalizedDistanceError,identityPass:true,anisotropicChangeDetected:true},rows};
const json=JSON.stringify(result,null,2)+"\n";
for(const d of ["research/ecc-acceptance/results","research/ecc-gallery/data","research/ecc-acceptance/reports","research/ecc-gallery/reports"])fs.mkdirSync(path.join(root,d),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-033-anisotropic-scale-response.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-033-anisotropic-scale-response.json"),json);
const report="# EXP-033 非等比缩放响应曲线\n\n日期：2026-12-23  \n状态：待 CI 复算验收\n\n## 研究问题\n\n量化 X/Y 比例不一致时，无序点云的距离分布与协方差形状如何变化。该实验用于区分统一缩放与非等比缩放，不涉及轨迹顺序或秘密输入。\n\n## 数据与方法\n\n- EXP-005 背景点云经 Renderer Profile v1 量化并去重，固定 2648 个唯一坐标。\n- 固定抽样 120,000 个无序点对，所有缩放因子复用同一抽样。\n- 以点云质心为中心，仅沿 X 轴分别施加 0.5 至 2.0 倍缩放，Y 轴保持不变。\n- 距离签名为点对欧氏距离除以 RMS 半径；另记录协方差特征值比与主轴角变化。\n\n## 结果\n\n- Identity 平均误差："+identity.meanAbsNormalizedDistanceError.toExponential(6)+"\n- Identity 最大误差："+identity.maxAbsNormalizedDistanceError.toExponential(6)+"\n- X 拉伸 1.5 倍平均误差："+at15.meanAbsNormalizedDistanceError.toFixed(8)+"\n- X 拉伸 1.5 倍最大误差："+at15.maxAbsNormalizedDistanceError.toFixed(8)+"\n\n完整响应曲线见结果 JSON。\n\n## 解释边界\n\n该结果描述指定点云在已知仿射变换下的几何响应，不证明原始数据的生成分布，也不能用于恢复未知输入。\n\n## 资产\n\n- 脚本：scripts/exp033-anisotropic-scale-response.mjs\n- 结果：research/ecc-acceptance/results/exp-033-anisotropic-scale-response.json\n- Gallery 数据：research/ecc-gallery/data/exp-033-anisotropic-scale-response.json\n- Gallery：research/ecc-gallery/index.html#exp033\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-033-anisotropic-scale-response.md"),report);
fs.writeFileSync(path.join(root,"research/ecc-gallery/reports/exp-033-anisotropic-scale-response.md"),report);
console.log(JSON.stringify(result.summary));
