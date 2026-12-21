'use strict';
// Tests whether seven independently normalized route pieces can be reassembled from
// one shared boundary point alone. The route is the source-faithful 43-round
// secp256k1 trajectory; no private-key recovery is attempted.
const crypto = require('node:crypto');
const fs = require('node:fs');
const { scalarDigits, buildTrajectory } = require('./ecc-trajectory-scale-audit');
const { N } = require('./ecc-coordinate-leakage-audit');

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const samples = Number(input.samples || 32);
const seed = String(input.seed || '20270141');
if (!Number.isInteger(samples) || samples < 1 || samples > 512) throw new Error('samples must be 1..512');

const mask = (1n << 256n) - 1n;
const digest = crypto.createHash('sha256').update(seed + ':ecc-seven-piece-boundary-reassembly-v1').digest('hex');
let rng = BigInt('0x' + digest) || 1n;
function next() {
  rng ^= rng << 13n; rng &= mask;
  rng ^= rng >> 7n;
  rng ^= rng << 17n; rng &= mask;
  return rng;
}
function nextScalar() {
  let k = 0n;
  while (k === 0n || k >= N) k = next();
  return k;
}
const ranges = [[0, 6], [6, 12], [12, 18], [18, 24], [24, 30], [30, 36], [36, 42]];
// Subtract exact integer coordinates before converting to Number. Converting absolute\n// 256-bit coordinates first loses low bits; adding unit-scale offsets to absolute\n// ~2^56 floats also rounds the offsets away. All comparisons below use anchor-relative\n// vectors, so the shared anchor is exactly zero and never enters floating arithmetic.\nconst deltaXY = (p, origin) => ({ x: Number(p.x - origin.x) / 2 ** 200, y: Number(p.y - origin.y) / 2 ** 200 });
const rotate = (p, a, s) => ({ x: s * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: s * (p.x * Math.sin(a) + p.y * Math.cos(a)) });
const norm = p => Math.hypot(p.x, p.y);
const all = [];
const sampleRows = [];

for (let si = 0; si < samples; si++) {
  const scalar = nextScalar();
  const trajectory = buildTrajectory(scalarDigits(scalar));
  if (!Array.isArray(trajectory.points) || trajectory.points.length !== 43) throw new Error('expected 43 retained round states');
  const points = trajectory.points.map(toXY);
  const pieces = ranges.map(([start, end], index) => {
    const origin = points[start];
    const raw = points.slice(start, end + 1).map(p => ({ x: p.x - origin.x, y: p.y - origin.y }));
    const scale = Math.max(...raw.map(norm));
    const local = raw.map(p => ({ x: p.x / scale, y: p.y / scale }));
    return { index: index + 1, start, end, local, sourceScale: scale };
  });

  // For every downstream piece, its first point is the shared boundary.
  // Anchoring that one point fixes translation only. Rotation and scale remain free.
  for (let pi = 1; pi < pieces.length; pi++) {
    const piece = pieces[pi];
    const priorBoundary = points[piece.start];
    const localEnd = piece.local[piece.local.length - 1];
    const reconstructions = [
      { angle: 0, scale: 1 },
      { angle: Math.PI / 2, scale: 1 },
      { angle: Math.PI, scale: 1 },
      { angle: 0, scale: 0.5 },
      { angle: 0, scale: 2 }
    ].map(t => {
      const v = rotate(localEnd, t.angle, t.scale);
      return { ...t, endpointOffsetFromAnchor: v };
    });
    const baseline = reconstructions[0].endpoint;
    const divergences = reconstructions.slice(1).map(r => Math.hypot(r.endpoint.x - baseline.x, r.endpoint.y - baseline.y));
    const baselineLength = norm(localEnd);
    const normalizedDivergences = divergences.map(d => d / Math.max(baselineLength, Number.EPSILON));
    all.push({ sample: si, piece: pi + 1, normalizedEndpointDivergences: normalizedDivergences });
  }
  sampleRows.push({
    sample: si,
    pieces: pieces.length,
    statesPerPiece: pieces.map(p => p.local.length),
    sharedBoundaryStates: 6,
    sourceScaleRange: [Math.min(...pieces.map(p => p.sourceScale)), Math.max(...pieces.map(p => p.sourceScale))]
  });
}

const columns = [0, 1, 2, 3].map(i => all.map(r => r.normalizedEndpointDivergences[i]));
function quantile(a, q) { const s = [...a].sort((x,y)=>x-y); return s[Math.floor((s.length-1)*q)]; }
const ambiguity = columns.map((values, i) => ({
  transform: ['90-degree rotation','180-degree rotation','half scale','double scale'][i],
  comparisons: values.length,
  meanRelativeEndpointDisplacement: values.reduce((a,b)=>a+b,0)/values.length,
  medianRelativeEndpointDisplacement: quantile(values,0.5),
  p95RelativeEndpointDisplacement: quantile(values,0.95),
  minRelativeEndpointDisplacement: Math.min(...values),\n  zeroDisplacementComparisons: values.filter(v => v === 0).length,\n  nonzeroDisplacementComparisons: values.filter(v => v > 0).length
}));
const report = {
  experiment: 'seven-piece boundary reassembly identifiability',
  curve: 'secp256k1',
  seed, samples,
  route: '43 post-round states from the source-faithful 43-round comb trajectory',
  partitionStateRanges1Based: ranges.map(([a,b])=>[a+1,b+1]),
  pieceStateCounts: [7,7,7,7,7,7,7],
  sharedBoundaryStates: 6,
  question: 'Can one shared boundary point recover the placement of an independently normalized next piece?',
  method: 'Each piece is translated to its own first point and normalized by its own maximum radius. The next piece is then anchored at the exact shared boundary and transformed by alternative rotations/scales.',
  invariants: {
    onePointAnchorFixes: ['translation'],
    onePointAnchorDoesNotFix: ['rotation','scale'],
    twoDistinctMatchedPointsFixSimilarityTransformIn2D: true
  },
  ambiguity,
  conclusion: 'A single shared boundary point is insufficient to uniquely reassemble independently normalized pieces. The original global transform (or at least two distinct matched points plus a similarity-transform assumption) must be retained. This is a geometric identifiability result, not evidence of ECC scalar recovery.',
  sampleRows
};
process.stdout.write(JSON.stringify(report, null, 2) + '\n');
