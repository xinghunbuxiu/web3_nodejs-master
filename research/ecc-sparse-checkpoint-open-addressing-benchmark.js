'use strict';

// Experimental open-addressed exact point tables for bounded ECC MITM.
// Coordinates are stored as eight little-endian uint64 limbs (x||y).
// Hashes only select probe slots; every hit is confirmed by exact limb equality.
const { add, mul, G, P } = require('./ecc-coordinate-leakage-audit');
const { p0 } = require('../Ecc/points');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

const MASK64 = (1n << 64n) - 1n;
const LIMBS = 4;
const WORDS = 8;

function negate(point) {
  return point === null ? null : { x: point.x, y: (P - point.y) % P };
}
function subtract(a, b) { return add(a, negate(b)); }

// Reuse one scratch buffer: insert/lookup are synchronous and never retain it.
const scratchWords = new BigUint64Array(WORDS);
function toWords(point) {
  scratchWords.fill(0n);
  if (point === null) return scratchWords;
  let x = point.x, y = point.y;
  for (let i = 0; i < LIMBS; i++) {
    scratchWords[i] = x & MASK64;
    scratchWords[i + LIMBS] = y & MASK64;
    x >>= 64n;
    y >>= 64n;
  }
  return scratchWords;
}

function hashWords(words) {
  let h = 0x9e3779b97f4a7c15n;
  for (let i = 0; i < WORDS; i++) {
    h ^= words[i] + 0x9e3779b97f4a7c15n + ((h << 6n) & MASK64) + (h >> 2n);
    h &= MASK64;
    h ^= h >> 30n;
    h = (h * 0xbf58476d1ce4e5b9n) & MASK64;
    h ^= h >> 27n;
    h = (h * 0x94d049bb133111ebn) & MASK64;
    h ^= h >> 31n;
  }
  return Number(h & 0xffffffffn);
}

function sameAt(table, slot, words) {
  const offset = slot * WORDS;
  for (let i = 0; i < WORDS; i++) if (table.words[offset + i] !== words[i]) return false;
  return true;
}

function makeTable(entries) {
  let capacity = 1;
  while (capacity < entries * 2) capacity <<= 1;
  return {
    capacity,
    mask: capacity - 1,
    words: new BigUint64Array(capacity * WORDS),
    values: new Uint32Array(capacity),
    occupied: new Uint8Array(capacity),
    size: 0,
    maxProbe: 0
  };
}

function insert(table, point, value) {
  const words = toWords(point);
  let slot = hashWords(words) & table.mask;
  let probe = 0;
  while (table.occupied[slot]) {
    if (sameAt(table, slot, words)) {
      table.values[slot] = value;
      return;
    }
    slot = (slot + 1) & table.mask;
    probe++;
  }
  table.occupied[slot] = 1;
  table.words.set(words, slot * WORDS);
  table.values[slot] = value;
  table.size++;
  if (probe > table.maxProbe) table.maxProbe = probe;
}

function lookup(table, point) {
  const words = toWords(point);
  let slot = hashWords(words) & table.mask;
  let probe = 0;
  while (table.occupied[slot]) {
    if (sameAt(table, slot, words)) return { value: table.values[slot], probe };
    slot = (slot + 1) & table.mask;
    probe++;
    if (probe >= table.capacity) break;
  }
  return null;
}

function readPoint(table, slot) {
  const offset = slot * WORDS;
  let x = 0n, y = 0n;
  for (let i = LIMBS - 1; i >= 0; i--) {
    x = (x << 64n) | table.words[offset + i];
    y = (y << 64n) | table.words[offset + i + LIMBS];
  }
  if (x === 0n && y === 0n) return null;
  return { x, y };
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

function enumerate(bases, bits) {
  const count = 1 << (bases.length * bits);
  const table = makeTable(count);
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
    insert(table, point, gray);
  }
  return table;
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

const bits = Number(process.env.ECC_GAP_BITS || 6);
if (![6, 7].includes(bits)) throw new Error('ECC_GAP_BITS must be 6 or 7');
const scalar = 0x123456789abcdef123456789abcdef123456789abcdefn;
const digits = scalarDigits(scalar);
const trace = buildTrajectory(digits);
const bases = Array.from({ length: 6 }, (_, k) => mul(1n << BigInt(43 * k), G));
const bias = (1n << BigInt(bits)) - 1n;
const target = subtract(trace.points[bits - 1], mul(bias));
const expected = Array.from({ length: bits }, (_, round) => digits[42 - round]);

const before = snapshot();
const buildStarted = process.hrtime.bigint();
const left = enumerate(bases.slice(0, 3), bits);
const right = enumerate(bases.slice(3), bits);
const buildMs = Number(process.hrtime.bigint() - buildStarted) / 1e6;
const afterBuild = snapshot();

const decodeStarted = process.hrtime.bigint();
let coeffs = null;
let lookupCount = 0;
let totalProbe = 0;
let successfulLookupCount = 0;
let maxLookupProbe = 0;
for (let slot = 0; slot < left.capacity; slot++) {
  if (!left.occupied[slot]) continue;
  const needed = subtract(target, readPoint(left, slot));
  const hit = lookup(right, needed);
  lookupCount++;
  if (hit) {
    totalProbe += hit.probe;
    successfulLookupCount++;
    maxLookupProbe = Math.max(maxLookupProbe, hit.probe);
    const leftPacked = left.values[slot];
    const mask = (1 << bits) - 1;
    coeffs = [];
    for (let i = 0; i < 3; i++) coeffs.push((leftPacked >> (i * bits)) & mask);
    for (let i = 0; i < 3; i++) coeffs.push((hit.value >> (i * bits)) & mask);
    break;
  }
}
if (!coeffs) throw new Error('open-addressing MITM found no bounded solution');
const digitsOut = [];
for (let round = 0; round < bits; round++) {
  let digit = 0;
  for (let k = 0; k < 6; k++) if ((coeffs[k] >> (bits - 1 - round)) & 1) digit |= 1 << k;
  digitsOut.push(digit);
}
let replay = null;
for (const digit of digitsOut) replay = add(add(replay, replay), p0[digit]);
if (digitsOut.some((digit, i) => digit !== expected[i]) || replay === null ||
    replay.x !== trace.points[bits - 1].x || replay.y !== trace.points[bits - 1].y) {
  throw new Error('open-addressing exact endpoint verification failed');
}
const decodeMs = Number(process.hrtime.bigint() - decodeStarted) / 1e6;

process.stdout.write(JSON.stringify({
  benchmark: 'ecc-sparse-checkpoint-open-addressing',
  gapLength: bits,
  entriesPerHalf: left.size,
  tableCapacityPerHalf: left.capacity,
  loadFactor: Number((left.size / left.capacity).toFixed(4)),
  exactEndpointVerification: true,
  leftBuildPlusRightBuildMs: Number(buildMs.toFixed(2)),
  decodeScanMs: Number(decodeMs.toFixed(2)),
  totalMs: Number((buildMs + decodeMs).toFixed(2)),
  memoryBefore: before,
  memoryAfterBuildAndDecode: snapshot(),
  memoryAfterBuild: afterBuild,
  rssDeltaMiB: Number((afterBuild.rssMiB - before.rssMiB).toFixed(2)),
  heapDeltaMiB: Number((afterBuild.heapUsedMiB - before.heapUsedMiB).toFixed(2)),
  leftMaxInsertProbe: left.maxProbe,
  rightMaxInsertProbe: right.maxProbe,
  lookupCount,
  successfulLookupCount,
  meanSuccessfulLookupProbe: successfulLookupCount ? Number((totalProbe / successfulLookupCount).toFixed(2)) : null,
  maxSuccessfulLookupProbe: maxLookupProbe,
  storage: 'BigUint64Array exact affine coordinates x||y; Uint32Array packed coefficient value; Uint8Array occupancy; linear probing; exact eight-limb equality on every candidate hit; one reused scratch coordinate buffer avoids per-operation typed-array allocation',
  note: 'Experimental open-addressed storage. Hash collisions are resolved by exact coordinate comparison. Infinity is encoded as all-zero coordinates and distinguished by occupancy. This does not change the bounded MITM candidate count or production decoder limit.'
}, null, 2) + '\n');
