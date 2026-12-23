import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length,rMax=.25,bins=50,dr=rMax/bins;
function ripleyLminusR(data){
 const cells=new Map(),delta=new Float64Array(bins+1);
 for(let i=0;i<data.length;i++){const [x,y]=data[i],key=Math.floor(x/rMax)+","+Math.floor(y/rMax);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i);}
 for(let i=0;i<data.length;i++){
  const [x,y]=data[i],cx=Math.floor(x/rMax),cy=Math.floor(y/rMax);
  for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){
   const bucket=cells.get((cx+ox)+","+(cy+oy));if(!bucket)continue;
   for(const j of bucket){if(j<=i)continue;
    const dx=Math.abs(x-data[j][0]),dy=Math.abs(y-data[j][1]),d=Math.hypot(dx,dy);
    if(d===0||d>rMax)continue;
    const first=Math.max(0,Math.ceil(d/dr)-1);
    if(first<bins)delta[first]+=1/((1-dx)*(1-dy));
   }
  }
 }
 const curve=[];let cumulative=0;
 for(let b=0;b<bins;b++){
  cumulative+=delta[b];
  const K=2*cumulative/(N*(N-1));
  const radius=(b+1)*dr;
  curve.push(Math.sqrt(K/Math.PI)-radius);
 }
 return curve;
}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function quantile(v,q){const a=v.slice().sort((x,y)=>x-y);return a[Math.ceil(q*a.length)-1];}
function sample(seed){const r=rng(seed);return Array.from({length:N},()=>[r(),r()]);}
const observed=ripleyLminusR(points),pilot=[];
for(let k=0;k<199;k++)pilot.push(ripleyLminusR(sample(0x27a10000+k+1)));
const means=[],sds=[];
for(let b=0;b<bins;b++){const a=pilot.map(x=>x[b]),m=a.reduce((s,x)=>s+x,0)/a.length,sd=Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1));means.push(m);sds.push(sd||1e-12);}
const score=curve=>Math.max(...curve.map((v,b)=>Math.abs(v-means[b])/sds[b]));
const observedT=score(observed),calibration=[];
for(let k=0;k<499;k++)calibration.push(score(ripleyLminusR(sample(0x27b20000+k+1))));
const critical=quantile(calibration,.95),exceed=calibration.filter(x=>x>=observedT).length,p=(exceed+1)/(calibration.length+1);
const rows=observed.map((v,b)=>({radius:(b+1)*dr,observedLminusR:v,pilotMean:means[b],pilotSd:sds[b],simultaneousLow:means[b]-critical*sds[b],simultaneousHigh:means[b]+critical*sds[b],standardizedAbsDeviation:Math.abs(v-means[b])/sds[b]}));
const outliers=rows.filter(x=>x.observedLminusR<x.simultaneousLow||x.observedLminusR>x.simultaneousHigh);
const output={schema:"ecc-ripley-kl-global-result/v1",experiment:"EXP-027",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateDomain:"[0,1]^2",coordinateOrderUsed:false},method:{statistic:"max_r |(L(r)-r - pilot_mean[r])/pilot_sd[r]|",estimator:"K(r)=2/[N(N-1)] * sum_{i<j,dij<=r} 1/[(1-|dx|)(1-|dy|)]; L(r)=sqrt(K(r)/pi)",edgeCorrection:"translation: 1/((1-|dx|)(1-|dy|))",distanceRange:[dr,rMax],radii:bins,pilotSimulations:199,calibrationSimulations:499,pilotSeedBase:"0x27a10000",calibrationSeedBase:"0x27b20000",envelope:"two-sided 95% simultaneous max-standardized-deviation; independent calibration"},summary:{observedMaxStandardizedDeviation:observedT,criticalValue:critical,globalMonteCarloPValue:p,calibrationExceedances:exceed,calibrationCount:499,simultaneousEnvelopeOutlierRadii:outliers.map(x=>x.radius),globalRejectAt05:observedT>critical},rows};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-027-ripley-kl-extended.json"),JSON.stringify(output,null,2)+"\n");
console.log(JSON.stringify(output.summary));

// EXP-027 extended-range reproduction; deterministic seeds are defined above.
// The workflow archives the reproducible JSON alongside the CI artifact.
