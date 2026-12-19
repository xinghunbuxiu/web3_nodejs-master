'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

// E: y^2 = x^3 + x over F_800011.
// Since p=3 mod 4, #E(F_p)=p+1=800012=4*200003. G is verified to have exact prime order 200003.
const curve = { p: 800011n, a: 1n, b: 0n };
const G = { x: 645159n, y: 39812n };
const n = 200003;
let ops = 0;

function reset() { ops = 0; }
function mod(x) { return ((x % curve.p) + curve.p) % curve.p; }
function inv(x) {
  let a = mod(x), b = curve.p, u = 1n, v = 0n;
  while (b !== 0n) {
    const q = a / b;
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  if (a !== 1n) throw new Error('non-invertible field element');
  return mod(u);
}
function add(P, Q) {
  ops++;
  if (P === null) return Q;
  if (Q === null) return P;
  if (P.x === Q.x && mod(P.y + Q.y) === 0n) return null;
  const slope = P.x === Q.x
    ? mod((3n * P.x * P.x + curve.a) * inv(2n * P.y))
    : mod((Q.y - P.y) * inv(Q.x - P.x));
  const x = mod(slope * slope - P.x - Q.x);
  return { x, y: mod(slope * (P.x - x) - P.y) };
}
function neg(P) { return P === null ? null : { x: P.x, y: mod(-P.y) }; }
function mul(k, P = G) {
  let R = null, A = P;
  while (k > 0) {
    if (k % 2 === 1) R = add(R, A);
    k = Math.floor(k / 2);
    if (k) A = add(A, A);
  }
  return R;
}
function key(P) { return P === null ? 'O' : P.x.toString() + ':' + P.y.toString(); }
function same(P, Q) { return key(P) === key(Q); }
function modOrder(x) { return ((x % n) + n) % n; }
function invOrder(x) {
  let a = modOrder(x), b = n, u = 1, v = 0;
  while (b) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  if (a !== 1) throw new Error('non-invertible subgroup scalar');
  return modOrder(u);
}
function finish(k, Q, memoryEntries) {
  assert.ok(Number.isInteger(k) && k >= 0 && k < n, 'candidate scalar is in subgroup range');
  assert.ok(same(mul(k), Q), 'candidate independently verifies against public key');
  return { scalar: k, groupOps: ops, memoryEntries };
}
function exhaustive(Q) {
  reset();
  let P = null;
  for (let k = 0; k < n; k++) {
    if (same(P, Q)) return finish(k, Q, 1);
    P = add(P, G);
  }
  throw new Error('exhaustive search failed');
}
function bsgs(Q) {
  reset();
  const m = Math.ceil(Math.sqrt(n));
  const baby = new Map();
  let P = null;
  for (let j = 0; j < m; j++) {
    if (!baby.has(key(P))) baby.set(key(P), j);
    P = add(P, G);
  }
  const stride = neg(mul(m));
  let giant = Q;
  for (let i = 0; i <= m; i++) {
    const j = baby.get(key(giant));
    if (j !== undefined && i * m + j < n) return finish(i * m + j, Q, baby.size);
    giant = add(giant, stride);
  }
  throw new Error('BSGS failed');
}
function pollardRho(Q) {
  reset();
  let peak = 0;
  for (let restart = 0; restart < 100; restart++) {
    const a0 = (restart * 97 + 1) % n, b0 = (restart * 193 + 2) % n;
    let a = a0, b = b0, P = add(mul(a0), mul(b0, Q));
    const seen = new Map();
    for (let step = 0; step < 30000; step++) {
      const id = key(P), previous = seen.get(id);
      if (previous) {
        const denominator = modOrder(previous.b - b);
        if (denominator !== 0) {
          const k = modOrder((a - previous.a) * invOrder(denominator));
          peak = Math.max(peak, seen.size);
          return finish(k, Q, peak);
        }
        break;
      }
      seen.set(id, { a, b });
      const partition = P === null ? 0 : Number(P.x % 3n);
      if (partition === 0) { P = add(P, G); a = modOrder(a + 1); }
      else if (partition === 1) { P = add(P, P); a = modOrder(2 * a); b = modOrder(2 * b); }
      else { P = add(P, Q); b = modOrder(b + 1); }
    }
    peak = Math.max(peak, seen.size);
  }
  throw new Error('Pollard-rho restart limit reached');
}

// Three base-59 limbs: k=d0+59*d1+3481*d2; 59^3 > n.
function mitm(Q) {
  reset();
  const base = 59;
  const basis1 = mul(base), basis2 = mul(base * base);
  const low0 = Array.from({ length: base }, (_, i) => mul(i));
  const low1 = Array.from({ length: base }, (_, i) => mul(i, basis1));
  const high = Array.from({ length: base }, (_, i) => mul(i, basis2));
  const left = new Map();
  for (let d1 = 0; d1 < base; d1++) {
    for (let d0 = 0; d0 < base; d0++) {
      const point = add(low1[d1], low0[d0]);
      const scalar = d0 + base * d1;
      if (!left.has(key(point))) left.set(key(point), scalar);
    }
  }
  for (let d2 = 0; d2 < base; d2++) {
    const residual = add(Q, neg(high[d2]));
    const low = left.get(key(residual));
    if (low !== undefined) {
      const candidate = low + base * base * d2;
      if (candidate < n) return finish(candidate, Q, left.size);
    }
  }
  throw new Error('MITM failed');
}

test('200003-order toy prime-order subgroup: public-key-only solver scaling audit', () => {
  assert.ok(same(mul(n), null), '[200003]G is the identity');
  assert.ok(!same(G, null), 'G is not the identity');
  const boundaryScalars = [1, 2, 3, 7, 15, 31, 63, 64, 65, 127, 128, 129, 191, 255, 256, 300, 333, 336, 1023, 4095, 8191, 16383, 32767, 65535, 99999, 150000, 200002];
  let randomState = 20261220;
  function nextRandom() {
    randomState ^= randomState << 13;
    randomState ^= randomState >>> 17;
    randomState ^= randomState << 5;
    return randomState >>> 0;
  }
  const randomScalars = new Set();
  while (randomScalars.size < 64) randomScalars.add(1 + (nextRandom() % (n - 1)));
  const scalars = [...new Set([...boundaryScalars, ...randomScalars])];
  const rows = [];
  for (const secret of scalars) {
    reset();
    const Q = mul(secret); // Public-key construction is outside solver accounting.
    const results = {
      exhaustive: exhaustive(Q),
      bsgs: bsgs(Q),
      'pollard-rho-map': pollardRho(Q),
      'three-limb-mitm': mitm(Q)
    };
    for (const [name, result] of Object.entries(results)) {
      assert.equal(result.scalar, secret, name + ' recovered the wrong toy scalar');
      rows.push({ name, ...result });
    }
  }
  const summary = {};
  for (const name of ['exhaustive', 'bsgs', 'pollard-rho-map', 'three-limb-mitm']) {
    const group = rows.filter(row => row.name === name);
    const sortedOps = group.map(row => row.groupOps).sort((a, b) => a - b);
    summary[name] = {
      cases: group.length,
      successRate: group.filter(row => row.scalar !== undefined).length / group.length,
      meanGroupOps: group.reduce((sum, row) => sum + row.groupOps, 0) / group.length,
      medianGroupOps: sortedOps[Math.floor(sortedOps.length / 2)],
      p95GroupOps: sortedOps[Math.ceil(sortedOps.length * 0.95) - 1],
      maxMemoryEntries: Math.max(...group.map(row => row.memoryEntries))
    };
  }
  console.log('LARGER_TOY_DLP_200003_AUDIT=' + JSON.stringify({ curve: { p: Number(curve.p), a: Number(curve.a), b: Number(curve.b) }, subgroupOrder: n, sampleCount: scalars.length, boundarySampleCount: boundaryScalars.length, deterministicRandomSampleCount: randomScalars.size, randomSeed: 20261220, summary }));
  assert.deepEqual(Object.values(summary).map(row => row.successRate), [1, 1, 1, 1]);
});
