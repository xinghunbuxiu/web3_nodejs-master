# ECC public-key search cost model

## Purpose

`research/ecc-search-cost-model.js` computes transparent lower-bound table sizes for generic Baby-step Giant-step (BSGS) and balanced splits of the six public Comb limbs. It does not perform a secp256k1 search and does not infer a private scalar.

## Model

The six Comb limb widths are `[43, 43, 43, 43, 43, 41]`, totaling 256 bits. For a split with left width L and right width R, the dominant side has at least:

`2^max(L,R)` entries.

The best contiguous split is 3+3 limbs:

- left: 43+43+43 = 129 bits;
- right: 43+43+41 = 127 bits;
- dominant side: 2^129 entries.

For a prime-order group of order n, generic BSGS requires approximately `ceil(sqrt(n))` baby-step entries. For secp256k1 this is 2^128 entries.

Therefore this direct six-limb MITM does not beat generic BSGS: its dominant table exponent is 129 rather than 128. This comparison is already unfavorable before hash-table and point-encoding overhead.

## Memory sensitivity

The model accepts `bytesPerEntry` so the estimate can be recalculated for different point encodings and table implementations. The default 64 bytes is only a placeholder lower-bound accounting assumption, not a claim about actual JavaScript Map memory usage. Actual runtime memory can be substantially higher.

## Reproduction

```sh
node research/ecc-search-cost-model.js
node --test test/ecc-search-cost-model.test.js
```

## Interpretation boundary

The public Comb table is a representation of known multiples of one generator. Changing the scalar into six limbs does not create six independent unknowns or reduce the generic discrete-log search space. A future candidate is interesting only if it demonstrates lower measured time/memory exponents on independent public-key-only tests against a generic baseline, without secret-derived traces or metadata.


## Toy-group measured comparison

`research/toy-public-key-cost-comparison.js` runs the generic BSGS and six-limb MITM candidates as separate child processes. Both children receive only the curve, generator, public key, subgroup order, and public basis points. The parent test process retains the expected scalar only to construct blind test cases; it never sends that scalar to either candidate.

For the order-19 toy group with six one-bit limbs, the comparison test checks all 18 nonzero public keys:

- BSGS stores 5 baby-step entries and performs at most 5 giant-step checks.
- Six-limb MITM stores 8 low-half entries and enumerates 8 high-half entries, for 16 total enumerated combinations.
- Both candidates recover the same scalar on every toy test.

These counts are algorithm-specific and not directly interchangeable: MITM's total enumerations and BSGS's group operations have different costs. The experiment demonstrates only that the six-limb representation does not automatically outperform a generic solver even on a tiny group. It is not a secp256k1 benchmark.

Run with:

```sh
node --test test/ecc-public-key-cost-comparison.test.js
```
