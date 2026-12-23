import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/exp-005-public-background-cloud.json"), "utf8"));
const profile = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/renderer-profile-v1.json"), "utf8"));
const divisor = BigInt(profile.quantization.divisorHex);
const unique = new Map();
for (const p of fixture.points) {
  const x = BigInt(p.x) / divisor, y = BigInt(p.y) / divisor;
  unique.set(x + "," + y, [Number(x) / profile.domain.xMax, Number(y) / profile.domain.yMax]);
}
const points = [...unique.values()], N = points.length;
const bins = 32, rMax = 0.08, dr = rMax / bins, pairDen = N * (N - 1) / 2;
function pairHist(data) {
  const cells = new Map();
  for (let i = 0; i < data.length; i++) {
    const [x,y] = data[i], key = Math.floor(x/rMax) + "," + Math.floor(y/rMax);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  }
  const counts = new Float64Array(bins);
  for (let i = 0; i < data.length; i++) {
    const [x,y] = data[i], cx = Math.floor(x/rMax), cy = Math.floor(y/rMax);
    for (let ox=-1; ox<=1; ox++) for (let oy=-1; oy<=1; oy++) {
      const bucket = cells.get((cx+ox)+","+(cy+oy));
      if (!bucket) continue;
      for (const j of bucket) {
        if (j <= i) continue;
        const dx=Math.abs(x-data[j][0]), dy=Math.abs(y-data[j][1]), distance=Math.hypot(dx,dy);
        if (distance===0 || distance>=rMax) continue;
        counts[Math.floor(distance/dr)] += 1/((1-dx)*(1-dy));
      }
    }
  }
  return Array.from(counts,(v,i)=>v/(pairDen*Math.PI*((i+1)**2-i**2)*dr*dr));
}
function rng(seed) { let a=seed>>>0; return () => { a^=a<<13; a^=a>>>17; a^=a<<5; return (a>>>0)/4294967296; }; }
function quantile(values,q) { const sorted=values.slice().sort((a,b)=>a-b); return sorted[Math.floor(q*(sorted.length-1))]; }
const observed=pairHist(points), simulations=[];
for(let k=0;k<199;k++){const rand=rng(0x24ecc000+k+1);simulations.push(pairHist(Array.from({length:N},()=>[rand(),rand()])));}
const rows=observed.map((g,i)=>{const values=simulations.map(x=>x[i]);return {bin:i+1,rMin:i*dr,rMax:(i+1)*dr,rMid:(i+.5)*dr,g,envelope95Low:quantile(values,.025),simulationMedian:quantile(values,.5),envelope95High:quantile(values,.975)};});
const outside=rows.filter(x=>x.g<x.envelope95Low||x.g>x.envelope95High);
const output={schema:"ecc-pair-correlation-result/v1",experiment:"EXP-024",input:{rawRecords:fixture.points.length,uniqueCoordinates:N,duplicateRecords:fixture.points.length-N,profileId:profile.profileId},method:{edgeCorrection:"1/((1-|dx|)(1-|dy|))",distanceRange:[0,rMax],bins,simulations:199,seedBase:"0x24ecc000",envelope:"pointwise empirical 95%; not simultaneous"},summary:{binsInsidePointwise95Envelope:bins-outside.length,binsOutsidePointwise95Envelope:outside.map(x=>x.bin),maxAbsDeviationFromOne:Math.max(...rows.map(x=>Math.abs(x.g-1)))},rows};
const out=path.join(root,"research/ecc-acceptance/results/exp-024-pair-correlation.json");
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(output,null,2)+"\n");
console.log(JSON.stringify(output.summary));
