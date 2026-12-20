'use strict';

// Preregistered stride sweep over public point sequences Q + j*(stride*G).
// Scalar values are evaluator-only labels; feature extraction receives points only.
const crypto = require('node:crypto');
const { add, mul, G, N } = require('./ecc-coordinate-leakage-audit');
const { shapeCompactness, fit, predict, balancedAccuracy } = require('./ecc-similarity-shape-audit');

const STRIDES = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
const TARGET_BIT = 42;
const OFFSETS = 8;
// Stride points are constant across every sample and both data domains.
// Precompute once instead of repeating ten scalar multiplications per sample.
const STEP_POINTS = Object.fromEntries(STRIDES.map(stride => [stride, mul(BigInt(stride))]));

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
function shuffle(values, next) {
  const out = values.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Number(next() % BigInt(i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function makeSet(count, seed, domain) {
  const next = makeRng(seed, domain);
  const scalars = [];
  const features = Object.fromEntries(STRIDES.map(s => [s, []]));
  const labels = [];
  for (let i = 0; i < count; i++) {
    const scalar = (next() % (N - 1n)) + 1n;
    scalars.push(scalar.toString());
    labels.push(Number((scalar >> BigInt(TARGET_BIT)) & 1n));
  }
  // Compute each stride sequence from public points only. No scalar is passed
  // to the descriptor or classifier after the point sequence is generated.
  for (let i = 0; i < count; i++) {
    const q = mul(BigInt(scalars[i]));
    for (const stride of STRIDES) {
      const step = STEP_POINTS[stride];
      const points = [];
      let point = q;
      for (let j = 0; j < OFFSETS; j++) {
        points.push(point);
        point = add(point, step);
      }
      features[stride].push(shapeCompactness(points));
    }
  }
  return { features, labels };
}
function audit({ seed = '20270120', trainSamples = 2048, testSamples = 2048, permutations = 999 } = {}) {
  for (const [name, value, min, max] of [
    ['trainSamples', trainSamples, 100, 2048],
    ['testSamples', testSamples, 100, 2048],
    ['permutations', permutations, 99, 9999]
  ]) if (!Number.isInteger(value) || value < min || value > max) throw Error(name + ' must be ' + min + '..' + max);

  const train = makeSet(trainSamples, seed, 'stride-shape-training-v1');
  const test = makeSet(testSamples, seed, 'stride-shape-independent-test-v1');
  const rows = STRIDES.map(stride => {
    const model = fit(train.features[stride], train.labels);
    const predictions = predict(model, test.features[stride]);
    return { stride, predictions, balancedAccuracy: balancedAccuracy(predictions, test.labels) };
  });
  const observedBest = rows.reduce((a, b) => b.balancedAccuracy > a.balancedAccuracy ? b : a);
  const next = makeRng(seed, 'stride-shape-familywise-permutation-v1');
  let familywiseExceedances = 0;
  const perStrideExceedances = Object.fromEntries(STRIDES.map(s => [s, 0]));
  for (let k = 0; k < permutations; k++) {
    const permuted = shuffle(test.labels, next);
    let maxAccuracy = 0;
    for (const row of rows) {
      const score = balancedAccuracy(row.predictions, permuted);
      if (score > maxAccuracy) maxAccuracy = score;
      if (score >= row.balancedAccuracy - 1e-12) perStrideExceedances[row.stride]++;
    }
    if (maxAccuracy >= observedBest.balancedAccuracy - 1e-12) familywiseExceedances++;
  }
  const results = rows.map(row => ({
    stride: row.stride,
    heldOutBalancedAccuracy: row.balancedAccuracy,
    unadjustedPermutationPValue: (perStrideExceedances[row.stride] + 1) / (permutations + 1)
  }));
  return {
    curve: 'secp256k1',
    seed: String(seed),
    sequence: 'Q + j*(stride*G), j=0..7',
    target: { scalarBit: TARGET_BIT, evaluatorOnly: true },
    strides: STRIDES,
    trainingSamples: trainSamples,
    independentTestSamples: testSamples,
    classifier: 'same fixed 16-bin majority classifier for every stride',
    results,
    bestStrideByHeldOutAccuracy: observedBest.stride,
    bestHeldOutBalancedAccuracy: observedBest.balancedAccuracy,
    familywisePermutation: {
      permutations,
      exceedances: familywiseExceedances,
      pValue: (familywiseExceedances + 1) / (permutations + 1),
      method: 'max-statistic over all ten strides on each independently permuted test-label set'
    },
    interpretation: 'A stride is not evidence of a scalar shortcut unless the familywise test passes and the effect replicates on independent seed domains. This experiment predicts one bit only; it does not recover a private scalar.'
  };
}
if (require.main === module) {
  let input = {};
  try { input = JSON.parse(require('node:fs').readFileSync(0, 'utf8') || '{}'); } catch {}
  process.stdout.write(JSON.stringify(audit(input), null, 2) + '\n');
}
module.exports = { STRIDES, audit };
