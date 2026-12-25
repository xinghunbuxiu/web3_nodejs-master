# EXP-132 — Distance-metric robustness of paired local ranks

- Curve: secp256k1
- Seed: 20261225
- Sampling: 24 independent batches × 64 distinct scalars, sampled uniformly from [1,n−1]
- Pair construction: P_k=[k]G; H_k=[k·2⁻¹ mod n]G
- Arithmetic validation: all 1,536 pairs passed 2H_k=P_k
- Projection: affine coordinates normalized as (x/p,y/p)
- Candidate rank: rank of the true H_i among all 64 H_j candidates for each P_i
- Metrics: periodic-torus L2, periodic-torus L1, periodic-torus L∞, and ordinary non-periodic Euclidean L2
- Permutation control: 200 random H-order permutations per batch per metric (4,800 per metric; 19,200 total)

## Results

| Metric | True mean rank | Permuted mean rank | Difference | 95% t interval for batch differences |
|---|---:|---:|---:|---:|
| Torus L2 | 32.544271 | 32.508932 | +0.035339 | [-0.798405, 0.869082] |
| Torus L1 | 32.512370 | 32.519577 | -0.007207 | [-0.799962, 0.785548] |
| Torus L∞ | 32.397786 | 32.515247 | -0.117461 | [-1.003282, 0.768360] |
| Plain Euclidean L2 | 32.413411 | 32.454769 | -0.041357 | [-0.746376, 0.663662] |

For all four metrics, rank-1 frequency was 24/1,536 = 1.5625%, equal to the uniform-rank reference 1/64.

## Conclusion

No metric showed a stable local-ranking advantage for the true pairing over shuffled pairings. All batch-level 95% intervals for the paired-minus-permutation mean-rank difference include zero. Changing the norm or removing periodic boundary conditions did not reveal a robust local signal in this projection.

## Limitations

The normalized affine-coordinate projection is not an ECC group metric. Torus distance and ordinary Euclidean distance are coordinate-space diagnostics, not group invariants. This experiment does not estimate private-key information, solve an unknown discrete logarithm, or measure ECDLP security. The 24 independent batches—not the 1,536 within-batch pairs—are the inferential units.
