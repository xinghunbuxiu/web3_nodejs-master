# ECC grid-pyramid experiment: first three-seed results

## Run

Focused GitHub Actions run: [#1](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50432919729)

- Three independent random-point seeds: 20270102, 20270103, 20270104.
- Display grid: 1000 × 1000.
- Downsampling factors: 2, 3, 5, 7, 10.
- Datasets: 2,752 public Comb lookup points and 512 random public secp256k1 points per seed.
- Unit tests and the complete npm test suite passed; all three experiment reports were generated.

## Factor 3: 1000 → 333 remainder 1

The coarse grid is 334 cells wide because the last cell is a partial bucket.

| Metric | Comb lookup table | Random public-point control |
|---|---:|---:|
| Pairwise squared-distance correlation | 0.999989 | 0.999989 |
| Mean pairwise squared-distance relative error | 0.5438% | 0.5595% |
| Nearest-neighbor identity retained | 94.53% | 95.57% |
| Unique occupied cells before | 2,702 | 512 |
| Unique occupied cells after | 2,680 | 511 average |

The Comb table has 50 repeated coordinates before downsampling. Factor-3 quantization adds 22 further cell collisions. The random control averages about one collision.

## Coarser levels

| Factor | Comb distance correlation | Comb nearest-neighbor retention | Comb occupied cells after |
|---:|---:|---:|---:|
| 2 | 0.999996 | 96.29% | 2,690 |
| 3 | 0.999989 | 94.53% | 2,680 |
| 5 | 0.999967 | 91.60% | 2,617 |
| 7 | 0.999936 | 87.70% | 2,536 |
| 10 | 0.999874 | 81.25% | 2,376 |

The random control shows the same broad trend: mean nearest-neighbor retention falls from 96.88% at factor 2 to 85.42% at factor 10. Pairwise distance correlations remain high because global distances are much larger than a few display cells; local neighborhood identities and occupied-cell counts are more sensitive.

## Interpretation

This supports a limited version of the user's geometric intuition: **coarse grid downsampling preserves much of the global point-cloud geometry at moderate resolution**, including the 1000-to-333 step. It does not show a special ECC/Comb invariant: the random public-point control behaves almost identically.

The operation is ordinary image quantization. It is not a group homomorphism, does not preserve all local relationships, and does not reveal the scalar. Keeping per-cell remainders reconstructs the original grid cells exactly; dropping them causes collisions and information loss.

The next meaningful test is not to claim private-key recovery from this visual stability. It is to compare multiple nested grid resolutions and test whether any residual pattern is specific to the public Comb construction after matching point counts, duplicate handling, and random controls.
