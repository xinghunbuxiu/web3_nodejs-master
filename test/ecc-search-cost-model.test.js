'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {analyze,ceilSqrt,ceilLog2}=require('../research/ecc-search-cost-model');

test('ceilSqrt returns the exact ceiling for boundary values',()=>{
  assert.equal(ceilSqrt(0n),0n);
  assert.equal(ceilSqrt(1n),1n);
  assert.equal(ceilSqrt(2n),2n);
  assert.equal(ceilSqrt(9n),3n);
  assert.equal(ceilSqrt(10n),4n);
});
test('ceilLog2 handles powers of two and adjacent values',()=>{\n  assert.equal(ceilLog2(1n),0);\n  assert.equal(ceilLog2(8n),3);\n  assert.equal(ceilLog2(9n),4);\n});\ntest('balanced six-limb split is 129 bits versus 128-bit BSGS table',()=>{
  const result=analyze();
  assert.equal(result.curve,'secp256k1');
  assert.deepEqual(result.limbWidths,[43,43,43,43,43,41]);
  assert.equal(result.bestLimbMitmDominantExponent,129);
  assert.equal(result.limbMitmSplits[0].leftBits,129);
  assert.equal(result.limbMitmSplits[0].rightBits,127);
  assert.equal(result.genericBsgs.exponentCeilLog2,128);
  assert.match(result.comparison,/higher idealized table exponent/);
});
test('custom toy dimensions are accepted without changing the model',()=>{
  const result=analyze({order:19n,limbWidths:[2,2,1],bytesPerEntry:16});
  assert.equal(result.curve,'custom');
  assert.equal(result.scalarBitWidth,5);
  assert.equal(result.bytesPerEntry,16);\n  assert.equal(result.genericBsgs.exponentCeilLog2,3);
});
test('invalid dimensions are rejected',()=>{
  assert.throws(()=>analyze({limbWidths:[43]}),/at least two/);
  assert.throws(()=>analyze({bytesPerEntry:0}),/positive safe integer/);
});
