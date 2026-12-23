import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),map=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;map.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...map.values()],N=points.length;if(N!==2648)throw new Error("expected 2648 unique points");
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
const rand=rng(0x32a10001),pairs=[];for(let i=0;i<120000;i++){let a=Math.floor(rand()*N),b=Math.floor(rand()*(N-1));if(b>=a)b++;pairs.push([a,b]);}
function centroid(data){let x=0,y=0;for(const p of data){x+=p[0]/N;y+=p[1]/N;}return[x,y];}
function rmsRadius(data,c){let s=0;for(const p of data)s+=(p[0]-c[0])**2+(p[1]-c[1])**2;return Math.sqrt(s/N);}
function signature(data){const c=centroid(data),r=rmsRadius(data,c);return{c,r,dist:pairs.map(([a,b])=>Math.hypot(data[a][0]-data[b][0],data[a][1]-data[b][1])/r)};}
const base=signature(points);
const transforms=[
{name:"identity",angleDeg:0,scale:1,tx:0,ty:0},
{name:"rotation-15",angleDeg:15,scale:1,tx:0,ty:0},
{name:"rotation-30",angleDeg:30,scale:1,tx:0,ty:0},
{name:"rotation-45",angleDeg:45,scale:1,tx:0,ty:0},
{name:"rotation-90",angleDeg:90,scale:1,tx:0,ty:0},
{name:"translated",angleDeg:0,scale:1,tx:3.7,ty:-2.1},
{name:"uniform-scale-3.25",angleDeg:0,scale:3.25,tx:0,ty:0},
{name:"rotate-60-scale-2-translate",angleDeg:60,scale:2,tx:-4.2,ty:8.1}
];
const rows=[];
for(const t of transforms){const a=t.angleDeg*Math.PI/180,co=Math.cos(a),si=Math.sin(a),c=base.c;const data=points.map(p=>{const x=p[0]-c[0],y=p[1]-c[1];return[t.scale*(co*x-si*y)+t.tx,t.scale*(si*x+co*y)+t.ty];});const sig=signature(data);let max=0,sum=0,sq=0;for(let i=0;i<pairs.length;i++){const e=Math.abs(sig.dist[i]-base.dist[i]);max=Math.max(max,e);sum+=e;sq+=e*e;}rows.push({transform:t.name,sampledPairs:pairs.length,maxAbsNormalizedDistanceError:max,meanAbsNormalizedDistanceError:sum/pairs.length,rmsNormalizedDistanceError:Math.sqrt(sq/pairs.length)});}
const neg={name:"anisotropic-stretch-x1.5",angleDeg:0,scale:1,tx:0,ty:0};const c=base.c,data=points.map(p=>[(p[0]-c[0])*1.5,p[1]-c[1]]),sig=signature(data);let max=0,sum=0,sq=0;for(let i=0;i<pairs.length;i++){const e=Math.abs(sig.dist[i]-base.dist[i]);max=Math.max(max,e);sum+=e;sq+=e*e;}rows.push({transform:neg.name,sampledPairs:pairs.length,maxAbsNormalizedDistanceError:max,meanAbsNormalizedDistanceError:sum/pairs.length,rmsNormalizedDistanceError:Math.sqrt(sq/pairs.length)});
const similarityRows=rows.slice(0,-1),maxSimilarityError=Math.max(...similarityRows.map(r=>r.maxAbsNormalizedDistanceError)),negativeControl=rows.at(-1);
const result={schema:"ecc-similarity-invariance-audit/v1",experiment:"EXP-032",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateOrderUsed:false,secretOrTrajectoryDataUsed:false},method:{sampledUnorderedPairs:pairs.length,pairSampling:"deterministic uniform sample of distinct point-index pairs; identical pairs reused across all transforms",signature:"Euclidean pair distance divided by RMS radius about point-cloud centroid",similarityGroup:"rigid rotations + translations + positive uniform scaling",negativeControl:"anisotropic X stretch by 1.5; not a similarity transform",numericalExpectation:"similarity transforms preserve normalized pair distances up to floating-point error"},summary:{similarityTransformCount:similarityRows.length,maxAbsNormalizedDistanceError:maxSimilarityError,negativeControlMeanAbsError:negativeControl.meanAbsNormalizedDistanceError,negativeControlMaxAbsError:negativeControl.maxAbsNormalizedDistanceError,similarityInvariantWithin1eMinus12:maxSimilarityError<1e-12,negativeControlDetected:negativeControl.meanAbsNormalizedDistanceError>1e-6},rows};
const json=JSON.stringify(result,null,2)+"\n";
for(const dir of ["research/ecc-acceptance/results","research/ecc-gallery/data","research/ecc-acceptance/reports","research/ecc-gallery/reports"])fs.mkdirSync(path.join(root,dir),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-032-similarity-invariance.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-032-similarity-invariance.json"),json);
const s=result.summary;
const report="# EXP-032 相似变换不变量与负对照\n\n日期：2026-12-23  \n状态：独立复算完成；CI 复算验收中\n\n## 研究问题\n\n区分点云的欧氏几何特征与坐标原点、旋转角度、统一缩放及平移造成的表观变化。\n\n## 数据与方法\n\n- 使用 EXP-005 公开背景点云，按 Renderer Profile v1 量化并去重，共 "+N+" 个唯一坐标。\n- 只使用无序点坐标，不使用轨迹顺序、秘密标量或隐藏索引。\n- 固定抽样 120,000 个不同点对；所有变换复用完全相同的点对样本。\n- 不变量签名为点对欧氏距离除以点云质心 RMS 半径。该签名在旋转、平移和正统一缩放下应保持不变。\n- 加入 X 轴 1.5 倍拉伸负对照；该变换不是相似变换，预期签名发生变化。\n\n## 结果\n\n- 相似变换数量："+s.similarityTransformCount+"\n- 相似变换最大绝对误差："+s.maxAbsNormalizedDistanceError.toExponential(6)+"\n- 负对照平均绝对误差："+s.negativeControlMeanAbsError.toFixed(8)+"\n- 负对照最大绝对误差："+s.negativeControlMaxAbsError.toFixed(8)+"\n- 相似变换误差低于 1e-12："+s.similarityInvariantWithin1eMinus12+"\n- 负对照检出变化："+s.negativeControlDetected+"\n\n## 解释边界\n\n这是确定性数值不变量审计，不是对未知秘密或输入的推断。结果只说明所定义的抽样距离签名对相似变换的数值稳定性；它不证明点云生成机制，也不意味着任意非线性或非均匀变换保持几何结构。\n\n## 资产\n\n- 脚本：scripts/exp032-similarity-invariance.mjs\n- 结果：research/ecc-acceptance/results/exp-032-similarity-invariance.json\n- Gallery 数据：research/ecc-gallery/data/exp-032-similarity-invariance.json\n- Gallery：research/ecc-gallery/index.html#exp032\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-032-similarity-invariance.md"),report);
fs.writeFileSync(path.join(root,"research/ecc-gallery/reports/exp-032-similarity-invariance.md"),report);
console.log(JSON.stringify(result.summary));
