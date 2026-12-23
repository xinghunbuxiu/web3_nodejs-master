import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
if(profile.schema!=="ecc-renderer-profile/v1"||profile.profileId!=="sketch2-source-semantics-1440x900-v1")throw Error("renderer profile mismatch");
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const q of fixture.points){const x=BigInt(q.x)/divisor,y=BigInt(q.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length,BANDS=4,SECTORS=16,SIMS=499;
const bounds=points.reduce((a,p)=>({minX:Math.min(a.minX,p[0]),maxX:Math.max(a.maxX,p[0]),minY:Math.min(a.minY,p[1]),maxY:Math.max(a.maxY,p[1])}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
const centroid=points.reduce((a,p)=>[a[0]+p[0]/N,a[1]+p[1]/N],[0,0]);
const anchors=[{id:"centroid",label:"质心",point:centroid,seed:0x52ec051},{id:"bounds-center",label:"包围盒中心",point:[(bounds.minX+bounds.maxX)/2,(bounds.minY+bounds.maxY)/2],seed:0x52ec052}];
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};}
function countCells(sample,anchor,maxR){const cells=Array.from({length:BANDS},()=>Array(SECTORS).fill(0));for(const p of sample){const dx=p[0]-anchor[0],dy=p[1]-anchor[1],r=Math.hypot(dx,dy)/maxR;if(r<0||r>1+1e-12)throw Error("sample escaped fixed radial support");let angle=Math.atan2(dy,dx);if(angle<0)angle+=2*Math.PI;const band=Math.min(BANDS-1,Math.floor(r*BANDS)),sector=Math.min(SECTORS-1,Math.floor(angle/(2*Math.PI)*SECTORS));cells[band][sector]++;}return cells;}\nfunction sampleUniformClipped(random,anchor,maxR){const sample=[];while(sample.length<N){const p=[bounds.minX+random()*(bounds.maxX-bounds.minX),bounds.minY+random()*(bounds.maxY-bounds.minY)];if(Math.hypot(p[0]-anchor[0],p[1]-anchor[1])<=maxR)sample.push(p);}return sample;}
const results=[];
for(const a of anchors){
 const radii=points.map(p=>Math.hypot(p[0]-a.point[0],p[1]-a.point[1]));
 const maxR=Math.max(...radii),observed=countCells(points,a.point,maxR),random=rng(a.seed),simCells=[];
 for(let k=0;k<SIMS;k++){const sample=sampleUniformClipped(random,a.point,maxR);simCells.push(countCells(sample,a.point,maxR));}
 const expected=Array.from({length:BANDS},(_,b)=>Array.from({length:SECTORS},(_,s)=>simCells.reduce((sum,c)=>sum+c[b][s]/SIMS,0)));
 const sd=Array.from({length:BANDS},(_,b)=>Array.from({length:SECTORS},(_,s)=>Math.sqrt(simCells.reduce((sum,c)=>sum+(c[b][s]-expected[b][s])**2,0)/(SIMS-1))));
 const z=observed.map((row,b)=>row.map((v,s)=>(v-expected[b][s])/(sd[b][s]||1)));
 const simMax=simCells.map(c=>{let m=0;for(let b=0;b<BANDS;b++)for(let s=0;s<SECTORS;s++)m=Math.max(m,Math.abs((c[b][s]-expected[b][s])/(sd[b][s]||1)));return m;});
 const maxAbs=Math.max(...z.flat().map(Math.abs)),p=(1+simMax.filter(v=>v>=maxAbs).length)/(SIMS+1);
 const observedCells=[],bandSummaries=[];
 for(let b=0;b<BANDS;b++){for(let s=0;s<SECTORS;s++)observedCells.push({band:b+1,sector:s+1,observed:observed[b][s],expected:Number(expected[b][s].toFixed(3)),z:Number(z[b][s].toFixed(3))});bandSummaries.push({band:b+1,normalizedRadiusRange:[b/BANDS,(b+1)/BANDS],total:observed[b].reduce((sum,v)=>sum+v,0),maxAbsStandardScore:Number(Math.max(...z[b].map(Math.abs)).toFixed(4)),sectorCounts:observed[b]});}
 results.push({anchorId:a.id,label:a.label,anchor:a.point,maxObservedRadius:maxR,observedCells,bandSummaries,maxAbsStandardScore:Number(maxAbs.toFixed(4)),jointMonteCarloP:Number(p.toFixed(4))});
}
const result={schema:"ecc-radial-band-direction-test/v1",experiment:"EXP-052",scope:"unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",source:{fixture:"exp-005-public-background-cloud.json",rawRecords:fixture.points.length,uniqueCoordinates:N,profileId:profile.profileId,coordinateOrderUsed:false},method:{radialBands:BANDS,angularSectors:SECTORS,simulations:SIMS,bandDefinition:"four equal-width normalized radial bands from anchor to observed maximum radius; same fixed boundaries applied to each simulated cloud",nullModel:"uniform rejection-sampled points in the intersection of the observed bounding rectangle and the fixed observed maximum-radius disk; exactly same point count; anchor and radial boundaries held fixed",globalStatistic:"maximum absolute standardized residual over all 64 radial-band × angular-sector cells; calibrated by the same maximum statistic in each Monte Carlo replicate",randomGenerator:"deterministic 32-bit LCG; independent seed per anchor"},bounds,anchors:results,conclusion:"The radial-band test compares all 64 cells jointly against a uniform Monte Carlo null model conditioned on the intersection of the observed bounding rectangle and fixed maximum-radius disk; every simulated sample contains exactly 2648 points. A non-small joint p-value means no detectable departure under this specific null and sample; it does not prove isotropy, independence, or cryptographic structure."};
if(N!==2648||results.some(a=>a.observedCells.length!==64||a.observedCells.reduce((s,c)=>s+c.observed,0)!==N||a.bandSummaries.reduce((s,b)=>s+b.total,0)!==N||!Number.isFinite(a.jointMonteCarloP))||simCells.some(c=>c.flat().reduce((s,v)=>s+v,0)!==N))throw Error("EXP-052 acceptance failed");
const out=JSON.stringify(result,null,2)+"\n";
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-gallery/data"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-052-radial-band-direction-test.json"),out);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-052-radial-band-direction-test.json"),out);
console.log(JSON.stringify({uniqueCoordinates:N,simulations:SIMS,anchors:results.map(a=>({id:a.anchorId,maxAbsZ:a.maxAbsStandardScore,jointP:a.jointMonteCarloP,bandTotals:a.bandSummaries.map(b=>b.total)}))}));
