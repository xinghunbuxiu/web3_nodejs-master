# Preregistered 2D coordinate-feature test for secp256k1 scalar bit 42

## Question

The previous targeted test used one feature, ddx1Top32, binned into 16 intervals. This experiment tests whether a simple two-dimensional interaction between the public sequence features ddx1Top32 and ddy1Top32 carries a reproducible signal for scalar bit 42.

## Fixed protocol

- Public point sequence: Q, Q+G, ..., Q+7G.
- Predictor inputs: only ddx1Top32 and ddy1Top32 from that public sequence.
- Each axis is divided into 8 equal-width top-bit bins; one extra sentinel bin handles invalid features. The classifier therefore has 9×9 cells.
- Each occupied cell predicts its training-set majority label. Unseen or tied cells use the global training majority.
- Target: scalar bit 42, retained only by the evaluator for labels.
- Training and test samples are generated from separate SHA-256 domain-separated seed streams.
- Controls: shuffled training labels, shuffled test coordinate pairs, and independently shuffled test y-features.
- Primary tests: held-out balanced accuracy, 999-permutation p-value, and performance above all three controls.
- Three fixed seeds: 20270110, 20270111, 20270112.
- 2,048 training and 2,048 independent test samples per seed.

## Interpretation limits

This is a predeclared, low-capacity interaction test, not a search over arbitrary models. A positive result would only indicate that this specific public feature pair predicts one scalar bit under this sampling protocol. It would not recover the private scalar, establish a practical reduction in the discrete-log search space, or prove a cryptographic break.

A negative result only rejects this particular 8×8 binned interaction model at the tested sample size. It does not prove that every conceivable public feature is independent of every scalar bit.

## Status

The implementation and tests are committed on the isolated research branch. Results will be added only after the focused CI run and raw artifacts have been inspected.
