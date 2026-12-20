'use strict';

// Source-faithful multi-scale audit of Ecc/eth.js multiplyPositive:
// 43 rounds of R <- 2R + p0[secretIndex], followed by p0[64] offset.
// This preserves the original round order and the lookup table's +G bias.

const crypto = require('node:crypto');
const { add, mul, N } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');

const ROUNDS = 43;
const WIDTH = 6;
const SCALE_BITS = [0, 16, 32, 48, 64, 80, 96, 112, 128, 160, 192, 224];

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
  for (let row = 0; row < ROUNDS; row++) {
    let digit = 0;
    for (let column = 0; column < WIDTH; column++) {
      if ((scalar >> BigInt(row + ROUNDS * column)) & 1n) digit |= 1 << column;
    }
    digits.push(digit);
  }
  return digits;
}

function pointEqual(a, b) {
  return a === null || b === null ? a === b : a.x === b.x && a.y === b.y;
}

function buildTrajectory(digits) {
  if (!Array.isArray(digits) || digits.length !== ROUNDS ||
      digits.some(d => !Number.isInteger(d) || d < 0 || d >= 64)) {
    throw new Error('digits must contain 43 integers in [0,63]');
  }
  let point = null;
  const points = [];
  let scalar = 0n;
  for (let round = 0; round < ROUNDS; round++) {
    const row = ROUNDS - 1 - round;
    const digit = digits[row];
    for (let column = 0; column < WIDTH; column++) {
      if ((digit >> column) & 1) scalar += 1n << BigInt(row + ROUNDS * column);
    }
    point = add(point, point);
    point = add(point, p0[digit]);
    points.push(point);
  }
  if (scalar <= 0n || scalar >= N) throw new Error('trajectory scalar outside subgroup range');
  const finalPoint = add(point, p0[64]);
  if (!pointEqual(finalPoint, mul(scalar))) throw new Error('source-faithful comb result mismatch');
  return { points, scalar, preOffsetPoint: point, finalPoint };
}

function auditPath(points) {
  const minX = points.reduce((a,p)=>p.x<a?p.x:a, points[0].x);
  const maxX = points.reduce((a,p)=>p.x>a?p.x:a, points[0].x);
  const minY = points.reduce((a,p)=>p.y<a?p.y:a, points[0].y);
  const maxY = points.reduce((a,p)=>p.y>a?p.y:a, points[0].y);
  const span = [maxX-minX,maxY-minY].reduce((a,b)=>a>b?a:b);
  if (span === 0n) throw new Error('degenerate trajectory');
  const scales = SCALE_BITS.map(bits => {
    const divisor = 1n << BigInt(bits);
    const minRemainderX = minX % divisor;
    const minRemainderY = minY % divisor;
    let sumSq = 0, maxError = 0;
    for (const point of points) {
      // Exact difference between original and floor-quantized coordinates.
      // Compute the small integer remainder difference before converting to Number;
      // subtracting two nearly equal normalized floats would erase low-scale errors.
      const dx = (point.x % divisor) - minRemainderX;
      const dy = (point.y % divisor) - minRemainderY;
      const e = Math.hypot(Number(dx) / Number(span), Number(dy) / Number(span));
      sumSq += e*e;
      if(e>maxError)maxError=e;
    }
    const collapsedPoints = new Set(points.map(p => (p.x/divisor).toString()+':'+(p.y/divisor).toString())).size;
    return {
      divisorBits: bits,
      rmsNormalizedPointError: Math.sqrt(sumSq/points.length),
      maxNormalizedPointError: maxError,
      uniqueQuantizedPoints: collapsedPoints,
      pointCount: points.length,
      quantizationBoundInScaledCoordinateUnits: Math.SQRT2
    };
  });
  return { pointCount: points.length, coordinateSpanBits: span.toString(2).length, scales };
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
  const next = makeRng(seed, 'ecc-source-trajectory-multiscale-v3');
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
    construction:'exact Ecc/eth.js order: 43 rounds R <- 2R + p0[digit], then add p0[64] offset; each intermediate R is retained',
    scalarValidation:'all 43 interleaved six-bit digits are reconstructed and the offset-adjusted final point is checked against independent scalar multiplication',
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
module.exports={ROUNDS,WIDTH,SCALE_BITS,N,scalarDigits,buildTrajectory,audit};
