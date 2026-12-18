# ECC public-key search cost model

## Purpose

`research/ecc-search-cost-model.js` compares idealized enumeration and table-memory exponents for generic Baby-step Giant-step (BSGS) and contiguous splits of the repository's six public Comb limbs. It performs arithmetic only; it does not search for a secp256k1 private scalar.

## Correct time-memory accounting

The six Comb limb widths are `[43, 43, 43, 43, 43, 41]`, totaling 256 bits. For a split into L and R bits:

- enumeration work is dominated by the larger side: approximately (2^{\max(L,R)});
- the MITM hash table stores the smaller side: approximately (2^{\min(L,R)}).

The best 3+3 split is:

- left side: 43+43+43 = 129 bits;
- right side: 43+43+41 = 127 bits;
- enumeration exponent: 129;
- table-memory exponent: 127.

This corrects a common accounting mistake: the 129-bit side is not necessarily the stored table. The smaller 127-bit side can be stored while the larger side is enumerated.

For a group of order n, generic BSGS uses approximately `ceil(sqrt(n))` baby-step entries and a comparable number of giant-step operations. For secp256k1, both exponents are approximately 128.

Therefore this six-limb MITM split trades lower idealized table memory (2^127 entries rather than 2^128) for higher enumeration work (2^129 rather than 2^128). It does not establish an overall improvement over BSGS. Constant factors, point addition cost, lookup overhead, and actual memory representation must be measured on toy groups before any stronger claim.

## Memory sensitivity

The model accepts `bytesPerEntry` so estimates can be recalculated for different point encodings and table implementations. The default 64 bytes is a placeholder accounting assumption, not a claim about actual JavaScript Map memory usage. Actual runtime memory can be substantially higher.

## Reproduction

```sh
node research/ecc-search-cost-model.js
node --test test/ecc-search-cost-model.test.js
```

## Interpretation boundary

The public Comb table consists of known multiples of one generator. Splitting a scalar into six limbs does not create six independent unknowns or reduce the underlying discrete-log problem. A proposed improvement must report both measured operation count and peak memory on independent public-key-only tests, compared with generic BSGS and appropriate controls. No secret-derived traces or scalar labels may enter the candidate process.
