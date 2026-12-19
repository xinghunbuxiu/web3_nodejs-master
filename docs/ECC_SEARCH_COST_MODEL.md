# ECC public-key search cost model

## Purpose

`research/ecc-search-cost-model.js` compares idealized enumeration and
table-memory exponents for generic Baby-step Giant-step (BSGS) and contiguous
splits of the repository's six public Comb limbs. It performs arithmetic only;
it does not search for a secp256k1 private scalar.

## Correct time-memory accounting

The six Comb limb widths are `[43, 43, 43, 43, 43, 41]`, totaling 256 bits.
For a split into L and R bits:

- enumeration work is dominated by the larger side: approximately
  `2^max(L,R)`;
- the MITM hash table stores the smaller side: approximately
  `2^min(L,R)`.

The 3+3 split has 129 bits on the low side and 127 bits on the high side.
A correct implementation stores the high side (`2^127` entries) and
enumerates the low side (`2^129` candidates). Generic BSGS is approximately
`2^128` in both time and table entries. The limb split therefore trades
one exponent less table space for one exponent more enumeration work.

## Candidate implementation status

`research/toy-comb-mitm.js` now sums the actual widths of the two three-limb
groups and selects the smaller group for table storage. Its output reports
table-side identity, table/search bit widths, raw enumeration counts, and
unique table occupancy separately. The asymmetric toy regression uses
`[2, 2, 2, 1, 1, 1]`: the high side is 3 bits and is stored; the low side is
6 bits and is enumerated.

This is a toy-only implementation with explicit small-parameter limits. It
does not attempt secp256k1 recovery, and its toy measurements do not validate
the enormous real-curve cost estimates.

## Memory sensitivity

The model accepts `bytesPerEntry` so estimates can be recalculated for
different point encodings and table implementations. The default 64 bytes is
a placeholder, not a claim about actual JavaScript Map memory. Runtime memory
can be substantially higher due to hash-table, allocator, and object overhead.

## Reproduction

```sh
node research/ecc-search-cost-model.js
node --test test/ecc-search-cost-model.test.js
node --test test/ecc-public-key-comb-mitm.test.js
```

## Interpretation boundary

The public Comb table consists of known multiples of one generator. Splitting
a scalar into six limbs does not create independent unknowns or reduce the
underlying discrete-log problem. A proposed improvement must report measured
operation count and peak memory on independent public-key-only tests against
generic BSGS and appropriate controls. No secret-derived traces or scalar
labels may enter the candidate process.
## Generic Pollard-rho baseline

Baby-step giant-step uses O(sqrt(n)) group operations and O(sqrt(n)) stored points. Pollard rho for a prime-order subgroup has expected O(sqrt(n)) group operations but can use O(1) point storage (with distinguished-point parallelization, memory and communication depend on the chosen distinguished-point rate). Therefore BSGS is not the only generic baseline, and a claimed improvement must compare both time and memory rather than only table size.

For a roughly 256-bit prime subgroup order, both generic methods have a square-root work exponent near 128. Pollard rho is generally the more relevant memory-efficient baseline. The six-limb MITM split's idealized 2^129 enumeration is one exponent worse in work than the 2^128 generic square-root baseline, while still requiring a 2^127-entry table. It therefore does not provide a practical or asymptotic improvement.

These are generic-group complexity estimates, not a claim that a concrete 256-bit attack can be run with current commodity hardware. Parallelism changes wall-clock time and resource cost, not the exponent.


## Executable Pollard-rho toy baseline

`research/toy-public-key-pollard-rho.js` implements a deterministic three-partition
Pollard-rho walk for a prime-order subgroup. Each state stores
`X = aG + bQ`; a collision between two states yields a linear congruence
for the discrete logarithm. The candidate verifies the recovered scalar by
checking `dG == Q` before returning it.

The implementation is intentionally restricted to toy fields (prime
`p <= 10000`) and prime subgroup orders (`n <= 1000000`). It rejects
secp256k1-sized inputs. Its reported `storedWalkStates: 2` describes the
Floyd cycle-detection state, not total process memory or a production
distinguished-point implementation. The toy benchmark validates correctness
and illustrates the low-memory walk; it does not measure or extrapolate a
practical 256-bit attack.

Reproduce with:

```sh
node --test test/ecc-public-key-pollard-rho.test.js
```
