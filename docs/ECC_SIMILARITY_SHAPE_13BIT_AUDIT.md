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
