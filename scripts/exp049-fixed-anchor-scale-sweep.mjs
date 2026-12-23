import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),map=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;map.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...map.values()];
const n=points.length;
const centroid=points.reduce((a,p)=>[a[0]+p[0]/n,a[1]+p[1]/n],[0,0]);
const bounds=points.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const anchors=[
 {id:"centroid",label:"点云质心（计算锚点）",point:centroid,kind:"derived"},
 {id:"bounds-center",label:"包围盒中心（计算锚点）",point:[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2],kind:"derived"},
 {id:"known-point",label:"固定公开样本点（实际点）",point:points[0],kind:"observed",sourceIndex:0}
];
const exponents=[-3,-2,-1,0,1,2,3,4,5];
const sample=points.filter((_,i)=>i%Math.max(1,Math.floor(n/120))===0).slice(0,120);
const maxAbs=(a)=>a.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
const results=anchors.map(anchor=>{
 const rows=exponents.map(k=>{
  const scale=2**k, transformed=sample.map(p=>[anchor.point[0]+scale*(p[0]-anchor.point[0]),anchor.point[1]+scale*(p[1]-anchor.point[1])]);
  let maxAnchorDrift=0,maxRadialRatioError=0;
  for(let i=0;i<sample.length;i++){
   const before=Math.hypot(sample[i][0]-anchor.point[0],sample[i][1]-anchor.point[1]);
   const after=Math.hypot(transformed[i][0]-anchor.point[0],transformed[i][1]-anchor.point[1]);
   if(before>1e-15)maxRadialRatioError=Math.max(maxRadialRatioError,Math.abs(after/before-scale));
  }
  const fixed=[anchor.point[0]+scale*(anchor.point[0]-anchor.point[0]),anchor.point[1]+scale*(anchor.point[1]-anchor.point[1])];
  maxAnchorDrift=Math.hypot(fixed[0]-anchor.point[0],fixed[1]-anchor.point[1]);
  return {exponent:k,scale,anchorDrift:maxAnchorDrift,maxRadialRatioError};
 });
 return {...anchor,rows};
});
const result={schema:"ecc-fixed-anchor-scale-sweep/v1",experiment:"EXP-049",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:n,profileId:profile.profileId,coordinateOrderUsed:false,knownPointSelection:"first coordinate in deterministic deduplicated fixture iteration; public sample only"},method:{transform:"X' = P + s(X-P)",exponents,scales:exponents.map(k=>2**k),identityScale:1,identityExponent:0,sampledPoints:sample.length,viewport:"fixed [0,1] × [0,1]; no per-view normalization"},anchors:results,acceptance:{uniqueCoordinates:n,identityScalePresent:exponents.includes(0),allAnchorDriftBelow1eMinus14:results.every(a=>a.rows.every(r=>r.anchorDrift<1e-14)),allRadialRatiosWithin1eMinus12:results.every(a=>a.rows.every(r=>r.maxRadialRatioError<1e-12))},conclusion:"Repeated scaling by 1/2 approaches the anchor and never reaches scale 1 in a finite number of halvings. Scale 1 is the identity layer (s=1, exponent 0). Scaling around any fixed anchor preserves that anchor and multiplies every distance from it by s. This is a general Euclidean similarity property, not evidence about ECC group operations or a private scalar."};
if(n!==2648||!result.acceptance.identityScalePresent||!result.acceptance.allAnchorDriftBelow1eMinus14||!result.acceptance.allRadialRatiosWithin1eMinus12)throw new Error("EXP-049 acceptance failed");
const out=JSON.stringify(result,null,2)+"\n";
for(const dir of ["research/ecc-acceptance/results","research/ecc-gallery/data"])fs.mkdirSync(path.join(root,dir),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-049-fixed-anchor-scale-sweep.json"),out);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-049-fixed-anchor-scale-sweep.json"),out);
console.log(JSON.stringify({uniqueCoordinates:n,anchors:anchors.map(a=>a.id),scales:exponents.map(k=>2**k),identityScale:1,acceptance:result.acceptance}));
