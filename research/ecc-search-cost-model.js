'use strict';

// Transparent operation/memory lower-bound model for public-key DLP strategies.
// This is arithmetic only: it never attempts secp256k1 key recovery.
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
function ceilLog2(value) {\n  if (value < 1n) throw new Error('value must be positive');\n  if (value === 1n) return 0;\n  const bits = value.toString(2).length;\n  return (value & (value - 1n)) === 0n ? bits - 1 : bits;\n}\nfunction formatBytes(bytes) {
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
    const storedBits = Math.max(leftBits, rightBits);
    const entries = pow2(leftBits);
    const memoryBytes = entries * BigInt(bytesPerEntry);
    splits.push({
      cutAfterLimb: cut,
      leftBits,
      rightBits,
      dominantExponent: storedBits,
      leftEntries: pow2(leftBits).toString(),
      rightEntries: pow2(rightBits).toString(),
      dominantTableEntries: pow2(storedBits).toString(),
      estimatedTableBytes: memoryBytes.toString(),
      estimatedTableSize: formatBytes(memoryBytes)
    });
  }
  splits.sort((a, b) => a.dominantExponent - b.dominantExponent);
  const bsgsEntries = ceilSqrt(order);
  return {
    curve: order === SECP256K1_ORDER ? 'secp256k1' : 'custom',
    scalarBitWidth: totalBits,
    limbWidths,
    bytesPerEntry,
    genericBsgs: {
      babyStepEntries: bsgsEntries.toString(),
      exponentCeilLog2: bsgsExponent,
      estimatedTableBytes: (bsgsEntries * BigInt(bytesPerEntry)).toString(),
      estimatedTableSize: formatBytes(bsgsEntries * BigInt(bytesPerEntry))
    },
    limbMitmSplits: splits,
    bestLimbMitmDominantExponent: splits[0].dominantExponent,
    comparison: splits[0].dominantExponent < (bsgsEntries.toString(2).length - 1)
      ? 'limb MITM has a lower idealized table exponent than BSGS'
      : splits[0].dominantExponent === (bsgsEntries.toString(2).length - 1)
        ? 'limb MITM ties the BSGS table exponent; no asymptotic memory improvement'
        : 'limb MITM has a higher idealized table exponent than BSGS',
    caveat: 'Lower-bound arithmetic only. Real memory includes hash-table overhead, point encoding, allocator overhead, and collision handling. No secp256k1 search is run.'
  };
}
if (require.main === module) {
  process.stdout.write(JSON.stringify(analyze(), null, 2) + '\n');
}
module.exports = { analyze, ceilSqrt, ceilLog2, SECP256K1_ORDER, LIMB_WIDTHS };
