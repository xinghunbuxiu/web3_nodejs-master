'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { scalarDigits, buildTrajectory } = require('../research/ecc-trajectory-scale-audit');
const { decodeGap, audit } = require('../research/ecc-sparse-checkpoint-audit');

test('bounded MITM recovers short exact Comb gaps from endpoint checkpoints', () => {
  const scalar = 0x123456789abcdef123456789abcdefn;
  const digits = scalarDigits(scalar);
  const trace = buildTrajectory(digits);
  for (const length of [1, 2, 3, 4, 5, 6]) {
    const result = decodeGap(null, trace.points[length - 1], length);
    assert.equal(result.digits.length, length);
    assert.equal(result.verified, true);
    assert.deepEqual(result.digits, Array.from({ length }, (_, i) => digits[42 - i]));
  }
});

test('sparse checkpoint audit reconstructs all digits for several checkpoint strides', () => {
  const scalar = (1n << 255n) + 123456789n;
  for (const checkpointStride of [1, 2, 3, 4, 5, 6]) {
    const result = audit({ seedScalar: scalar.toString(), checkpointStride });
    assert.equal(result.allDigitsMatch, true);
    assert.equal(result.scalarRecoveredFromTrace, true);
    assert.equal(result.finalCheckpointDerivedFromPublicKey, true);
    assert.equal(result.finalPublicPointVerified, true);
  }
});

test('sparse checkpoint audit rejects invalid inputs', () => {
  assert.throws(() => audit({ seedScalar: '0' }), /\\[1,N-1\\]/);
  assert.throws(() => audit({ checkpointStride: 7 }), /1\\.\\.6/);
  assert.throws(() => decodeGap(null, null, 7), /1\\.\\.6/);
});
