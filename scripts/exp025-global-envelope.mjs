import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length,bins=32,rMax=0.08,dr=rMax/bins,pairDen=N*(N-1)/2;
function pairHist(data){
 const cells=new Map();
 for(let i=0;i<data.length;i++){const [x,y]=data[i],key=Math.floor(x/rMax)+","+Math.floor(y/rMax);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i);}
 const counts=new Float64Array(bins);
 for(let i=0;i<data.length;i++){const [x,y]=data[i],cx=Math.floor(x/rMax),cy=Math.floor(y/rMax);
  for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){const bucket=cells.get((cx+ox)+","+(cy+oy));if(!bucket)continue;
   for(const j of bucket){if(j<=i)continue;const dx=Math.abs(x-data[j][0]),dy=Math.abs(y-data[j][1]),d=Math.hypot(dx,dy);if(d===0||d>=rMax)continue;counts[Math.floor(d/dr)]+=1/((1-dx)*(1-dy));}
  }
 }
 return Array.from(counts,(v,i)=>v/(pairDen*Math.PI*((i+1)**2-i**2)*dr*dr));
}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function quantile(v,q){const a=v.slice().sort((x,y)=>x-y);return a[Math.ceil(q*a.length)-1];}
const observed=pairHist(points),pilot=[];
for(let k=0;k<199;k++){const r=rng(0x25a10000+k+1);pilot.push(pairHist(Array.from({length:N},()=>[r(),r()])));}
const means=[],sds=[];
for(let b=0;b<bins;b++){const a=pilot.map(x=>x[b]),m=a.reduce((s,x)=>s+x,0)/a.length,sd=Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1));means.push(m);sds.push(sd||1e-12);}
const score=curve=>Math.max(...curve.map((v,b)=>Math.abs(v-means[b])/sds[b]));
const observedT=score(observed),calibration=[];
for(let k=0;k<499;k++){const r=rng(0x25b20000+k+1);calibration.push(score(pairHist(Array.from({length:N},()=>[r(),r()]))));}
const critical=quantile(calibration,.95),exceed=calibration.filter(x=>x>=observedT).length,p=(exceed+1)/(calibration.length+1);
const rows=observed.map((g,b)=>({bin:b+1,rMin:b*dr,rMax:(b+1)*dr,rMid:(b+.5)*dr,observed:g,pilotMean:means[b],pilotSd:sds[b],simultaneousLow:means[b]-critical*sds[b],simultaneousHigh:means[b]+critical*sds[b],standardizedAbsDeviation:Math.abs(g-means[b])/sds[b]}));
const outliers=rows.filter(x=>x.observed<x.simultaneousLow||x.observed>x.simultaneousHigh);
const output={schema:"ecc-global-envelope-result/v1",experiment:"EXP-025",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateOrderUsed:false},method:{statistic:"max_b |(g_observed[b]-pilot_mean[b])/pilot_sd[b]|",edgeCorrection:"1/((1-|dx|)(1-|dy|))",distanceRange:[0,rMax],bins,pilotSimulations:199,calibrationSimulations:499,pilotSeedBase:"0x25a10000",calibrationSeedBase:"0x25b20000",envelope:"two-sided 95% simultaneous max-standardized-deviation; independent calibration"},summary:{observedMaxStandardizedDeviation:observedT,criticalValue:critical,globalMonteCarloPValue:p,calibrationExceedances:exceed,calibrationCount:499,simultaneousEnvelopeOutlierBins:outliers.map(x=>x.bin),globalRejectAt05:observedT>critical},rows};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-025-global-envelope.json"),JSON.stringify(output,null,2)+"\n");
console.log(JSON.stringify(output.summary));
