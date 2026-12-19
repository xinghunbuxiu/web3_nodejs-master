'use strict';

// Multi-resolution grid experiment matching the user's 1000 / 3 = 333 r1 idea.
// Public affine coordinates are mapped to a finite display grid, then downsampled.
const {mul,P,N}=require('./ecc-coordinate-leakage-audit');
const tables=require('../Ecc/points');
const DEFAULT_GRID_WIDTH=1000;
const DEFAULT_FACTORS=[2,3,5,7,10];
function mod(v){return ((v%P)+P)%P;}
function gridCoordinate(value,width){
  if(typeof value!=='bigint'||value<0n||value>=P)throw Error('coordinate must be a canonical field element');
  if(!Number.isSafeInteger(width)||width<2||width>1000000)throw Error('grid width must be an integer in 2..1000000');
  return Number((value*BigInt(width))/P);
}
function mapPointToGrid(point,width=DEFAULT_GRID_WIDTH){
  if(!point||typeof point.x!=='bigint'||typeof point.y!=='bigint')throw Error('expected finite affine point');
  return {x:gridCoordinate(point.x,width),y:gridCoordinate(point.y,width)};
}
function downsampleGridPoint(point,factor){
  if(!point||!Number.isSafeInteger(point.x)||!Number.isSafeInteger(point.y)||point.x<0||point.y<0)throw Error('expected non-negative integer grid point');
  if(!Number.isSafeInteger(factor)||factor<2||factor>1000000)throw Error('factor must be an integer >=2');
  return {x:Math.floor(point.x/factor),y:Math.floor(point.y/factor),
    remainderX:point.x%factor,remainderY:point.y%factor};
}
function correlation(xs,ys){
  const n=xs.length;if(n<2)return 0;
  const mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;
  let cov=0,vx=0,vy=0;
  for(let i=0;i<n;i++){const x=xs[i]-mx,y=ys[i]-my;cov+=x*y;vx+=x*x;vy+=y*y;}
  return vx===0||vy===0?0:cov/Math.sqrt(vx*vy);
}
function convexHull(points){
  const sorted=[...new Map(points.map(p=>[p.x+','+p.y,p])).values()].sort((a,b)=>a.x-b.x||a.y-b.y);
  if(sorted.length<=1)return sorted;
  const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
  const lower=[],upper=[];
  for(const p of sorted){while(lower.length>=2&&cross(lower[lower.length-2],lower[lower.length-1],p)<=0)lower.pop();lower.push(p);}
  for(let i=sorted.length-1;i>=0;i--){const p=sorted[i];while(upper.length>=2&&cross(upper[upper.length-2],upper[upper.length-1],p)<=0)upper.pop();upper.push(p);}
  lower.pop();upper.pop();return lower.concat(upper);
}
function polygonMetrics(points){
  const hull=convexHull(points);let twiceArea=0,perimeter=0;
  if(hull.length>=3)for(let i=0;i<hull.length;i++){
    const a=hull[i],b=hull[(i+1)%hull.length];
    twiceArea+=a.x*b.y-b.x*a.y;
    perimeter+=Math.hypot(b.x-a.x,b.y-a.y);
  }
  return {hull,area:Math.abs(twiceArea)/2,perimeter};
}
function summarize(points,width,factor){
  if(!Array.isArray(points)||points.length<2)throw Error('at least two points are required');
  const mapped=points.map(p=>mapPointToGrid(p,width));
  const coarse=mapped.map(p=>downsampleGridPoint(p,factor));
  const reconstructed=coarse.map(p=>({x:p.x*factor+p.remainderX,y:p.y*factor+p.remainderY}));
  const coarseOnly=coarse.map(p=>({x:p.x*factor,y:p.y*factor}));
  const key=p=>p.x+','+p.y;
  const uniqueBefore=new Set(mapped.map(key)).size,uniqueCoarse=new Set(coarse.map(key)).size;
  let maxCoordinateError=0,sumCoordinateErrorSquared=0;
  for(let i=0;i<mapped.length;i++)for(const axis of ['x','y']){
    const e=mapped[i][axis]-coarseOnly[i][axis],a=Math.abs(e);
    if(a>maxCoordinateError)maxCoordinateError=a;
    sumCoordinateErrorSquared+=e*e;
  }
  // Pairwise-distance comparison on a deterministic, evenly-spaced subset.
  const limit=Math.min(512,mapped.length),sample=[];
  for(let i=0;i<limit;i++)sample.push(Math.floor(i*mapped.length/limit));
  const sampleMapped=sample.map(i=>mapped[i]),sampleCoarseOnly=sample.map(i=>coarseOnly[i]);
  const hullBefore=polygonMetrics(sampleMapped),hullAfter=polygonMetrics(sampleCoarseOnly);
  const beforeDistances=[],afterDistances=[],nearestBefore=[],nearestAfter=[];
  for(let i=0;i<limit;i++){
    let bestB=Infinity,bestA=Infinity,indexB=-1,indexA=-1;
    for(let j=0;j<limit;j++)if(i!==j){
      const a=sample[i],b=sample[j];
      const dx=mapped[a].x-mapped[b].x,dy=mapped[a].y-mapped[b].y;
      const qx=coarseOnly[a].x-coarseOnly[b].x,qy=coarseOnly[a].y-coarseOnly[b].y;
      const d=dx*dx+dy*dy,qd=qx*qx+qy*qy;
      if(i<j){beforeDistances.push(d);afterDistances.push(qd);}
      if(d<bestB){bestB=d;indexB=j;}
      if(qd<bestA){bestA=qd;indexA=j;}
    }
    nearestBefore.push(indexB);nearestAfter.push(indexA);
  }
  let sumPpm=0,maxPpm=0,nonzero=0;
  for(let i=0;i<beforeDistances.length;i++){
    const base=beforeDistances[i],delta=Math.abs(afterDistances[i]-base);
    const ppm=base===0?0:Math.floor(delta*1000000/base);
    sumPpm+=ppm;if(ppm>maxPpm)maxPpm=ppm;if(delta>0)nonzero++;
  }
  const nearestPreserved=nearestBefore.filter((v,i)=>v===nearestAfter[i]).length;
  return {gridWidth:width,downsampleFactor:factor,coarseGridWidth:Math.ceil(width/factor),
    widthDivisionQuotient:Math.floor(width/factor),widthDivisionRemainder:width%factor,
    pointCount:points.length,uniqueCellsBefore:uniqueBefore,uniqueCellsAfter:uniqueCoarse,
    collisionCountBefore:points.length-uniqueBefore,collisionCountAfter:points.length-uniqueCoarse,
    maxCoordinateLossInGridUnits:maxCoordinateError,
    coordinateRemainderBound:factor-1,
    coordinateRemainderSquaredSum:sumCoordinateErrorSquared,
    pairwiseComparisons:beforeDistances.length,
    meanPairwiseSquaredDistanceRelativeErrorPpm:beforeDistances.length?sumPpm/beforeDistances.length:0,
    maxPairwiseSquaredDistanceRelativeErrorPpm:maxPpm,
    changedPairwiseDistanceCount:nonzero,
    nearestNeighborIdentityPreserved:nearestPreserved,
    nearestNeighborIdentityRate:nearestPreserved/limit,
    pairwiseDistanceCorrelation:correlation(beforeDistances,afterDistances),
    convexHullVertexCountBefore:hullBefore.hull.length,convexHullVertexCountAfter:hullAfter.hull.length,
    convexHullAreaBefore:hullBefore.area,convexHullAreaAfter:hullAfter.area,
    convexHullAreaRelativeErrorPpm:hullBefore.area?Math.floor(Math.abs(hullAfter.area-hullBefore.area)*1000000/hullBefore.area):0,
    convexHullPerimeterBefore:hullBefore.perimeter,convexHullPerimeterAfter:hullAfter.perimeter,
    convexHullPerimeterRelativeErrorPpm:hullBefore.perimeter?Math.floor(Math.abs(hullAfter.perimeter-hullBefore.perimeter)*1000000/hullBefore.perimeter):0,
    exactReconstructionWithRemainders:reconstructed.every((p,i)=>p.x===mapped[i].x&&p.y===mapped[i].y)};
}
function tablePoints(){
  const out=[];
  for(let i=0;i<=42;i++){
    const group=tables['p'+i];
    if(!Array.isArray(group))throw Error('missing public Comb table p'+i);
    for(const point of group.slice(0,64))out.push(point);
  }
  return out;
}
function rng(seed){
  const mask=(1n<<256n)-1n;let x=(BigInt(seed)&mask)||1n;
  return()=>{x^=x<<13n;x&=mask;x^=x>>7n;x&=mask;x^=x<<17n;x&=mask;return x;};
}
function audit({seed='20270102',gridWidth=DEFAULT_GRID_WIDTH,factors=DEFAULT_FACTORS,randomSamples=512}={}){
  if(!Number.isInteger(randomSamples)||randomSamples<10||randomSamples>4096)throw Error('randomSamples must be 10..4096');
  if(!Array.isArray(factors)||!factors.length||factors.some(x=>!Number.isSafeInteger(x)||x<2||x>1000))throw Error('factors must be integers in 2..1000');
  const comb=tablePoints(),next=rng(seed),random=[];
  for(let i=0;i<randomSamples;i++)random.push(mul((next()%(N-1n))+1n));
  const datasets=[{name:'comb-public-table',points:comb},{name:'random-public-points',points:random}];
  return {curve:'secp256k1',seed:String(seed),gridWidth,factors,
    datasets:datasets.map(dataset=>({name:dataset.name,rawPointCount:dataset.points.length,
      results:factors.map(factor=>summarize(dataset.points,gridWidth,factor))})),
    definition:'Map canonical field coordinates to integer display cells floor(coord*gridWidth/p), then downsample each cell by floor(cell/factor). Preserve cell remainders separately.',
    interpretation:'The remainder makes grid reconstruction exact. Coarse-only shape metrics quantify information lost at the chosen display resolution. This is a finite-resolution visualization experiment, not an elliptic-curve group homomorphism and not a discrete-logarithm solver.'};
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2));}
module.exports={DEFAULT_GRID_WIDTH,DEFAULT_FACTORS,gridCoordinate,mapPointToGrid,downsampleGridPoint,summarize,tablePoints,audit};
