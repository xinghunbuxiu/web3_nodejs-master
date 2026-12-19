'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { STRIDES, audit } = require('../research/ecc-stride-shape-audit');

test('stride sweep uses a fixed preregistered stride family', () => {
  assert.deepEqual(STRIDES, [1, 2, 3, 5, 8, 13, 21, 34, 55, 89]);
});
test('stride sweep is deterministic and reports familywise correction', () => {
  const input = { seed: 'stride-test', trainSamples: 100, testSamples: 100, permutations: 99 };
  const a = audit(input);
  const b = audit(input);
  assert.deepEqual(a, b);
  assert.equal(a.results.length, STRIDES.length);
  assert.equal(a.independentTestSamples, 100);
  assert.ok(a.results.every(row => row.heldOutBalancedAccuracy >= 0 && row.heldOutBalancedAccuracy <= 1));
  assert.ok(a.familywisePermutation.pValue > 0 && a.familywisePermutation.pValue <= 1);
  assert.ok(a.interpretation.includes('does not recover a private scalar'));
});
test('stride sweep rejects invalid workload sizes', () => {
  assert.throws(() => audit({ trainSamples: 99 }), /trainSamples/);
  assert.throws(() => audit({ testSamples: 2049 }), /testSamples/);
  assert.throws(() => audit({ permutations: 10 }), /permutations/);
});
