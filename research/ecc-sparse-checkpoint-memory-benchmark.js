'use strict';

// Measure the existing six-round bounded MITM decoder without changing its algorithm.
// This benchmark uses a synthetic exact internal trace; it does not target a real key.
const { decodeGap } = require('./ecc-sparse-checkpoint-audit');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');

const scalar = 0x123456789abcdef123456789abcdef123456789abcdefn;
const digits = scalarDigits(scalar);
const trace = buildTrajectory(digits);
const gapLength = 6;
const start = null;
const end = trace.points[gapLength - 1];
const expected = Array.from({ length: gapLength }, (_, round) => digits[42 - round]);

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

const before = snapshot();
const started = process.hrtime.bigint();
const cold = decodeGap(start, end, gapLength);
const coldMs = Number(process.hrtime.bigint() - started) / 1e6;
const afterCold = snapshot();

const warmStarted = process.hrtime.bigint();
const warm = decodeGap(start, end, gapLength);
const warmMs = Number(process.hrtime.bigint() - warmStarted) / 1e6;
const afterWarm = snapshot();

if (!cold.verified || !warm.verified ||
    cold.digits.some((digit, i) => digit !== expected[i]) ||
    warm.digits.some((digit, i) => digit !== expected[i])) {
  throw new Error('gap-6 benchmark reconstruction verification failed');
}

process.stdout.write(JSON.stringify({
  benchmark: 'ecc-sparse-checkpoint-gap6-memory',
  curve: 'secp256k1',
  gapLength,
  entriesPerHalf: cold.candidateEntriesPerHalf,
  expectedEntriesPerHalf: 262144,
  exactEndpointVerification: true,
  coldBuildAndDecodeMs: Number(coldMs.toFixed(2)),
  warmDecodeMs: Number(warmMs.toFixed(2)),
  memoryBefore: before,
  memoryAfterCold: afterCold,
  memoryAfterWarm: afterWarm,
  coldRssDeltaMiB: Number((afterCold.rssMiB - before.rssMiB).toFixed(2)),
  coldHeapDeltaMiB: Number((afterCold.heapUsedMiB - before.heapUsedMiB).toFixed(2)),
  note: 'RSS and V8 heap are process-level measurements. maxRSS is the OS-reported process peak; CI runner baseline and Node version affect values. One run is a capacity baseline, not a statistical performance claim.'
}, null, 2) + '\\n');
