'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {N,SCALE_BITS,scalarDigits,buildTrajectory,audit}=require('../research/ecc-trajectory-scale-audit');

test('source-order 43-round trajectory reconstructs and verifies a 256-bit scalar',()=>{
  const scalar=(1n<<255n)+123456789n;
  const digits=scalarDigits(scalar);
  const {points,scalar:reconstructedScalar,finalPoint,preOffsetPoint}=buildTrajectory(digits);
  assert.equal(points.length,43);
  assert.equal(reconstructedScalar,scalar);
  assert.ok(scalar<N);
  assert.ok(finalPoint);
  assert.ok(preOffsetPoint);
});

test('multi-scale audit is deterministic and uses source-faithful trajectory',()=>{
  const input={seed:'scale-test',samples:4};
  const a=audit(input),b=audit(input);
  assert.deepEqual(a,b);
  assert.deepEqual(a.scaleSummary.map(x=>x.divisorBits),SCALE_BITS);
  assert.ok(a.construction.includes('Ecc/eth.js order'));
  assert.equal(a.geometry,'one shared coordinate scale and one shared aspect ratio; no per-axis auto-fit');
  assert.ok(a.scaleSummary.every(x=>x.meanRmsNormalizedPointError>=0));
  assert.ok(a.scaleSummary.find(x=>x.divisorBits===16).meanRmsNormalizedPointError>0,
    'exact integer remainder analysis must retain sub-Number-precision quantization error');
  for (const path of a.paths) {
    const spanLowerBound = 2 ** (path.coordinateSpanBits - 1);
    for (const scale of path.scales) {
      const upperBound = Math.SQRT2 * (2 ** scale.divisorBits) / spanLowerBound;
      assert.ok(scale.maxNormalizedPointError <= upperBound * (1 + 1e-12),
        'quantization error must obey the shared-coordinate bound');
    }
  }
});

test('multi-scale audit rejects invalid sample counts',()=>{
  assert.throws(()=>audit({samples:3}),/samples/);
});
