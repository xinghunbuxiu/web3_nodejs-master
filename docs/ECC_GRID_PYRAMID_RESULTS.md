# ECC grid-pyramid experiment: first three-seed results

## Run

Focused GitHub Actions run: [#2](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50433040647)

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

## Matched-sample convex-hull follow-up

The earlier hull implementation compared all 2,752 Comb entries against 512 random points. Those hull comparisons were not sample-size matched and must not be used for a group comparison. The implementation was corrected so both datasets use the same deterministic 512-point sample size for pairwise and convex-hull metrics.

Focused validation run: [#6](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50433301119). The grid unit tests, full `npm test` regression suite, all three independent seeds, and artifact upload passed.

Three-seed mean relative errors (same 512-point sample size in both groups):

| Factor | Comb hull area error | Random hull area error | Comb hull perimeter error | Random hull perimeter error |
|---:|---:|---:|---:|---:|
| 2 | 0.0647% | 0.0088% | 0.0203% | 0.0174% |
| 3 | 0.1482% | 0.0474% | 0.0853% | 0.0217% |
| 5 | 0.0393% | 0.1295% | 0.0529% | 0.0336% |
| 7 | 0.1134% | 0.2306% | 0.0614% | 0.1148% |
| 10 | 0.5465% | 0.3233% | 0.0348% | 0.1589% |

Comb hull vertices were 12 before downsampling in each seed; after downsampling they were 11, 12, 11, 12, and 10 for factors 2, 3, 5, 7, and 10 respectively. Random-control hull vertex counts vary by seed, as expected for independently sampled point clouds.

At factor 3 (1000 → 333 remainder 1), the Comb hull retained all 12 vertices, while the random controls changed from 17→16, 12→12, and 20→18 vertices. These small differences are not an ECC-specific signature: the pairwise-distance correlations and nearest-neighbor retention remain very close between Comb and random controls.

## Conclusion after matched hull validation

The matched-sample follow-up confirms that the broad point-cloud shape is fairly stable under moderate grid reduction. It does **not** show a consistent advantage for the Comb table over random public points: the Comb group has lower hull-area error at some factors and higher error at others. The measured stability is therefore best explained as generic quantization of a finite point cloud, not a demonstrated ECC invariant or private-key signal.
