'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { N } = require('../research/ecc-trajectory-scale-audit');
const { scalarDigits, buildTrajectory } = require('../research/ecc-trajectory-scale-audit');
const { recoverFromFullTrace } = require('../research/ecc-round-transition-audit');

test('all 43 exact intermediate points reveal all Comb digits and reconstruct the scalar', () => {
  const scalars = [1n, 2n, 0x123456789abcdefn, (1n << 255n) + 123456789n, N - 1n];
  for (const scalar of scalars) {
    const trace = buildTrajectory(scalarDigits(scalar));
    const recovered = recoverFromFullTrace(trace.points);
    assert.equal(recovered.scalar, scalar);
    assert.equal(recovered.roundDigits.length, 43);
    assert.equal(recovered.rowDigits.length, 43);
  }
});

test('transition recovery rejects a corrupted intermediate point', () => {
  const scalar = 0x123456789abcdefn;
  const trace = buildTrajectory(scalarDigits(scalar));
  const corrupted = trace.points.slice();
  corrupted[17] = { x: (corrupted[17].x + 1n) % require('../research/ecc-coordinate-leakage-audit').P, y: corrupted[17].y };
  assert.throws(() => recoverFromFullTrace(corrupted), /not one of the 64/);
});
