'use strict';

const crypto = require('node:crypto');
const { N, scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

const ROUNDS = 43;

function makeRng(seed, domain) {
  const digest = crypto.createHash('sha256').update(String(seed) + ':' + domain).digest('hex');
  let state = BigInt('0x' + digest) || 1n;
  const mask = (1n << 256n) - 1n;
  return () => {
    state ^= state << 13n; state &= mask;
    state ^= state >> 7n;
    state ^= state << 17n; state &= mask;
    return state;
  };
}

function normalizedPath(points) {
  const minX = points.reduce((a,p)=>p.x<a?p.x:a,points[0].x);
  const maxX = points.reduce((a,p)=>p.x>a?p.x:a,points[0].x);
  const minY = points.reduce((a,p)=>p.y<a?p.y:a,points[0].y);
  const maxY = points.reduce((a,p)=>p.y>a?p.y:a,points[0].y);
  const span = [maxX-minX,maxY-minY].reduce((a,b)=>a>b?a:b);
  if (span === 0n) throw new Error('degenerate trajectory');
  return points.map(p=>[
    Number(p.x-minX)/Number(span),
    Number(p.y-minY)/Number(span)
  ]);
}

function pairwiseMeanDistance(paths) {
  let total = 0;
  let pairs = 0;
  for (let i=0;i<paths.length;i++) {
    for (let j=i+1;j<paths.length;j++) {
      let sumSq = 0;
      for (let k=0;k<ROUNDS;k++) {
        const dx = paths[i][k][0]-paths[j][k][0];
        const dy = paths[i][k][1]-paths[j][k][1];
        sumSq += dx*dx+dy*dy;
      }
      total += Math.sqrt(sumSq/ROUNDS);
      pairs++;
    }
  }
  return total/pairs;
}

function shuffledPath(path, next) {
  const out = path.slice();
  for (let i=out.length-1;i>0;i--) {
    const j = Number(next()%BigInt(i+1));
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}

function audit({seed='20270111',samples=32,permutations=999}={}) {
  if(!Number.isInteger(samples)||samples<8||samples>128) throw new Error('samples must be 8..128');
  if(!Number.isInteger(permutations)||permutations<99||permutations>9999) throw new Error('permutations must be 99..9999');
  const nextScalar=makeRng(seed,'ecc-cross-scalar-shape-samples-v1');
  const paths=[];
  const seen=new Set();
  while(paths.length<samples){
    const scalar=nextScalar();
    if(scalar===0n||scalar>=N||seen.has(scalar.toString())) continue;
    seen.add(scalar.toString());
    const trajectory=buildTrajectory(scalarDigits(scalar));
    if(trajectory.scalar!==scalar) throw new Error('scalar reconstruction mismatch');
    paths.push(normalizedPath(trajectory.points));
  }
  const observed=pairwiseMeanDistance(paths);
  const nextPermutation=makeRng(seed,'ecc-cross-scalar-shape-permutations-v1');
  const nullStatistics=[];
  for(let p=0;p<permutations;p++){
    const shuffled=paths.map(path=>shuffledPath(path,nextPermutation));
    nullStatistics.push(pairwiseMeanDistance(shuffled));
  }
  const lowerTailCount=nullStatistics.filter(value=>value<=observed).length;
  const nullMean=nullStatistics.reduce((a,b)=>a+b,0)/nullStatistics.length;
  const sorted=nullStatistics.slice().sort((a,b)=>a-b);
  return {
    curve:'secp256k1',
    seed:String(seed),
    samples,
    orderedPointsPerPath:ROUNDS,
    pairCount:samples*(samples-1)/2,
    permutations,
    alignment:'round i is compared only with round i; each path is independently translated by its min x/y and divided by one shared max-axis span',
    allowedTransforms:'translation and one positive uniform scale only; no rotation, reflection, axis swap, nonlinear warp, or per-axis scaling',
    observedMeanPairwiseRmsDistance:observed,
    shuffledOrderNullMean:nullMean,
    shuffledOrderNullP05:sorted[Math.floor(0.05*(sorted.length-1))],
    shuffledOrderNullP95:sorted[Math.floor(0.95*(sorted.length-1))],
    lowerTailPermutationP:(lowerTailCount+1)/(permutations+1),
    interpretation:'A small lower-tail p-value would indicate that round-index alignment makes independently sampled scalar trajectories more similar than independently shuffled point order. This is a shape-alignment test only; it does not recover scalar bits or establish a discrete-log attack.'
  };
}

if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\\n');
}
module.exports={ROUNDS,normalizedPath,pairwiseMeanDistance,audit};
