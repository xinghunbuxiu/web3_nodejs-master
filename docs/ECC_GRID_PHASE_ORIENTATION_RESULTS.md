# ECC grid phase and orientation audit: first three-seed results

## CI run

Focused workflow run [#15](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50440816899) completed successfully. The grid-specific tests and full `npm test` regression suite passed, and three seed artifacts were uploaded.

- Seeds: 20270105, 20270106, 20270107.
- Grid: 1000×1000.
- Factors: 3, 5, 10.
- Orientations: 8 square symmetries.
- Phases per orientation: factor².
- Samples: 128 points per dataset, selected without replacement using seed-derived, domain-separated PRNG streams.
- Comb population: 2,710 unique affine points after removing 42 duplicate table entries.
- Random control population: 512 independently generated public secp256k1 points.

Each seed evaluates 1,072 phase/orientation cases per dataset and factor set. Phase and orientation cases are correlated transformations of the same sampled point set; they are not 1,072 independent statistical replicates.

## Aggregate descriptive results

| Factor | Comb nearest-neighbor retention | Random control | Difference | Comb distance correlation | Random control |
|---:|---:|---:|---:|---:|---:|
| 3 | 97.86% | 96.38% | +1.48 pp | 0.99998883 | 0.99998845 |
| 5 | 96.31% | 94.17% | +2.15 pp | 0.99996657 | 0.99996521 |
| 10 | 93.09% | 90.08% | +3.01 pp | 0.99986243 | 0.99985659 |

Nearest-neighbor retention differences were positive in all three independent random-control seeds at each factor:

| Factor | Seed 20270105 | Seed 20270106 | Seed 20270107 |
|---:|---:|---:|---:|
| 3 | +0.87 pp | +1.65 pp | +1.91 pp |
| 5 | +2.16 pp | +1.72 pp | +2.56 pp |
| 10 | +3.59 pp | +4.55 pp | +0.88 pp |

The pairwise-distance correlations are effectively indistinguishable at the shown precision. Both point clouds preserve global distances extremely well under this grid reduction.

## What this does and does not show

This is the first reproducible descriptive difference in this grid series: after deduplicating the Comb population and randomizing matched samples, the Comb sample retains nearest-neighbor identities modestly more often than the random public-point control across the three seeds and tested factors.

It is **not yet a confirmed ECC invariant or a private-key signal**. The phase/orientation sweep cases are highly dependent; only three independent random-control seeds were used; no permutation or family-wise/FDR correction has been applied to the aggregate nearest-neighbor difference; and the comparison does not test whether the difference predicts any scalar bits or narrows a discrete-logarithm search.

The next confirmation must use more pre-registered seeds, a wider range of grid widths and factors, and additional matched controls (including independently sampled subsets from the same public Comb population and generic structured point clouds). The primary endpoint should be fixed before running; the phase/orientation cases must be aggregated within each seed rather than counted as independent observations.

## Security conclusion

No private scalar has been recovered. The result is a small descriptive difference in quantization robustness of a public point cloud, not evidence that secp256k1's discrete logarithm problem has been weakened.
