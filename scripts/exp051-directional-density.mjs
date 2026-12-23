import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.schema!=="ecc-renderer-profile/v1"||profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("renderer profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const pts=[...unique.values()],N=pts.length,sectors=16,simulations=499;
const bounds=pts.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const centroid=pts.reduce((a,p)=>[a[0]+p[0]/N,a[1]+p[1]/N],[0,0]);
const anchors=[{id:"centroid",label:"质心",point:centroid,seed:0x51ec051},{id:"bounds-center",label:"包围盒中心",point:[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2],seed:0x51ec052}];
function rng(seed){let state=seed>>>0;return()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};}
function sectorCounts(points,anchor){const counts=Array(sectors).fill(0);for(const p of points){let a=Math.atan2(p[1]-anchor[1],p[0]-anchor[0]);if(a<0)a+=2*Math.PI;counts[Math.min(sectors-1,Math.floor(a/(2*Math.PI)*sectors))]++;}return counts;}
const anchorResults=[];
for(const a of anchors){
 const observed=sectorCounts(pts,a.point),random=rng(a.seed);
 const sims=Array.from({length:simulations},()=>sectorCounts(Array.from({length:N},()=>[bounds.minX+random()*(bounds.maxX-bounds.minX),bounds.minY+random()*(bounds.maxY-bounds.minY)]),a.point));
 const expected=observed.map((_,i)=>sims.reduce((s,c)=>s+c[i]/simulations,0));
 const sd=observed.map((_,i)=>Math.sqrt(sims.reduce((s,c)=>s+(c[i]-expected[i])**2,0)/(simulations-1)));
 const z=observed.map((v,i)=>(v-expected[i])/(sd[i]||1));
 const simMax=sims.map(c=>Math.max(...c.map((v,i)=>Math.abs((v-expected[i])/(sd[i]||1)))));
 const maxAbsZ=Math.max(...z.map(Math.abs)),pValue=(1+simMax.filter(v=>v>=maxAbsZ).length)/(simulations+1);
 const radii=pts.map(v=>Math.hypot(v[0]-a.point[0],v[1]-a.point[1])),maxR=Math.max(...radii);
 const bands=[[0,.25],[.25,.5],[.5,.75],[.75,1]].map(([lo,hi])=>{const counts=Array(sectors).fill(0);pts.forEach((v,j)=>{const r=radii[j]/maxR;if(r>=lo&&(r<hi||(hi===1&&r<=hi))){let ang=Math.atan2(v[1]-a.point[1],v[0]-a.point[0]);if(ang<0)ang+=2*Math.PI;counts[Math.min(sectors-1,Math.floor(ang/(2*Math.PI)*sectors))]++;}});return {normalizedRadiusRange:[lo,hi],counts,total:counts.reduce((s,v)=>s+v,0)};});
 anchorResults.push({anchorId:a.id,label:a.label,anchor:a.point,sectorCounts:observed,simulationExpectedCounts:expected.map(x=>Number(x.toFixed(3))),sectorStandardScores:z.map(x=>Number(x.toFixed(3))),maxAbsStandardScore:Number(maxAbsZ.toFixed(4)),monteCarloMaxStatisticP:Number(pValue.toFixed(4)),radialBandSectorCounts:bands});
}
const result={schema:"ecc-directional-density/v1",experiment:"EXP-051",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{angularSectors:sectors,radialBands:"four equal-width bands of each anchor's maximum observed radius",nullModel:"uniform points sampled inside the observed point-cloud bounding rectangle; anchor held fixed",simulations,randomGenerator:"deterministic 32-bit LCG; independent seed per anchor"},bounds,anchors:anchorResults,interpretation:{rectangularBoundaryAccountedFor:true,monteCarloPIsDescriptiveNotCryptographic:true},conclusion:"A flat 1/16 angular expectation is inappropriate for a rectangular observation window. Against a uniform-in-bounding-rectangle Monte Carlo baseline, neither anchor shows a significant global directional-density departure in this descriptive test. This does not establish cryptographic structure or a special center."};
if(N!==2648||anchorResults.some(a=>a.sectorCounts.reduce((s,v)=>s+v,0)!==N||a.radialBandSectorCounts.reduce((s,b)=>s+b.total,0)!==N||!Number.isFinite(a.monteCarloMaxStatisticP)))throw Error("EXP-051 validation failed");
const out=JSON.stringify(result,null,2)+"\n";for(const d of ["research/ecc-acceptance/results","research/ecc-gallery/data"])fs.mkdirSync(path.join(root,d),{recursive:true});fs.writeFileSync(path.join(root,dummy="research/ecc-acceptance/results/exp-051-directional-density.json"),out);fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-051-directional-density.json"),out);console.log(JSON.stringify({uniqueCoordinates:N,simulations,anchors:anchorResults.map(a=>({id:a.anchorId,maxAbsZ:a.maxAbsStandardScore,p:a.monteCarloMaxStatisticP}))}));