import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length;
const shells=[[.02,.04],[.04,.06],[.06,.10],[.10,.16],[.16,.24],[.24,.36]];
const sectors=8,pairSamples=120000,pilotCount=199,calibrationCount=999;
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function cloud(seed){const r=rng(seed),p=new Array(N);for(let i=0;i<N;i++)p[i]=[r(),r()];return p;}
function histogram(data,seed){
 const r=rng(seed),sums=new Float64Array(shells.length*sectors),counts=new Uint32Array(shells.length*sectors);
 for(let k=0;k<pairSamples;k++){
  const i=Math.floor(r()*N);let j=Math.floor(r()*(N-1));if(j>=i)j++;
  const dx=data[j][0]-data[i][0],dy=data[j][1]-data[i][1],ax=Math.abs(dx),ay=Math.abs(dy);
  const d2=dx*dx+dy*dy;
  let shell=-1;
  for(let q=0;q<shells.length;q++){if(d2>=shells[q][0]*shells[q][0]&&d2<shells[q][1]*shells[q][1]){shell=q;break;}}
  if(shell<0)continue;
  let theta=Math.atan2(dy,dx);if(theta<0)theta+=Math.PI;if(theta>=Math.PI)theta-=Math.PI;
  const sector=Math.min(sectors-1,Math.floor(theta/Math.PI*sectors));
  const weight=1/((1-ax)*(1-ay));
  const ix=shell*sectors+sector;sums[ix]+=weight;counts[ix]++;
 }
 return {sums:Array.from(sums),counts:Array.from(counts)};
}
const pilot=[];
for(let k=0;k<pilotCount;k++)pilot.push(histogram(cloud(0x30a10000+k+1),0x30a20000+k+1).sums);
const cells=shells.length*sectors,means=new Array(cells).fill(0),sds=new Array(cells).fill(0);
for(let i=0;i<cells;i++){for(const row of pilot)means[i]+=row[i]/pilotCount;for(const row of pilot)sds[i]+=(row[i]-means[i])**2/(pilotCount-1);sds[i]=Math.sqrt(sds[i]);if(!(sds[i]>0))throw new Error("zero pilot SD at cell "+i);}
function statistic(hist){let T=0,zs=[];for(let i=0;i<cells;i++){const z=(hist.sums[i]-means[i])/sds[i];zs.push(z);T=Math.max(T,Math.abs(z));}return {T,zs};}
const observed=histogram(points,0x30a30001),obs=statistic(observed),cal=[];
for(let k=0;k<calibrationCount;k++){const h=histogram(cloud(0x30a40000+k+1),0x30a50000+k+1);cal.push(statistic(h).T);}
cal.sort((a,b)=>a-b);
const critical=cal[Math.ceil(.95*cal.length)-1],exceed=cal.filter(v=>v>=obs.T).length;
const rows=[];
for(let s=0;s<shells.length;s++){
 const values=obs.zs.slice(s*sectors,(s+1)*sectors);
 const weighted=observed.sums.slice(s*sectors,(s+1)*sectors),total=weighted.reduce((a,b)=>a+b,0);
 rows.push({distanceRange:shells[s],maxAbsZ:Math.max(...values.map(Math.abs)),dominantSector:values.reduce((best,v,i)=>Math.abs(v)>Math.abs(values[best])?i:best,0),sectorWeightedShare:weighted.map(v=>v/total),sectorZ:values,rawPairCounts:observed.counts.slice(s*sectors,(s+1)*sectors)});
}
const result={
 schema:"ecc-directional-pair-anisotropy-global-result/v1",experiment:"EXP-030",
 input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateDomain:"normalized unit square [0,1]^2",coordinateOrderUsed:false},
 method:{distanceShells:shells,angularSectors:sectors,angularSectorWidthDegrees:180/sectors,angularConvention:"undirected pair orientation modulo 180 degrees",pairSamplesPerCloud:pairSamples,pairSampling:"uniform ordered distinct point indices, sampled with replacement",edgeCorrection:"translation correction weight 1/((1-|dx|)(1-|dy|))",cellStatistic:"weighted pair sum per distance-shell/angular-sector cell, standardized using independent pilot null mean and sample SD",globalStatistic:"maximum absolute standardized cell residual across all 48 cells",pilotSimulations:pilotCount,calibrationSimulations:calibrationCount,calibration:"independent fixed-seed uniform point clouds; same pair-sampling and edge-correction pipeline; global 95th percentile; Monte Carlo p=(1+exceedances)/(999+1)",seedFamilies:["0x30a1xxxx","0x30a2xxxx","0x30a3xxxx","0x30a4xxxx","0x30a5xxxx"]},
 summary:{observedGlobalMaxAbsZ:obs.T,criticalValue95:critical,globalMonteCarloPValue:(exceed+1)/(calibrationCount+1),calibrationExceedances:exceed,calibrationCount,globalRejectAt05:obs.T>critical},
 byDistanceShell:rows
};
const json=JSON.stringify(result,null,2)+"\n";
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-030-directional-pair-anisotropy.json"),json);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-030-directional-pair-anisotropy.json"),json);
console.log(JSON.stringify({summary:result.summary,byDistanceShell:rows.map(({distanceRange,maxAbsZ,dominantSector})=>({distanceRange,maxAbsZ,dominantSector}))}));
