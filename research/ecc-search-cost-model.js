'use strict';

// Transparent operation/memory model for generic DLP and six-limb MITM.
// Arithmetic only: this module never attempts secp256k1 key recovery.
const SECP256K1_ORDER = BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
const LIMB_WIDTHS = Object.freeze([43, 43, 43, 43, 43, 41]);

function pow2(exponent) {
  if (!Number.isInteger(exponent) || exponent < 0) throw new Error('invalid exponent');
  return 1n << BigInt(exponent);
}
function ceilSqrt(value) {
  if (typeof value !== 'bigint' || value < 0n) throw new Error('value must be a non-negative bigint');
  if (value < 2n) return value;
  let x = 1n << BigInt(Math.ceil(value.toString(2).length / 2));
  for (;;) {
    const next = (x + value / x) >> 1n;
    if (next >= x) return x * x < value ? x + 1n : x;
    x = next;
  }
}
function ceilLog2(value) {
  if (value < 1n) throw new Error('value must be positive');
  if (value === 1n) return 0;
  const bits = value.toString(2).length;
  return (value & (value - 1n)) === 0n ? bits - 1 : bits;
}
function formatBytes(bytes) {
  const units = ['B', 'KiB', 'MiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
  let value = Number(bytes), index = 0;
  while (value >= 1024 && index < units.length - 1) { value /= 1024; index += 1; }
  return { value, unit: units[index] };
}
function analyze({ order = SECP256K1_ORDER, limbWidths = LIMB_WIDTHS, bytesPerEntry = 64 } = {}) {
  if (typeof order !== 'bigint' || order < 2n) throw new Error('order must be a bigint >= 2');
  if (!Array.isArray(limbWidths) || limbWidths.length < 2 ||
      limbWidths.some(width => !Number.isInteger(width) || width < 1)) {
    throw new Error('limbWidths must contain at least two positive integer widths');
  }
  if (!Number.isSafeInteger(bytesPerEntry) || bytesPerEntry < 1) throw new Error('bytesPerEntry must be a positive safe integer');
  const totalBits = limbWidths.reduce((sum, width) => sum + width, 0);
  const splits = [];
  for (let cut = 1; cut < limbWidths.length; cut += 1) {
    const leftBits = limbWidths.slice(0, cut).reduce((a, b) => a + b, 0);
    const rightBits = totalBits - leftBits;
    const timeExponent = Math.max(leftBits, rightBits);
    const tableExponent = Math.min(leftBits, rightBits);
    const tableEntries = pow2(tableExponent);
    const memoryBytes = tableEntries * BigInt(bytesPerEntry);
    splits.push({
      cutAfterLimb: cut,
      leftBits,
      rightBits,
      timeExponent,
      tableExponent,
      leftEntries: pow2(leftBits).toString(),
      rightEntries: pow2(rightBits).toString(),
      estimatedTableEntries: tableEntries.toString(),
      estimatedTableBytes: memoryBytes.toString(),
      estimatedTableSize: formatBytes(memoryBytes)
    });
  }
  // First minimize the larger enumeration side (time); then prefer less table memory.
  splits.sort((a, b) => a.timeExponent - b.timeExponent || a.tableExponent - b.tableExponent);
  const bsgsEntries = ceilSqrt(order);
  const bsgsExponent = ceilLog2(bsgsEntries);
  const bsgsBytes = bsgsEntries * BigInt(bytesPerEntry);
  const best = splits[0];
  return {
    curve: order === SECP256K1_ORDER ? 'secp256k1' : 'custom',
    scalarBitWidth: totalBits,
    limbWidths,
    bytesPerEntry,
    genericBsgs: {
      babyStepEntries: bsgsEntries.toString(),
      exponentCeilLog2: bsgsExponent,
      estimatedTableBytes: bsgsBytes.toString(),
      estimatedTableSize: formatBytes(bsgsBytes)
    },
    limbMitmSplits: splits,
    bestLimbMitmTimeExponent: best.timeExponent,
    bestLimbMitmTableExponent: best.tableExponent,
    comparison: best.timeExponent < bsgsExponent
      ? 'limb MITM has a lower idealized enumeration exponent than BSGS'
      : best.timeExponent === bsgsExponent
        ? 'limb MITM matches the BSGS enumeration exponent; its table-memory exponent is reported separately'
        : 'limb MITM has a higher idealized enumeration exponent than BSGS',
    caveat: 'Idealized exponent model only. MITM can store the smaller side and enumerate the larger side; BSGS and MITM constants differ. Real memory includes hash-table, point-encoding, allocator, and collision overhead. No secp256k1 search is run.'
  };
}
if (require.main === module) {
  process.stdout.write(JSON.stringify(analyze(), null, 2) + '\n');
}
module.exports = { analyze, ceilSqrt, ceilLog2, SECP256K1_ORDER, LIMB_WIDTHS };
