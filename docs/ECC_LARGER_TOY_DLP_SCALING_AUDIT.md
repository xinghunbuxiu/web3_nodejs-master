# Larger Prime-Order Toy DLP Scaling Audit

## Purpose

This experiment checks whether the public-key-only discrete-log harness behaves as expected beyond the earlier tiny toy subgroup. It compares four solvers on a prime-order subgroup and records group-operation calls and peak table entries.

This is algorithm validation only. It is not a test of recovering a secp256k1 private key and does not imply a weakness in secp256k1.

## Curve and subgroup

- Curve: \(y^2 = x^3 + 3x + 2\) over \(\mathbb{F}_{1009}\).
- Base point: \(G = (921, 902)\).
- Subgroup order: \(n = 337\), prime.
- The test verifies \([337]G = O\) and \(G \ne O\).
- Public key input to each solver: \(Q = dG\).
- 18 fixed test scalars: \(1, 2, 3, 7, 15, 31, 63, 64, 65, 127, 128, 129, 191, 255, 256, 300, 333, 336\).
- Each solver receives only the public curve, \(G\), \(n\), and \(Q\). Public-key construction is outside the solver operation counter.
- Every candidate is independently checked by verifying \([d]G = Q\).

## Results

GitHub Actions run 50466162970, commit f7beb98636dd31e33bd8e713e551cc9cd097c9d9, completed successfully. The test emitted these aggregate results:

| Solver | Cases | Success | Mean group-operation calls | Maximum table entries |
|---|---:|---:|---:|---:|
| Exhaustive search | 18 | 100% | 136.83 | 1 |
| BSGS | 18 | 100% | 41.00 | 19 |
| Pollard-rho with Map collision table | 18 | 100% | 43.11 | 67 |
| Three-limb base-8 MITM | 18 | 100% | 287.83 | 64 |

All four methods recovered and independently verified all 18 toy scalars.

## Interpretation

1. **BSGS is the most efficient in this small test by counted group-operation calls.** Its baby-step table has 19 entries, consistent with \(\lceil\sqrt{337}\rceil\).
2. **The Pollard-rho Map variant has similar mean group-operation calls but higher observed memory.** It stores visited points and coefficient pairs in a Map. This is not the constant-memory Floyd variant; its observed peak of 67 entries is specific to these 18 runs and this implementation.
3. **The three-limb MITM split is inefficient at this tiny order.** It builds a 64-entry low-limb table and enumerates the high limb. Repeated scalar-multiplication setup calls are included in the operation counter.
4. **The operation count is implementation-level point-add routine calls**, including calls that return the identity unchanged. It is not a hardware-independent runtime measure and does not count field inversions or CPU instructions separately.
5. **Memory entries are not bytes** and exclude runtime overhead, object allocation, and map implementation costs.

## Why this does not scale to secp256k1

The subgroup order here is only 337, so \(\sqrt{337}\) is about 18.4. For a prime-order subgroup of size approximately \(2^{256}\), generic discrete-log algorithms such as BSGS or Pollard rho require work on the order of \(2^{128}\) group operations. A small toy result cannot be extrapolated linearly to that scale.

The experiment validates implementation behavior and measurement discipline. It provides no shortcut from a plotted, rescaled, or quantized point pattern to a secp256k1 scalar.

## Reproduction

Run: node --test test/ecc-larger-toy-dlp-scaling.test.js

The test is included in the repository-wide npm test suite.
