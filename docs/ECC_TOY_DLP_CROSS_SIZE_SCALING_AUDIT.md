# Prime-Order Toy DLP Scaling: Cross-Size Audit

## Scope and guardrails

This report consolidates three public-key-only discrete-log harness runs on small prime-order elliptic-curve subgroups. Each solver receives only public curve parameters, the generator, subgroup order, and public point Q. Returned scalars are checked independently by verifying [d]G = Q.

These are controlled toy-curve algorithm tests, not attacks on secp256k1, not private-key recovery from real public keys, and not evidence that coordinate plots expose a secret scalar.

## Datasets and reproducibility

| Subgroup order | Curve | Samples | CI run | Result |
|---:|---|---:|---:|---|
| 337 | y² = x³ + 3x + 2 mod 1009 | 18 fixed scalars | 50466162970 | success |
| 50,147 | y² = x³ + 2x + 3 mod 100003 | 91 (27 boundary + 64 seeded) | 50476523742 | success |
| 200,003 | y² = x³ + x mod 800011 | 91 (27 boundary + 64 seeded) | 50477675463 | success |

The 200003-order curve uses exact BigInt finite-field arithmetic because JavaScript Number cannot exactly represent all intermediate products at this modulus. Its generator has verified prime order 200003. The final CI run completed successfully: all 128 repository tests and all 4 focused checks passed; the dedicated audit reported 91/91 successes for each solver.

## Aggregate solver measurements

Group-operation counts are implementation-level calls to the point-add routine, not CPU instructions or wall-clock time. Maximum table entries are counts, not bytes.

| Order | Solver | Cases | Success | Mean calls | P95 calls | Max table entries |
|---:|---|---:|---:|---:|---:|---:|
| 337 | Exhaustive | 18 | 100% | 136.83 | not recorded | 1 |
| 337 | BSGS | 18 | 100% | 41.00 | not recorded | 19 |
| 337 | Pollard-rho Map | 18 | 100% | 43.11 | not recorded | 67 |
| 337 | Three-limb MITM | 18 | 100% | 287.83 | not recorded | 64 |
| 50,147 | Exhaustive | 91 | 100% | 18,968.73 | 46,319 | 1 |
| 50,147 | BSGS | 91 | 100% | 336.90 | 464 | 224 |
| 50,147 | Pollard-rho Map | 91 | 100% | 413.86 | 806 | 938 |
| 50,147 | Three-limb MITM | 91 | 100% | 2,065.22 | 2,090 | 1,369 |
| 200,003 | Exhaustive | 91 | 100% | 76,609.00 | 184,935 | 1 |
| 200,003 | BSGS | 91 | 100% | 651.24 | 898 | 448 |
| 200,003 | Pollard-rho Map | 91 | 100% | 700.96 | 1,380 | 1,639 |
| 200,003 | Three-limb MITM | 91 | 100% | 4,753.24 | 4,790 | 3,481 |

P95 values were not emitted by the 337-order test and are intentionally left unspecified. The sample sets differ, so cross-order comparisons are descriptive rather than a perfectly controlled benchmark.

## What the measurements support

1. Exhaustive search grows roughly with subgroup size. From 50,147 to 200,003 (about 3.99× larger), mean calls rise about 4.04×.
2. BSGS grows much more slowly: mean calls rise about 1.93× over the same order increase, consistent with square-root-scale behavior at this small range.
3. The Pollard-rho implementation is a Map collision-table variant. Its mean calls rise about 1.69×, but its peak stored entries rise from 938 to 1,639. This is not Floyd's constant-memory rho implementation; do not attribute O(1) memory to these measurements.
4. The tested three-limb MITM configuration is materially more expensive than BSGS on these cases, with a larger table. Its limb split is a particular implementation choice, not a universal lower bound.
5. All four solvers recovered and verified all tested toy scalars. This validates the harness and implementations over these small subgroups only.

## Limits and next experiment

The runs are not evidence of a geometric invariant that reveals a scalar. A rescaled point cloud can preserve broad shape under ordinary coordinate quantization; that observation alone does not distinguish ECC structure from generic geometry.

For a prime-order group near 2^256, generic BSGS requires on the order of 2^128 group operations and comparable storage; generic Pollard rho has expected work on the order of 2^128 group operations, with memory determined by the chosen collision strategy. The toy measurements cannot establish a practical route to that scale.

The next useful benchmark is to make the comparison more controlled: use matched normalized scalar positions across subgroup sizes, separate setup/search/verification counters, and add a genuinely low-memory Pollard-rho variant (Floyd or distinguished points). This will improve algorithm accounting, not imply a break of secp256k1.

## Commands

- `node --test test/ecc-larger-toy-dlp-scaling.test.js`
- `node --test test/ecc-50147-toy-dlp-scaling.test.js`
- `node --test test/ecc-200003-toy-dlp-scaling.test.js`


## Constant-space Floyd Pollard-rho follow-up

A separate implementation was added in `test/ecc-200003-floyd-pollard-rho.test.js` and validated by CI run 50485177155 (commit `b86db3e5def37039ed81c8d620c1f20fff0dcdc9`). The test used 32 scalars (20 boundary + 12 deterministic seeded samples) in the same order-200003 subgroup. All 32 were recovered and independently verified.

| Metric | Floyd Pollard-rho |
|---|---:|
| Cases / success | 32 / 100% |
| Mean total point-add calls | 1,734.63 |
| Median total point-add calls | 1,821 |
| P95 total point-add calls | 4,004 |
| Mean setup calls | 41.06 |
| Mean search calls | 1,675.31 |
| Mean verification calls | 18.25 |
| Maximum simultaneously retained point states | 3 |
| Maximum restarts | 0 |

The existing order-200003 Map-rho audit reported 700.96 mean calls and up to 1,639 table entries over 91 different samples. Floyd therefore demonstrates the intended constant-point-storage behavior, but its observed mean call count is higher (about 2.47×) in this preliminary, unmatched-sample comparison. This is a tradeoff, not a universal performance ratio. The Floyd measurement includes point additions in initialization and final verification; the Map result uses its own existing harness accounting, so a strict algorithm ranking requires a shared harness and identical public points.

The Floyd run completed with 129 repository tests and 4 focused checks passing. The full workflow also completed successfully. This remains a small toy-subgroup experiment and says nothing about practical recovery on secp256k1.

Command: `node --test test/ecc-200003-floyd-pollard-rho.test.js`


## Matched Map-vs-Floyd comparison (91 identical public points)

The follow-up benchmark in commit `716e483078f8ff06b404bde17a5f2ab089e18d4b` was run by CI workflow 50499100764. Unlike the earlier 32-vs-91 comparison, both implementations received the exact same 91 public Q points: 27 boundary samples and 64 deterministic random samples (seed 20261220), on the same order-200003 subgroup. Both used the same walk partition, restart coefficients, and point-add counter conventions. Every recovered scalar was independently checked by verifying [d]G = Q.

| Metric | Map collision table | Floyd cycle finding |
|---|---:|---:|
| Cases / success | 91 / 100% | 91 / 100% |
| Mean total group operations | 700.96 | 1,744.36 |
| Median total group operations | 664 | 1,701 |
| P95 total group operations | 1,380 | 3,687 |
| Mean setup operations | 4.00 | 4.00 |
| Mean search operations | 675.30 | 1,718.70 |
| Mean verification operations | 21.66 | 21.66 |
| Peak memory metric | 1,639 coefficient records | 3 live point states |

On this matched sample set, Floyd used about 2.49× as many group operations on average. It reduced retained point-state storage to three live states, while Map retained up to 1,639 coefficient records. These memory metrics are structurally different and are not byte-for-byte comparable; the result demonstrates a time/memory tradeoff for these implementations and this walk, not a universal ranking of Pollard-rho variants.

CI run 50499100764 completed successfully. Its complete test suite and all experiment/report artifact-upload steps passed. This benchmark is still on a small toy subgroup; it does not indicate a shortcut for secp256k1.

Command: `node --test test/ecc-200003-floyd-pollard-rho.test.js`
