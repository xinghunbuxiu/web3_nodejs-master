'use strict';

// Grid-origin and orientation sensitivity audit. All inputs are public affine points.
const {N,mul}=require('./ecc-coordinate-leakage-audit');
const {tablePoints,mapPointToGrid}=require('./ecc-grid-pyramid-audit');

function transform(point,width,orientation){
  const x=point.x,y=point.y;
  switch(orientation){
    case 'identity': return {x,y};
    case 'rotate90': return {x:width-1-y,y:x};
    case 'rotate180': return {x:width-1-x,y:width-1-y};
    case 'rotate270': return {x:y,y:width-1-x};
    case 'reflectX': return {x:width-1-x,y};
    case 'reflectY': return {x,y:width-1-y};
    case 'transpose': return {x:y,y:x};
    case 'antiTranspose': return {x:width-1-y,y:width-1-x};
    default: throw Error('unknown orientation');
  }
}
function corr(a,b){
  const n=a.length,ma=a.reduce((s,v)=>s+v,0)/n,mb=b.reduce((s,v)=>s+v,0)/n;
  let c=0,va=0,vb=0;
  for(let i=0;i<n;i++){const x=a[i]-ma,y=b[i]-mb;c+=x*y;va+=x*x;vb+=y*y;}
  return va&&vb?c/Math.sqrt(va*vb):0;
}
function downsample(points,factor,phaseX,phaseY){
  return points.map(p=>({x:Math.floor((p.x+phaseX)/factor),y:Math.floor((p.y+phaseY)/factor)}));
}
function metrics(original,coarse){
  const n=original.length,keys=new Set(coarse.map(p=>p.x+','+p.y));
  const before=[],after=[],nearestBefore=[],nearestAfter=[];
  for(let i=0;i<n;i++){
    let db=Infinity,da=Infinity,ib=-1,ia=-1;
    for(let j=0;j<n;j++)if(i!==j){
      const dx=original[i].x-original[j].x,dy=original[i].y-original[j].y;
      const qx=coarse[i].x-coarse[j].x,qy=coarse[i].y-coarse[j].y;
      const d=dx*dx+dy*dy,q=qx*qx+qy*qy;
      if(i<j){before.push(d);after.push(q);}
      if(d<db){db=d;ib=j;} if(q<da){da=q;ia=j;}
    }
    nearestBefore.push(ib);nearestAfter.push(ia);
  }
  return {occupiedCells:keys.size,nearestNeighborRetention:nearestBefore.filter((v,i)=>v===nearestAfter[i]).length/n,
    pairwiseDistanceCorrelation:corr(before,after)};
}
function rng(seed){
  const mask=(1n<<256n)-1n;let x=(BigInt(seed)&mask)||1n;
  return()=>{x^=x<<13n;x&=mask;x^=x>>7n;x&=mask;x^=x<<17n;x&=mask;return x;};
}
function audit({seed='20270105',gridWidth=1000,factors=[3,5,10],randomSamples=512,sampleSize=128}={}){
  if(!Number.isSafeInteger(gridWidth)||gridWidth<2||gridWidth>100000)throw Error('invalid gridWidth');
  if(!Array.isArray(factors)||!factors.length||factors.some(f=>!Number.isSafeInteger(f)||f<2||f>100))throw Error('invalid factors');
  if(!Number.isSafeInteger(randomSamples)||randomSamples<10||randomSamples>4096)throw Error('invalid randomSamples');
  if(!Number.isSafeInteger(sampleSize)||sampleSize<10||sampleSize>256)throw Error('sampleSize must be 10..256');
  const next=rng(seed),comb=tablePoints(),random=[],sequential=[];
  for(let i=0;i<randomSamples;i++)random.push(mul(next()%(N-1n)+1n));
  for(let i=1;i<=2710;i++)sequential.push(mul(BigInt(i)));
  const orientations=['identity','rotate90','rotate180','rotate270','reflectX','reflectY','transpose','antiTranspose'];
  const datasets=[
    {name:'comb-public-table',points:comb},
    {name:'random-public-points',points:random},
    {name:'sequential-public-multiples',points:sequential}
  ];
  return {curve:'secp256k1',seed:String(seed),gridWidth,factors,sampleSize,
    datasets:datasets.map(ds=>{
      const sourcePoints=ds.name==='comb-public-table'
        ? [...new Map(ds.points.map(p=>[p.x.toString()+','+p.y.toString(),p])).values()]
        : ds.points;
      const mapped=sourcePoints.map(p=>mapPointToGrid(p,gridWidth));
      const sampleCount=Math.min(sampleSize,mapped.length);
      const domain=ds.name==='comb-public-table'?101n:ds.name==='random-public-points'?211n:307n;
      const choose=rng((BigInt(seed)+domain).toString());
      const indices=Array.from({length:mapped.length},(_,i)=>i);
      for(let i=indices.length-1;i>0;i--){const j=Number(choose()%BigInt(i+1));[indices[i],indices[j]]=[indices[j],indices[i]];}
      const sample=indices.slice(0,sampleCount).map(i=>mapped[i]);
      const cases=[];
      for(const factor of factors)for(const orientation of orientations){
        const oriented=sample.map(p=>transform(p,gridWidth,orientation));
        for(let phaseX=0;phaseX<factor;phaseX++)for(let phaseY=0;phaseY<factor;phaseY++){
          const coarse=downsample(oriented,factor,phaseX,phaseY);
          cases.push({factor,orientation,phaseX,phaseY,...metrics(oriented,coarse)});
        }
      }
      return {name:ds.name,pointCount:sourcePoints.length,uniqueGridCells:new Set(mapped.map(p=>p.x+','+p.y)).size,cases};
    }),
    interpretation:'Phase/orientation stability is a property of the chosen finite grid representation. Compare the complete phase distributions between Comb and matched random public-point controls; this is not a discrete-logarithm solver.'};
}
if(require.main===module){let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}process.stdout.write(JSON.stringify(audit(input),null,2));}
module.exports={transform,downsample,metrics,audit};
