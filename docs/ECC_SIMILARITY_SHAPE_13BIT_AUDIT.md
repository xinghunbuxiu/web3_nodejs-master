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