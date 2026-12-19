'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');

// E: y^2 = x^3 + 3x + 2 over F_1009.
// G=(921,902) has prime order 337 (verified by [337]G=O and G!=O).
const curve = { p: 1009, a: 3, b: 2 };
const G = { x: 921, y: 902 };
const n = 337;
let ops;

function reset() { ops = 0; }
function mod(x) { return ((x % curve.p) + curve.p) % curve.p; }
function inv(x) {
  let a = mod(x), b = curve.p, u = 1, v = 0;
  while (b) { const q = Math.floor(a / b); [a, b] = [b, a - q * b]; [u, v] = [v, u - q * v]; }
  if (a !== 1) throw new Error('non-invertible field element');
  return mod(u);
}
function add(P, Q) {
  ops++;
  if (P === null) return Q;
  if (Q === null) return P;
  if (P.x === Q.x && mod(P.y + Q.y) === 0) return null;
  const slope = P.x === Q.x
    ? mod((3 * P.x * P.x + curve.a) * inv(2 * P.y))
    : mod((Q.y - P.y) * inv(Q.x - P.x));
  const x = mod(slope * slope - P.x - Q.x);
  return { x, y: mod(slope * (P.x - x) - P.y) };
}
function neg(P) { return P === null ? null : { x: P.x, y: mod(-P.y) }; }
function mul(k, P = G) {
  let R = null, A = P;
  while (k > 0) { if (k & 1) R = add(R, A); k = Math.floor(k / 2); if (k) A = add(A, A); }
  return R;
}
function key(P) { return P === null ? 'O' : P.x + ':' + P.y; }
function same(P, Q) { return key(P) === key(Q); }
function finish(k, Q, memoryEntries) {
  const candidate = Number.isInteger(k) && k >= 0 && k < n;
  assert.ok(candidate, 'candidate scalar is in subgroup range');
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
  for (let j = 0; j < m; j++) { if (!baby.has(key(P))) baby.set(key(P), j); P = add(P, G); }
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
    for (let step = 0; step < 5000; step++) {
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
      const partition = P === null ? 0 : P.x % 3;
      if (partition === 0) { P = add(P, G); a = modOrder(a + 1); }
      else if (partition === 1) { P = add(P, P); a = modOrder(2 * a); b = modOrder(2 * b); }
      else { P = add(P, Q); b = modOrder(b + 1); }
    }
    peak = Math.max(peak, seen.size);
  }
  throw new Error('Pollard-rho restart limit reached');
}
function modOrder(x) { return ((x % n) + n) % n; }
function invOrder(x) {
  let a = modOrder(x), b = n, u = 1, v = 0;
  while (b) { const q = Math.floor(a / b); [a, b] = [b, a - q * b]; [u, v] = [v, u - q * v]; }
  if (a !== 1) throw new Error('non-invertible subgroup scalar');
  return modOrder(u);
}

// 3 base-8 limbs: k = d0 + 8*d1 + 64*d2, each digit in [0,7].
function mitm(Q) {
  reset();
  const basis = [G, mul(8), mul(64)];
  const left = new Map();
  for (let d1 = 0; d1 < 8; d1++) {
    let p1 = mul(d1, basis[1]);
    for (let d0 = 0; d0 < 8; d0++) {
      const point = add(p1, mul(d0, basis[0]));
      const scalar = d0 + 8 * d1;
      if (!left.has(key(point))) left.set(key(point), scalar);
    }
  }
  let peak = left.size;
  for (let d2 = 0; d2 < 8; d2++) {
    const residual = add(Q, neg(mul(d2, basis[2])));
    const low = left.get(key(residual));
    if (low !== undefined) return finish(low + 64 * d2, Q, peak);
  }
  throw new Error('MITM failed');
}

test('larger prime-order toy subgroup: public-key-only solver scaling and memory audit', () => {
  assert.ok(same(mul(n), null), '[337]G is the identity');
  assert.ok(!same(G, null), 'G is not the identity');
  const scalars = [1, 2, 3, 7, 15, 31, 63, 64, 65, 127, 128, 129, 191, 255, 256, 300, 333, 336];
  const rows = [];
  for (const secret of scalars) {
    // Public-key construction is outside each solver's operation counter.
    reset();
    const Q = mul(secret);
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
    summary[name] = {
      cases: group.length,
      successRate: group.filter(row => row.scalar !== undefined).length / group.length,
      meanGroupOps: group.reduce((sum, row) => sum + row.groupOps, 0) / group.length,
      maxMemoryEntries: Math.max(...group.map(row => row.memoryEntries))
    };
  }
  console.log('LARGER_TOY_DLP_AUDIT=' + JSON.stringify({ curve, subgroupOrder: n, sampleCount: scalars.length, summary }));
  assert.deepEqual(Object.values(summary).map(row => row.successRate), [1, 1, 1, 1]);
});
