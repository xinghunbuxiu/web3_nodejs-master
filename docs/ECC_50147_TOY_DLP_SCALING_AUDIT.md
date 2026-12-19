# 50,147-Order Toy Subgroup DLP Scaling Audit

## Purpose and scope

This experiment extends the public-key-only discrete-log harness from a 337-order subgroup to a 50,147-order prime subgroup. It measures solver behavior on a larger, still deliberately small toy curve.

It is an implementation and measurement audit. It is not an attack on secp256k1 and does not establish a shortcut for recovering real-world private keys.

## Curve and subgroup

- Curve: y^2 = x^3 + 2x + 3 over F_100003.
- Base point: G=(20833,72025).
- Claimed subgroup order: n=50147, prime.
- The test checks [n]G=O and G is not the identity.
- Public key: Q=[d]G.
- 27 fixed scalars: 1,2,3,7,15,31,63,64,65,127,128,129,191,255,256,300,333,336,1023,4095,8191,16383,25000,32767,40000,50000,50146.
- Solvers receive public curve parameters, G, n, and Q. Public-key construction is excluded from solver operation counts.
- Every returned scalar is independently checked by verifying [d]G=Q.

## Results

GitHub Actions run 50472929274, commit 44e503b075a0a874aeba7654ea14e0209269240a, completed successfully. The log record LARGER_TOY_DLP_50147_AUDIT reports:

| Solver | Cases | Success rate | Mean group-operation calls | Maximum table entries |
|---|---:|---:|---:|---:|
| Exhaustive search | 27 | 100% | 8,528.70 | 1 |
| BSGS | 27 | 100% | 285.15 | 224 |
| Pollard-rho with Map collision table | 27 | 100% | 396.26 | 878 |
| Three-limb base-37 MITM | 27 | 100% | 2,052.41 | 1,369 |

All 108 solver/sample combinations returned the expected scalar and passed independent public-key verification.

## Interpretation

1. BSGS used the fewest counted group-operation calls in this finite sample. Its table size of 224 is consistent with a baby-step table sized around ceil(sqrt(50147)).
2. The Map-based Pollard-rho implementation used more operations and more stored entries in this sample. Its observed maximum of 878 entries is implementation- and sample-dependent. This implementation stores visited points and coefficient pairs; it is not Floyd's constant-memory cycle-finding variant.
3. The three-limb MITM implementation had a 1,369-entry table. The base-37 decomposition uses d=d0+37*d1+37^2*d2; the left side enumerates 37^2 combinations. Table construction and scalar-multiplication setup are included in the counted point-add calls.
4. Exhaustive search is linear in subgroup order and therefore uses substantially more operations than square-root methods at this order.
5. Operation counts are implementation-level calls to the point-add routine, not CPU instructions, field multiplications, inversions, elapsed time, or a hardware-independent cost metric.
6. Table entries are not bytes. They exclude object overhead, allocator costs, hash-map implementation overhead, and process memory.

## Scaling context

For n=50147, sqrt(n) is approximately 224. For a prime-order subgroup near 2^256, generic discrete-log methods have square-root-scale work near 2^128 group operations. Toy measurements cannot be extrapolated as a practical runtime estimate at cryptographic scale.

The experiment confirms that these implementations solve the selected toy instances and that their measured costs differ. It does not demonstrate an exploitable geometric invariant, coordinate leakage, or a method to infer a secp256k1 scalar from a public point.

## Reproduction

Run: node --test test/ecc-50147-toy-dlp-scaling.test.js

The test is part of the repository's ECC math validation workflow.