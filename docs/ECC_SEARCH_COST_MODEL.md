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
