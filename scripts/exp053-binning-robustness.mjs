import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.schema!=="ecc-renderer-profile/v1"||profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("renderer profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length,SIMS=199;
const bandOptions=[3,4,5,8],sectorOptions=[8,16,32];
const bounds=points.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const centroid=points.reduce((a,p)=>[a[0]+p[0]/N,a[1]+p[1]/N],[0,0]);
const anchors=[{id:"centroid",label:"质心",point:centroid,seed:0x53ec001},{id:"bounds-center",label:"包围盒中心",point:[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2],seed:0x53ec002}];
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
function countCells(sample,anchor,maxR,B,S){const cells=Array.from({length:B},()=>Array(S).fill(0));for(const p of sample){const dx=p[0]-anchor[0],dy=p[1]-anchor[1],r=Math.hypot(dx,dy)/maxR;if(r<0||r>1+1e-12)throw Error("sample escaped fixed radial support");let angle=Math.atan2(dy,dx);if(angle<0)angle+=2*Math.PI;const b=Math.min(B-1,Math.floor(r*B)),s=Math.min(S-1,Math.floor(angle/(2*Math.PI)*S));cells[b][s]++;}return cells;}
function sampleUniformClipped(random,anchor,maxR){const sample=[];while(sample.length<N){const p=[bounds.minX+random()*(bounds.maxX-bounds.minX),bounds.minY+random()*(bounds.maxY-bounds.minY)];if(Math.hypot(p[0]-anchor[0],p[1]-anchor[1])<=maxR)sample.push(p);}return sample;}
const anchorResults=[];
for(const a of anchors){
 const maxR=Math.max(...points.map(p=>Math.hypot(p[0]-a.point[0],p[1]-a.point[1])));
 const configurations=[];
 for(const B of bandOptions)for(const S of sectorOptions){
  const observed=countCells(points,a.point,maxR,B,S),random=rng((a.seed+B*1009+S*9176)>>>0),simCells=[];
  for(let k=0;k<SIMS;k++)simCells.push(countCells(sampleUniformClipped(random,a.point,maxR),a.point,maxR,B,S));
  const expected=Array.from({length:B},(_,b)=>Array.from({length:S},(_,s)=>simCells.reduce((sum,c)=>sum+c[b][s]/SIMS,0)));
  const sd=Array.from({length:B},(_,b)=>Array.from({length:S},(_,s)=>Math.sqrt(simCells.reduce((sum,c)=>sum+(c[b][s]-expected[b][s])**2,0)/(SIMS-1))));
  const z=observed.map((row,b)=>row.map((v,s)=>(v-expected[b][s])/(sd[b][s]||1)));
  const simMax=simCells.map(c=>{let m=0;for(let b=0;b<B;b++)for(let s=0;s<S;s++)m=Math.max(m,Math.abs((c[b][s]-expected[b][s])/(sd[b][s]||1)));return m;});
  const maxAbs=Math.max(...z.flat().map(Math.abs)),p=(1+simMax.filter(v=>v>=maxAbs).length)/(SIMS+1);
  configurations.push({radialBands:B,angularSectors:S,cells:B*S,maxAbsStandardScore:Number(maxAbs.toFixed(4)),jointMonteCarloP:Number(p.toFixed(4)),bandTotals:observed.map(row=>row.reduce((sum,v)=>sum+v,0)),totalObserved:observed.flat().reduce((sum,v)=>sum+v,0)});
 }
 anchorResults.push({anchorId:a.id,label:a.label,anchor:a.point,maxObservedRadius:maxR,configurations});
}
const result={schema:"ecc-binning-robustness/v1",experiment:"EXP-053",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{radialBandOptions:bandOptions,angularSectorOptions:sectorOptions,configurations:bandOptions.length*sectorOptions.length,anchors:2,simulationsPerConfiguration:SIMS,nullModel:"uniform rejection-sampled points in the intersection of the observed bounding rectangle and fixed observed maximum-radius disk; exactly 2648 points per replicate",globalStatistic:"maximum absolute standardized residual across all radial-band × angular-sector cells, calibrated by replicate maximum statistics",fixedSupport:true,deterministicSeeds:true},bounds,anchors:anchorResults,conclusion:"This is a binning-sensitivity audit against a conditioned uniform point-cloud null. Stability across bin counts indicates the inference is not driven by one selected grid; it does not prove isotropy, independence, or any cryptographic property."};
if(N!==2648||anchorResults.length!==2||anchorResults.some(a=>a.configurations.length!==12||a.configurations.some(c=>c.totalObserved!==N||c.bandTotals.reduce((s,v)=>s+v,0)!==N||!Number.isFinite(c.jointMonteCarloP))))throw Error("EXP-053 acceptance failed");
const out=JSON.stringify(result,null,2)+"\n";
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-gallery/data"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-053-binning-robustness.json"),out);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-053-binning-robustness.json"),out);
console.log(JSON.stringify({points:N,simulationsPerConfiguration:SIMS,anchors:anchorResults.map(a=>({id:a.anchorId,configurations:a.configurations}))}));
