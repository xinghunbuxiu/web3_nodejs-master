# EXP-047 — Public Group Halving Validation

## Purpose
Distinguish elliptic-curve group halving from ordinary affine-coordinate scaling using only the public secp256k1 generator.

## Method
Compute the modular inverse of 2 modulo the odd subgroup order n, set H = (2^{-1} mod n)G, and verify 2H = G. Separately divide the generator's integer affine coordinates by 2 and test that candidate against y² = x³ + 7 (mod p).

## Acceptance criteria
- G is on secp256k1.
- H is on secp256k1.
- 2H equals G.
- The coordinate-halved candidate is not on secp256k1.

## Interpretation
This is a forward public-parameter identity check. It does not recover a secret scalar and does not imply that a plotted trajectory scaled by 1/2 represents a halved scalar. A graph's visual similarity must be tested independently from group operations.

The GitHub Actions run produces a JSON artifact with the exact point coordinates and boolean checks.
