#!/usr/bin/env node
'use strict';

// EXP-221: exact arithmetic audit of the public secp256k1 x-coordinate doubling map.
// Deterministic public test points only. This validates algebraic identities; it is
// not a discrete-log or private-key recovery procedure.

const P = (1n << 256n) - (1n << 32n) - 977n;
const G = {
  x: BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),
  y: BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8')
};
const mod = (a, m) => ((a % m) + m) % m;
function egcd(a, b) {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x, y] = egcd(b, a % b);
  return [g, y, x - (a / b) * y];
}
function inv(a, m) {
  const [g, x] = egcd(mod(a, m), m);
  if (g !== 1n) throw new Error('inverse does not exist');
  return mod(x, m);
}
function add(A, B) {
  if (!A) return B;
  if (!B) return A;
  if (A.x === B.x && mod(A.y + B.y, P) === 0n) return null;
  let slope;
  if (A.x === B.x && A.y === B.y) {
    slope = mod(3n * A.x * A.x * inv(2n * A.y, P), P);
  } else {
    slope = mod((B.y - A.y) * inv(B.x - A.x, P), P);
  }
  const x = mod(slope * slope - A.x - B.x, P);
  return { x, y: mod(slope * (A.x - x) - A.y, P) };
}
function mul(k) {
  let R = null, Q = G;
  while (k > 0n) {
    if (k & 1n) R = add(R, Q);
    Q = add(Q, Q);
    k >>= 1n;
  }
  return R;
}
function dbl(Pt) { return add(Pt, Pt); }

const seeds = Array.from({ length: 32 }, (_, i) => BigInt(321 + i));
const steps = 4096;
const failures = {
  qDecomposition: 0,
  hIntegrality: 0,
  mod4Lift: 0,
  branchRule: 0,
  rationalNextX: 0,
  nextPointState: 0
};
let checks = 0;
const branchCounts = { m0b0: 0, m0b1: 0, m1: 0, m2: 0, m3: 0 };

function stateAt(x) {
  const C = x ** 3n + 7n;
  const A = x ** 4n - 56n * x;
  const r = mod(-63n * x * inv(P, C), C);
  const q = mod(A * inv(P, 4n * C), 4n * C);
  const m = q / C;
  const b = m === 0n && P * r <= A ? 1n : 0n;
  return { A, C, r, q, m, b };
}

for (const seed of seeds) {
  let point = mul(seed);
  for (let i = 0; i < steps; i++) {
    const x = point.x;
    const { A, C, r, q, m, b } = stateAt(x);
    checks++;

    if (q !== m * C + r || m < 0n || m > 3n || r < 0n || r >= C) failures.qDecomposition++;

    const hNumerator = P * r + 63n * x;
    if (hNumerator % C !== 0n) failures.hIntegrality++;
    const h = hNumerator / C;

    if (mod(P * m + h - x, 4n) !== 0n) failures.mod4Lift++;

    const expectedB = m === 0n && P * r <= A ? 1n : 0n;
    if (b !== expectedB) failures.branchRule++;

    const t = b === 1n ? m - 4n : m;
    const numerator = x - h - P * t;
    if (numerator % 4n !== 0n) failures.rationalNextX++;
    const predictedX = mod(numerator / 4n, P);
    const actualNext = dbl(point);
    if (!actualNext || predictedX !== actualNext.x) failures.rationalNextX++;

    const nextStateFromPoint = stateAt(actualNext.x);
    const nextStateFromPredicted = stateAt(predictedX);
    if (nextStateFromPoint.m !== nextStateFromPredicted.m ||
        nextStateFromPoint.b !== nextStateFromPredicted.b ||
        nextStateFromPoint.r !== nextStateFromPredicted.r) failures.nextPointState++;

    if (m === 0n) branchCounts[b === 0n ? 'm0b0' : 'm0b1']++;
    else branchCounts['m' + m.toString()]++;

    point = actualNext;
  }
}

const totalFailures = Object.values(failures).reduce((a, b) => a + b, 0);
const report = {
  experiment: 'EXP-221',
  title: 'Exact modular-lift and public x-doubling identity audit',
  curve: 'secp256k1',
  deterministicPublicSeeds: '321..352',
  stepsPerSeed: steps,
  pointChecks: checks,
  identities: {
    qDecomposition: 'q = m*C + r, with 0 <= r < C and 0 <= m <= 3',
    hDefinition: 'h = (p*r + 63*x)/C is an integer',
    mod4Lift: 'p*m + h = x (mod 4)',
    exactBranch: 'b = 1 iff m = 0 and p*r <= A',
    exactNextX: 'x_next = (x - h - p*t)/4 mod p; t=m-4 when b=1, otherwise t=m'
  },
  branchCounts,
  failures,
  totalFailures,
  interpretation: 'Zero failures validate these identities on the tested public points; this is a finite computational audit, not a proof of the identities for all curve points.'
};
console.log(JSON.stringify(report, null, 2));
if (totalFailures !== 0) process.exit(1);
