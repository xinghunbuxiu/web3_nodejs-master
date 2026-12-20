'use strict';

// Multi-scale coordinate audit for real secp256k1 group-addition trajectories.
// Each path is a 43-round scalar decomposition: R_i = R_(i-1) + (d_i*2^i)G.
// This is an ECC-generated analogue of the source comb path, not a replay of
// the repository's historical calcPnPoints() trace (its original var14 digits
// are not persisted alongside the hard-coded endpoint).

const crypto = require('node:crypto');
const { add, mul, G, N } = require('./ecc-coordinate-leakage-audit');

const ROUNDS = 43;
const SCALE_BITS = [0, 16, 32, 48, 64, 80, 96, 112, 128, 160, 192, 224];

function makeRng(seed, domain) {
  const digest = crypto.createHash('sha256').update(String(seed) + ':' + domain).digest('hex');
  const mask = (1n << 256n) - 1n;
  let state = BigInt('0x' + digest) & mask;
  if (state === 0n) state = 1n;
  return () => {
    state ^= state << 13n; state &= mask;
    state ^= state >> 7n; state &= mask;
    state ^= state << 17n; state &= mask;
    return state;
  };
}

function buildTrajectory(digits) {
  let point = null;
  const points = [];
  let scalar = 0n;
  for (let i = 0; i < ROUNDS; i++) {
    const contribution = BigInt(digits[i]) << BigInt(i);
    scalar += contribution;
    point = add(point, mul(contribution));
    if (point) points.push(point);
  }
  if (scalar <= 0n || scalar >= N) throw new Error('trajectory scalar outside subgroup range');
  return { points, scalar };
}

function normalizedCoordinates(points, divisor, referenceSpan) {
  const xs = points.map(p => p.x / divisor);
  const ys = points.map(p => p.y / divisor);
  const minX = xs.reduce((a,b)=>a<b?a:b), minY = ys.reduce((a,b)=>a<b?a:b);
  return points.map((_,i) => [
    Number((xs[i]-minX) * divisor) / Number(referenceSpan),
    Number((ys[i]-minY) * divisor) / Number(referenceSpan)
  ]);
}

function auditPath(points) {
  const minX = points.reduce((a,p)=>p.x<a?p.x:a, points[0].x);
  const maxX = points.reduce((a,p)=>p.x>a?p.x:a, points[0].x);
  const minY = points.reduce((a,p)=>p.y<a?p.y:a, points[0].y);
  const maxY = points.reduce((a,p)=>p.y>a?p.y:a, points[0].y);
  const span = [maxX-minX,maxY-minY].reduce((a,b)=>a>b?a:b);
  if (span === 0n) throw new Error('degenerate trajectory');
  const base = normalizedCoordinates(points, 1n, span);
  const scales = SCALE_BITS.map(bits => {
    const divisor = 1n << BigInt(bits);
    const quantized = normalizedCoordinates(points, divisor, span);
    let sumSq = 0, maxError = 0;
    for (let i=0;i<base.length;i++) {
      const e = Math.hypot(base[i][0]-quantized[i][0],base[i][1]-quantized[i][1]);
      sumSq += e*e;
      if(e>maxError)maxError=e;
    }
    const collapsedPoints = new Set(points.map(p => (p.x/divisor).toString()+':'+(p.y/divisor).toString())).size;
    return {
      divisorBits: bits,
      rmsNormalizedPointError: Math.sqrt(sumSq/base.length),
      maxNormalizedPointError: maxError,
      uniqueQuantizedPoints: collapsedPoints,
      pointCount: points.length,
      quantizationBoundInScaledCoordinateUnits: Math.SQRT2
    };
  });
  return { pointCount: points.length, coordinateSpanBits: span.toString(2).length, scales };
}

function audit({ seed = '20261220', samples = 32 } = {}) {
  if (!Number.isInteger(samples) || samples < 4 || samples > 256) {
    throw new Error('samples must be 4..256');
  }
  const next = makeRng(seed, 'ecc-trajectory-multiscale-v1');
  const paths = [];
  for (let s=0;s<samples;s++) {
    const digits = Array.from({length:ROUNDS},()=>Number(next()%64n));
    if (digits.every(d=>d===0)) digits[0]=1;
    const trajectory = buildTrajectory(digits);
    paths.push(auditPath(trajectory.points));
  }
  const summary = SCALE_BITS.map((bits,index) => {
    const values = paths.map(p=>p.scales[index]);
    return {
      divisorBits: bits,
      meanRmsNormalizedPointError: values.reduce((a,v)=>a+v.rmsNormalizedPointError,0)/values.length,
      p95RmsNormalizedPointError: values.map(v=>v.rmsNormalizedPointError).sort((a,b)=>a-b)[Math.floor(.95*(values.length-1))],
      meanUniquePointRatio: values.reduce((a,v)=>a+v.uniqueQuantizedPoints/v.pointCount,0)/values.length
    };
  });
  return {
    curve:'secp256k1',
    seed:String(seed),
    samples,
    construction:'43 successive ECC additions of (digit_i * 2^i)G, digit_i in [0,63]',
    geometry:'one shared coordinate scale and one shared aspect ratio; no per-axis auto-fit',
    comparison:'normalized original coordinates versus floor-divided integer coordinates mapped back to the original coordinate unit',
    scaleSummary:summary,
    paths,
    interpretation:'Uniform real scaling preserves a polyline exactly. Integer floor division introduces bounded coordinate error, which becomes proportionally larger as the scaled path approaches the one-unit resolution. This experiment tests coordinate geometry only, not scalar recovery or an ECC group-law invariant.'
  };
}

if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\\n');
}
module.exports={ROUNDS,SCALE_BITS,buildTrajectory,audit};
