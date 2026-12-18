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
test('ceilLog2 handles powers of two and adjacent values',()=>{
  assert.equal(ceilLog2(1n),0);
  assert.equal(ceilLog2(8n),3);
  assert.equal(ceilLog2(9n),4);
});
test('six-limb MITM stores the smaller side but enumerates the larger side',()=>{
  const result=analyze();
  assert.equal(result.curve,'secp256k1');
  assert.deepEqual(result.limbWidths,[43,43,43,43,43,41]);
  assert.equal(result.bestLimbMitmTimeExponent,129);
  assert.equal(result.bestLimbMitmTableExponent,127);
  assert.equal(result.limbMitmSplits[0].leftBits,129);
  assert.equal(result.limbMitmSplits[0].rightBits,127);
  assert.equal(result.limbMitmSplits[0].estimatedTableEntries,(1n<<127n).toString());
  assert.equal(result.genericBsgs.exponentCeilLog2,128);
  assert.match(result.comparison,/higher idealized enumeration exponent/);
});
test('asymmetric splits estimate memory from the smaller enumerated side',()=>{
  const result=analyze({order:19n,limbWidths:[1,1,4],bytesPerEntry:16});
  const split=result.limbMitmSplits.find(item=>item.cutAfterLimb===1);
  assert.equal(split.leftBits,1);
  assert.equal(split.rightBits,5);
  assert.equal(split.timeExponent,5);
  assert.equal(split.tableExponent,1);
  assert.equal(split.estimatedTableEntries,'2');
  assert.equal(split.estimatedTableBytes,'32');
});
test('custom toy dimensions are accepted',()=>{
  const result=analyze({order:19n,limbWidths:[2,2,1],bytesPerEntry:16});
  assert.equal(result.curve,'custom');
  assert.equal(result.scalarBitWidth,5);
  assert.equal(result.bytesPerEntry,16);
  assert.equal(result.genericBsgs.exponentCeilLog2,3);
});
test('invalid dimensions are rejected',()=>{
  assert.throws(()=>analyze({limbWidths:[43]}),/at least two/);
  assert.throws(()=>analyze({bytesPerEntry:0}),/positive safe integer/);
});
