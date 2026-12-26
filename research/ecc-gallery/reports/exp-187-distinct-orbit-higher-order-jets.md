# EXP-187 — Distinct-orbit higher-order local jets

## Question

Do short-window second- and third-order Taylor coefficients of the secp256k1 x-coordinate doubling map distinguish all 32 x-coordinate orbit classes, when the sample is guaranteed to contain one representative from each class?

## Setup

Use secp256k1 over F_p, with scalar group order n and r = ord_n(2). The x-coordinate doubling map is

f(x) = (x^4 - 56x) / (4(x^3 + 7)) mod p.

The x-coordinate orbit-class invariant is I(s) = s^(2r) mod n. The 32 selected odd scalar seeds were checked to have 32 distinct invariant values before any jet calculations were performed.

For each seed, construct P = sG and advance by actual elliptic-curve doubling. At each step compute the local Taylor expansion

f(x + ε) = f(x) + a ε + b ε² + c ε³ + O(ε⁴)

over F_p. Propagate the third-order jet of the composite map using

A' = aA,

B' = aB + bA²,

C' = aC + 2bAB + cA³.

Compare β = B/A and γ = C/A at windows 1, 2, 4, 8, 16, 32, 64 and 128. All arithmetic is exact modulo p.

## Results

| Window | Distinct β values | Distinct γ values |
|---:|---:|---:|
| 1 | 32/32 | 32/32 |
| 2 | 32/32 | 32/32 |
| 4 | 32/32 | 32/32 |
| 8 | 32/32 | 32/32 |
| 16 | 32/32 | 32/32 |
| 32 | 32/32 | 32/32 |
| 64 | 32/32 | 32/32 |
| 128 | 32/32 | 32/32 |

Validation: 32 distinct orbit invariants; 4096 exact doubling transitions; 256 jet snapshots; zero mismatches.

## Interpretation

Within the tested windows, both normalized higher-order coefficients distinguish all 32 x-coordinate orbit classes in the fixed affine x-coordinate. This repairs the sampling limitation in EXP-186, whose 32 starting scalars covered only 20 distinct orbit classes.

This is a finite, exact sample result, not a theorem that β or γ is a global orbit invariant. These coefficients depend on the chosen affine coordinate and starting point. The experiment does not establish that a full-period iterate has distinct higher-order coefficients, nor that these values can be obtained from a public key without knowing a scalar representative.

## Reproducibility

- GitHub Actions run: https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915099098
- Workflow: `.github/workflows/exp187-distinct-orbit-higher-jets.yml`
- Artifact: `exp187-distinct-orbit-jets`
- Result: success