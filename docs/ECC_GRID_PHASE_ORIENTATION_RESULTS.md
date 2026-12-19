# ECC grid phase and orientation audit: matched three-control results

## CI run

Focused workflow run [#19](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50441002239) completed successfully. The grid-specific tests, full `npm test` regression suite, three independent seeds, and artifact upload all passed.

- Seeds: 20270105, 20270106, 20270107.
- Grid: 1000×1000; downsampling factors: 3, 5, 10.
- Eight square symmetries and every integer phase offset for each factor.
- 128-point samples selected without replacement using independent seed domains.
- Comb table: 2,710 unique affine points after deduplicating 2,752 entries.
- Random control: 2,710 independently generated public points per seed.
- Structured control: 2,710 sequential generator multiples `G, 2G, ..., 2710G`.

Each dataset/seed evaluates 1,072 phase-orientation cases. These cases are correlated transformations of the same 128-point sample and must not be treated as independent replicates. The independent units here are the three seeds.

## Aggregate descriptive results

| Factor | Comb NN retention | Random NN retention | Sequential NN retention |
|---:|---:|---:|---:|
| 3 | 97.86% | 97.77% | 98.50% |
| 5 | 96.31% | 96.05% | 96.54% |
| 10 | 93.09% | 91.60% | 92.57% |

| Factor | Comb pairwise-distance correlation | Random control | Sequential control |
|---:|---:|---:|---:|
| 3 | 0.99998883 | 0.99998905 | 0.99998862 |
| 5 | 0.99996657 | 0.99996695 | 0.99996545 |
| 10 | 0.99986243 | 0.99986403 | 0.99985787 |

Per-seed nearest-neighbor retention:

| Factor | Dataset | Seed 20270105 | Seed 20270106 | Seed 20270107 |
|---:|---|---:|---:|---:|
| 3 | Comb | 98.00% | 97.83% | 97.74% |
| 3 | Random | 97.66% | 98.70% | 96.96% |
| 3 | Sequential | 98.26% | 98.96% | 98.26% |
| 5 | Comb | 97.00% | 96.25% | 95.69% |
| 5 | Random | 95.56% | 96.53% | 96.06% |
| 5 | Sequential | 96.28% | 96.47% | 96.88% |
| 10 | Comb | 93.83% | 91.78% | 93.65% |
| 10 | Random | 91.50% | 92.32% | 90.97% |
| 10 | Sequential | 92.42% | 91.92% | 93.35% |

## Interpretation

The earlier two-dataset comparison suggested a modest Comb advantage in nearest-neighbor retention. That result did not survive as a consistent distinction after adding a same-size sequential-generator control. Sequential multiples retain nearest neighbors better than Comb at factors 3 and 5 on average; at factor 10, Comb is higher on average but the per-seed differences are small and mixed against the structured control.

Pairwise-distance correlations are nearly identical across all three datasets. This confirms that the global geometric stability is generic to finite point clouds under coarse quantization. The nearest-neighbor metric varies with point-cloud structure and sampling; it does not isolate a unique Comb invariant.

No permutation/FDR claim is made. The phase/orientation cases are dependent, there are only three independent seeds, and no scalar-bit prediction was tested. The current evidence does not establish an ECC-specific geometric leak.

## Security conclusion and next test

No private scalar has been recovered and no practical reduction in the secp256k1 discrete-logarithm search space has been demonstrated. The next useful experiment should broaden the independent seed count and grid widths while keeping the primary endpoint fixed; it should not promote the 1,072 phase/orientation cases to independent samples.
