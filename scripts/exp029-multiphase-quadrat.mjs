import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){
  const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;
  unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);
}
const points=[...unique.values()],N=points.length;
const levels=[4,8,16,32];
const angles=[0,Math.PI/8,Math.PI/4,3*Math.PI/8];
const phases=[[0,0],[0.5,0],[0,0.5],[0.5,0.5]];
const angleLabels=angles.map(a=>Number((a*180/Math.PI).toFixed(4)));
function wrap(v){return ((v%1)+1)%1;}

function analyze(data,keep=false){
  let globalT=0;
  const configs=[];
  const byGrid={};
  for(let ai=0;ai<angles.length;ai++){
    const a=angles[ai],c=Math.cos(a),s=Math.sin(a);
    const rotated=data.map(([x,y])=>{
      const dx=x-0.5,dy=y-0.5;
      return [wrap(c*dx-s*dy+0.5),wrap(s*dx+c*dy+0.5)];
    });
    for(let pi=0;pi<phases.length;pi++){
      const [px,py]=phases[pi];
      for(const m of levels){
        const counts=new Uint32Array(m*m);
        for(const [x,y] of rotated){
          const ix=Math.min(m-1,Math.floor(wrap(x+px/m)*m));
          const iy=Math.min(m-1,Math.floor(wrap(y+py/m)*m));
          counts[iy*m+ix]++;
        }
        const cells=m*m,p=1/cells,expected=N*p,sd=Math.sqrt(N*p*(1-p));
        let maxAbs=0,chi=0,maxCell=0;
        for(let j=0;j<counts.length;j++){
          const z=(counts[j]-expected)/sd;
          chi+=z*z;
          if(Math.abs(z)>maxAbs){maxAbs=Math.abs(z);maxCell=j;}
        }
        if(maxAbs>globalT)globalT=maxAbs;
        const item={angleDegrees:angleLabels[ai],phase:[px,py],grid:m+"x"+m,maxAbsStandardizedResidual:maxAbs,pearsonChiSquare:chi,maxCellIndex:maxCell,maxCellCount:counts[maxCell]};
        if(keep)item.counts=Array.from(counts);
        configs.push(item);
        byGrid[m]??={grid:m+"x"+m,maxAbsStandardizedCellResidual:0,configurationCount:0};
        byGrid[m].configurationCount++;
        byGrid[m].maxAbsStandardizedCellResidual=Math.max(byGrid[m].maxAbsStandardizedCellResidual,maxAbs);
      }
    }
  }
  return {T:globalT,configs,byGrid:Object.values(byGrid)};
}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function sample(seed){const r=rng(seed),a=new Array(N);for(let i=0;i<N;i++)a[i]=[r(),r()];return a;}

const observed=analyze(points,true);
const calibration=[];
for(let k=0;k<999;k++)calibration.push(analyze(sample(0x29c30000+k+1)).T);
calibration.sort((a,b)=>a-b);
const critical=calibration[Math.ceil(0.95*calibration.length)-1];
const exceed=calibration.filter(x=>x>=observed.T).length;
const p=(exceed+1)/(calibration.length+1);
const output={
 schema:"ecc-multiphase-multiorientation-quadrat-global-result/v1",
 experiment:"EXP-029",
 input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateDomain:"unit square [0,1)^2 with centered rotation followed by coordinate-wise modulo-one wrapping",coordinateOrderUsed:false},
 method:{
  grids:levels.map(m=>m+"x"+m),
  orientationsDegrees:angleLabels,
  phases:phases.map(([x,y])=>({xFractionOfCell:x,yFractionOfCell:y})),
  configurationCount:angles.length*phases.length*levels.length,
  transform:"rotate about unit-square center, wrap each rotated coordinate modulo 1, then apply sub-cell phase shift modulo 1; equal-area cell probabilities are not assumed and each null simulation repeats this exact mapping",
  statistic:"maximum absolute binomial-standardized cell residual across all cells, all grid resolutions, all rotations and all phase shifts",
  expectedCount:"N/m^2",
  standardDeviation:"sqrt(N*p*(1-p)), p=1/m^2",
  calibration:"999 independent fixed-seed uniform point clouds; for every cloud repeat the complete angle/phase/scale scan; empirical global 95th percentile; Monte Carlo p=(1+exceedances)/(999+1)",
  seedBase:"0x29c30000"
 },
 summary:{observedGlobalMaxStandardizedResidual:observed.T,criticalValue95:critical,globalMonteCarloPValue:p,calibrationExceedances:exceed,calibrationCount:999,globalRejectAt05:observed.T>critical},
 byGrid:observed.byGrid,
 configurations:observed.configs
};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
const serialized=JSON.stringify(output,null,2)+"\n";
fs.mkdirSync(path.join(root,"research/ecc-gallery/data"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-029-multiphase-quadrat.json"),serialized);
fs.writeFileSync(path.join(root,"research/ecc-gallery/data/exp-029-multiphase-quadrat.json"),serialized);
console.log(JSON.stringify(output.summary));
console.log(JSON.stringify(output.byGrid));
