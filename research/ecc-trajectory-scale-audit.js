'use strict';

// Multi-scale audit of a real secp256k1 width-6, 43-column comb trajectory.
// A scalar is decomposed into interleaved bits at positions i + 43*k.
// Each column's 6-bit digit selects the sum of the six comb basis points.

const crypto = require('node:crypto');
const { add, mul, G, N } = require('./ecc-coordinate-leakage-audit');

const ROUNDS = 43;
const WIDTH = 6;
const SCALE_BITS = [0, 16, 32, 48, 64, 80, 96, 112, 128, 160, 192, 224];
const LOOKUP = Array.from({length: 64}, (_, digit) => {
  let scalar = 0n;
  for (let k = 0; k < WIDTH; k++) {
    if ((digit >> k) & 1) scalar += 1n << BigInt(ROUNDS * k);
  }
  return scalar;
});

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

function scalarDigits(scalar) {
  const digits = [];
  for (let i = 0; i < ROUNDS; i++) {
    let digit = 0;
    for (let k = 0; k < WIDTH; k++) {
      if ((scalar >> BigInt(i + ROUNDS * k)) & 1n) digit |= 1 << k;
    }
    digits.push(digit);
  }
  return digits;
}

function buildTrajectory(digits) {
  if (!Array.isArray(digits) || digits.length !== ROUNDS ||
      digits.some(d => !Number.isInteger(d) || d < 0 || d >= 64)) {
    throw new Error('digits must contain 43 integers in [0,63]');
  }
  let point = null;
  const points = [];
  let scalar = 0n;
  for (let i = 0; i < ROUNDS; i++) {
    const contribution = LOOKUP[digits[i]] << BigInt(i);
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
  const next = makeRng(seed, 'ecc-trajectory-multiscale-v2');
  const paths = [];
  for (let s=0;s<samples;s++) {
    let scalar = 0n;
    while (scalar === 0n || scalar >= N) scalar = next();
    const trajectory = buildTrajectory(scalarDigits(scalar));
    if (trajectory.scalar !== scalar) throw new Error('comb scalar reconstruction mismatch');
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
    construction:'43-column width-6 comb; digit_i selects sum of basis points 2^(43k)G, then contribution is doubled i times',
    scalarValidation:'each generated 256-bit scalar is reconstructed exactly from its 43 interleaved 6-bit digits and checked against n',
    geometry:'one shared coordinate scale and one shared aspect ratio; no per-axis auto-fit',
    comparison:'normalized original coordinates versus floor-divided integer coordinates mapped back to the original coordinate unit',
    scaleSummary:summary,
    paths,
    interpretation:'Uniform real scaling preserves a polyline exactly. Integer floor division introduces bounded coordinate error, which becomes proportionally larger as the scaled path approaches the one-unit resolution. This experiment tests coordinate geometry only, not scalar recovery or an ECC group-law invariant.'
  };
}

if(require.main===module){
  let input={};try{input=JSON.parse(require('node:fs').readFileSync(0,'utf8')||'{}');}catch{}
  process.stdout.write(JSON.stringify(audit(input),null,2)+'\n');
}
module.exports={ROUNDS,WIDTH,SCALE_BITS,LOOKUP,N,scalarDigits,buildTrajectory,audit};
