'use strict';

// Experimental gap-6 decoder layout: keep affine coordinates in packed
// BigUint64Array limbs and store only a numeric row index in the left Map.
// Both halves use a packed BigInt coordinate key; point coordinates remain compact typed arrays on the left.
const { add, mul, G, P } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

const MASK64 = (1n << 64n) - 1n;
const LIMBS = 4;

function negate(point) {
  return point === null ? null : { x: point.x, y: (P - point.y) % P };
}
function subtract(a, b) { return add(a, negate(b)); }
// A fixed-width 512-bit BigInt key avoids allocating two hexadecimal strings
// and a separator for every affine point. Infinity has a dedicated 513th-bit tag.
const INFINITY_KEY = 1n << 512n;
function key(point) {
  return point === null ? INFINITY_KEY : (point.x << 256n) | point.y;
}

function makeBitSteps(bases, bits) {
  const steps = [];
  for (const base of bases) {
    let step = base;
    for (let bit = 0; bit < bits; bit++) {
      steps.push(step);
      if (bit + 1 < bits) step = add(step, step);
    }
  }
  return steps;
}

function writeLimbs(target, offset, value) {
  for (let limb = 0; limb < LIMBS; limb++) {
    target[offset + limb] = value & MASK64;
    value >>= 64n;
  }
}
function readLimbs(source, offset) {
  let value = 0n;
  for (let limb = LIMBS - 1; limb >= 0; limb--) {
    value = (value << 64n) | source[offset + limb];
  }
  return value;
}

function enumerateLeftCompact(bases, bits) {
  const count = 1 << (bases.length * bits);
  const map = new Map();
  const xWords = new BigUint64Array(count * LIMBS);
  const yWords = new BigUint64Array(count * LIMBS);
  const packed = new Uint32Array(count);
  const infinity = new Uint8Array(count);
  const steps = makeBitSteps(bases, bits);
  const negative = steps.map(negate);
  let point = null;
  let previousGray = 0;
  for (let index = 0; index < count; index++) {
    const gray = index ^ (index >> 1);
    if (index > 0) {
      const changed = gray ^ previousGray;
      const bit = 31 - Math.clz32(changed);
      point = add(point, (gray & changed) !== 0 ? steps[bit] : negative[bit]);
    }
    previousGray = gray;
    map.set(key(point), index);
    packed[index] = gray;
    if (point === null) {
      infinity[index] = 1;
    } else {
      writeLimbs(xWords, index * LIMBS, point.x);
      writeLimbs(yWords, index * LIMBS, point.y);
    }
  }
  return { map, xWords, yWords, packed, infinity, size: count };
}

function enumerateRight(bases, bits) {
  const count = 1 << (bases.length * bits);
  const map = new Map();
  const steps = makeBitSteps(bases, bits);
  const negative = steps.map(negate);
  let point = null;
  let previousGray = 0;
  for (let index = 0; index < count; index++) {
    const gray = index ^ (index >> 1);
    if (index > 0) {
      const changed = gray ^ previousGray;
      const bit = 31 - Math.clz32(changed);
      point = add(point, (gray & changed) !== 0 ? steps[bit] : negative[bit]);
    }
    previousGray = gray;
    map.set(key(point), gray);
  }
  return map;
}

function decodeWithCompactLeft(target, left, right, bits) {
  const mask = (1 << bits) - 1;
  for (const [leftKey, index] of left.map) {
    const leftPoint = left.infinity[index]
      ? null
      : {
          x: readLimbs(left.xWords, index * LIMBS),
          y: readLimbs(left.yWords, index * LIMBS)
        };
    const needed = subtract(target, leftPoint);
    const hitPacked = right.get(key(needed));
    if (hitPacked !== undefined) {
      const leftPacked = left.packed[index];
      const coeffs = [];
      for (let i = 0; i < 3; i++) coeffs.push((leftPacked >> (i * bits)) & mask);
      for (let i = 0; i < 3; i++) coeffs.push((hitPacked >> (i * bits)) & mask);
      return coeffs;
    }
  }
  throw new Error('no compact-layout bounded Comb-gap solution found');
}

function snapshot() {
  const m = process.memoryUsage();
  const r = process.resourceUsage();
  return {
    rssMiB: Number((m.rss / 1024 / 1024).toFixed(2)),
    heapUsedMiB: Number((m.heapUsed / 1024 / 1024).toFixed(2)),
    externalMiB: Number((m.external / 1024 / 1024).toFixed(2)),
    maxRssMiB: Number((r.maxRSS / 1024).toFixed(2))
  };
}

const scalar = 0x123456789abcdef123456789abcdef123456789abcdefn;
const digits = scalarDigits(scalar);
const trace = buildTrajectory(digits);
const bits = Number(process.env.ECC_GAP_BITS || 6);
if (![6, 7].includes(bits)) throw new Error('ECC_GAP_BITS must be 6 or 7');
const bases = Array.from({ length: 6 }, (_, k) => mul(1n << BigInt(43 * k), G));
const bias = (1n << BigInt(bits)) - 1n;
const target = subtract(trace.points[bits - 1], mul(bias));
const expected = Array.from({ length: bits }, (_, round) => digits[42 - round]);

const before = snapshot();
const buildStarted = process.hrtime.bigint();
const left = enumerateLeftCompact(bases.slice(0, 3), bits);
const right = enumerateRight(bases.slice(3), bits);
const buildMs = Number(process.hrtime.bigint() - buildStarted) / 1e6;
const afterBuild = snapshot();

const decodeStarted = process.hrtime.bigint();
const coeffs = decodeWithCompactLeft(target, left, right, bits);
const decodeMs = Number(process.hrtime.bigint() - decodeStarted) / 1e6;
const digitsOut = [];
for (let round = 0; round < bits; round++) {
  let digit = 0;
  for (let k = 0; k < 6; k++) {
    if ((coeffs[k] >> (bits - 1 - round)) & 1) digit |= 1 << k;
  }
  digitsOut.push(digit);
}
let replay = null;
for (const digit of digitsOut) replay = add(add(replay, replay), p0[digit]);
if (digitsOut.some((digit, i) => digit !== expected[i]) || key(replay) !== key(trace.points[bits - 1])) {
  throw new Error('compact-layout gap-6 endpoint verification failed');
}

process.stdout.write(JSON.stringify({
  benchmark: `ecc-sparse-checkpoint-gap${bits}-compact-left-layout`,
  gapLength: bits,
  entriesPerHalf: left.size,
  exactEndpointVerification: true,
  leftBuildPlusRightBuildMs: Number(buildMs.toFixed(2)),
  decodeScanMs: Number(decodeMs.toFixed(2)),
  totalMs: Number((buildMs + decodeMs).toFixed(2)),
  memoryBefore: before,
  memoryAfterBuildAndDecode: snapshot(),
  memoryAfterBuild: afterBuild,
  rssDeltaMiB: Number((afterBuild.rssMiB - before.rssMiB).toFixed(2)),
  heapDeltaMiB: Number((afterBuild.heapUsedMiB - before.heapUsedMiB).toFixed(2)),
  leftCoordinateStorage: 'BigUint64Array: 4 little-endian 64-bit limbs per x and y coordinate; Map values are numeric indices',\n  mapKeyStorage: 'single 512-bit BigInt for affine x||y; infinity uses bit 512; used by both left and right Maps',
  note: 'Experimental alternate storage layout; one CI run is not a statistical comparison. Both Maps use packed BigInt coordinate keys to avoid hexadecimal string allocation. Gap 7 is an isolated capacity experiment and does not change the production decoder limit.'
}, null, 2) + '\\n');
