import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fixture=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/exp-005-public-background-cloud.json"),"utf8"));
const profile=JSON.parse(fs.readFileSync(path.join(root,"research/ecc-gallery/data/renderer-profile-v1.json"),"utf8"));
const divisor=BigInt(profile.quantization.divisorHex),unique=new Map();
for(const p of fixture.points){const x=BigInt(p.x)/divisor,y=BigInt(p.y)/divisor;unique.set(x+","+y,[Number(x)/profile.domain.xMax,Number(y)/profile.domain.yMax]);}
const points=[...unique.values()],N=points.length,levels=[4,8,16,32];
function countsFor(data,m){const counts=new Uint32Array(m*m);for(const [x,y] of data){const ix=Math.min(m-1,Math.floor(x*m)),iy=Math.min(m-1,Math.floor(y*m));counts[iy*m+ix]++;}return counts;}
function analyze(data,includeCells=false){
 let T=0;const grids=[];
 for(const m of levels){const counts=countsFor(data,m),cells=m*m,p=1/cells,expected=N*p,sd=Math.sqrt(N*p*(1-p));let chi=0,maxAbs=0;
  for(const c of counts){const z=(c-expected)/sd;chi+=z*z;maxAbs=Math.max(maxAbs,Math.abs(z));}
  T=Math.max(T,maxAbs);grids.push({grid:m+"x"+m,cells,expectedCountPerCell:expected,pearsonChiSquare:chi,maxAbsStandardizedCellResidual:maxAbs,counts:includeCells?Array.from(counts):undefined});
 }
 return {T,grids};
}
function rng(seed){let a=seed>>>0;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return(a>>>0)/4294967296;};}
function sample(seed){const r=rng(seed),a=new Array(N);for(let i=0;i<N;i++)a[i]=[r(),r()];return a;}
const observed=analyze(points,true),calibration=[];
for(let k=0;k<999;k++)calibration.push(analyze(sample(0x28c30000+k+1)).T);
calibration.sort((a,b)=>a-b);
const critical=calibration[Math.ceil(.95*calibration.length)-1],exceed=calibration.filter(x=>x>=observed.T).length,p=(exceed+1)/(calibration.length+1);
const output={schema:"ecc-multiscale-quadrat-global-result/v1",experiment:"EXP-028",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId,coordinateDomain:"[0,1]^2",coordinateOrderUsed:false},method:{grids:levels.map(m=>m+"x"+m),statistic:"maximum absolute binomial-standardized cell residual across all cells and all four grid resolutions",expectedCount:"N/m^2",standardDeviation:"sqrt(N*p*(1-p)), p=1/m^2",calibration:"999 independent fixed-seed uniform point clouds; global empirical 95th percentile; Monte Carlo p=(1+exceedances)/(999+1)",seedBase:"0x28c30000"},summary:{observedMaxStandardizedResidual:observed.T,criticalValue95:critical,globalMonteCarloPValue:p,calibrationExceedances:exceed,calibrationCount:999,globalRejectAt05:observed.T>critical},grids:observed.grids};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-028-multiscale-quadrat.json"),JSON.stringify(output,null,2)+"\n");
console.log(JSON.stringify(output.summary));
console.log(JSON.stringify(output.grids.map(({grid,pearsonChiSquare,maxAbsStandardizedCellResidual})=>({grid,pearsonChiSquare,maxAbsStandardizedCellResidual}))));

// Trigger deterministic EXP-028 CI reproduction for this revision.
