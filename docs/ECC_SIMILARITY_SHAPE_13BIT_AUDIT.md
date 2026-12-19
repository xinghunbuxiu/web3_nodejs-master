# ECC similarity-shape 13-bit audit

## Preregistered question
Does the fixed similarity-shape descriptor predict any scalar bits 0 through 12 on secp256k1 public point sequences? This extends the prior bit-42 experiment without changing its feature or classifier.

## Frozen protocol
- Public-only input: eight affine points Q, Q+G, ..., Q+7G.
- Fixed descriptor: sum of 28 shortest-modular pairwise distances divided by their maximum.
- Fixed classifier: 16-bin majority classifier.
- Predeclared targets: scalar bits 0..12; all 13 results are reported.
- Per seed: 2,048 training and 2,048 independently generated test scalars.
- 999 independent-test label permutations per bit.
- Controls: shuffled training labels and shuffled test descriptors.
- Benjamini-Hochberg correction across all 13 p-values within each seed; q<=0.05.
- Seeds: 20270130, 20270131, 20270201.

Scalar bits are evaluator-only labels. The feature extractor receives public affine points only. Training and test use independent domain-separated PRNG streams.

## Interpretation
Nominal p<0.05 is insufficient after 13 tests. Consider BH-adjusted q-values, both controls, and cross-seed replication. Even a replicated bit predictor would not recover the scalar or by itself demonstrate a practical reduction in secp256k1 discrete-log search complexity.

## First three-seed results (completed 2026-12-19)

The first run used the frozen 2,048/2,048 sample design and 999 permutations per bit.

| Seed | Nominal p<=0.05 | BH q<=0.05 within seed | Beats both controls |
|---|---:|---:|---:|
| 20270130 | 0 | 0 | 3 |
| 20270131 | 3 | 1 | 4 |
| 20270201 | 1 | 0 | 5 |

The only within-seed BH-positive result was bit 7 on seed 20270131: balanced accuracy 53.117%, p=0.002, q=0.026. It beat both controls on that seed. It did not replicate on the other two seeds. When all 39 tests across the three seeds are BH-adjusted together, there are zero significant results (smallest q=0.078). This is an isolated, post-hoc signal, not established leakage.

Raw artifact: GitHub Actions artifact 17293384481, from run 50449092274.

## Follow-up confirmation protocol

Because bit 7 was selected after inspecting the first run, the follow-up is explicitly a post-hoc replication attempt, not a new discovery test. Keep the same descriptor, 16-bin classifier, all-13-bit reporting and controls; increase each seed to 4,096 train + 4,096 test samples and 1,999 permutations. Use three new independent seeds: 20270202, 20270203, 20270204. Report per-seed BH across 13 bits and a global BH across all 39 follow-up tests. A failure to reproduce bit 7 ends this descriptor line of inquiry; do not retune bins or select another bit.

## Larger post-hoc follow-up results (completed 2026-12-19)

The follow-up ran successfully on commit `000d386b6240fc007565fa361b997a4959b240ed` (workflow run `50450867218`). All focused and full regression tests passed, all three 4,096/4,096 experiments completed, and the raw JSON artifact was uploaded (artifact `17294872349`).

| Seed | Nominal p<=0.05 | BH q<=0.05 within seed | Beats both controls |
|---|---:|---:|---:|
| 20270202 | 0 | 0 | 1 |
| 20270203 | 0 | 0 | 3 |
| 20270204 | 1 | 0 | 5 |

The post-hoc bit-7 results were:

| Seed | Balanced accuracy | p | Within-seed BH q | Beats both controls |
|---|---:|---:|---:|---|
| 20270202 | 49.567% | 0.8255 | 0.8943 | No |
| 20270203 | 49.448% | 0.7775 | 0.9080 | No |
| 20270204 | 50.218% | 0.1210 | 0.3932 | Yes |

Across all 39 follow-up tests, the smallest global BH-adjusted q-value is 0.689; there are zero globally significant results. Bit 7 did not replicate. This closes the fixed similarity-shape descriptor/classifier line as a negative result. No alternate bit, bin count, or descriptor should be selected from these same datasets.

The full ECC workflow also completed successfully (run `50450867161`); its arithmetic, coordinate, multipoint, targeted-confirmation, multiscale, grid-pyramid, and independent-seed steps all passed. The targeted ddx1 bit-42 follow-up within that run likewise failed to replicate across three seeds: balanced accuracy 51.576%, 50.135%, and 49.708%; permutation p-values 0.012, 0.459, and 0.661. Only the first seed passed both controls and the unadjusted p<0.05 threshold.

## Research disposition

Do not continue tuning geometric descriptors or classifiers. The current evidence does not support public-coordinate scalar-bit leakage. The next line should be mathematical: establish exactly which public transformations preserve or add information, and determine whether any proposed invariant can reduce a discrete-log candidate set with a proven bound. Any such claim must be tested against a generic DLP baseline and must not use secret-dependent Comb indices or reverse traces.
