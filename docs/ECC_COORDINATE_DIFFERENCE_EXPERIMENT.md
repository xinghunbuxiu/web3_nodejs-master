# ECC coordinate-difference experiment

## Question

Do scalar decrement, skipped-point offsets, or large-sample coordinate statistics
expose a repeatable relationship that can help recover a scalar from a public key?

## Experiment

`research/ecc-coordinate-feature-audit.js` generates secp256k1 public points
from deterministic pseudorandom scalars. It records only coordinate-derived
features for the diagnostic stage:

- high and low 32-bit slices of x and y;
- correlations of those slices with the evaluator's scalar least-significant bit;
- coordinate changes after adding public offsets (mG), for
  (m in {1,2^8,2^{43},2^{86},2^{129}}).

The scalar is retained by the evaluator loop and is not passed to a candidate
solver. The offsets are public constants. This is a diagnostic for obvious
coordinate leakage and difference regularities, not a recovery algorithm.

## Why decrement and skipped points matter

For any public offset m, the group law guarantees
(Q+mG=(d+m)G). Thus a known decrement or skip is simply a known scalar
translation. It can reveal structure only if the resulting *coordinates*
provide a shortcut to infer d; the group identity alone does not.

The x-coordinate is not additive:
(x(P+R) 
e x(P)+x(R) pmod p) in general. The affine addition slope
contains a modular inverse, so coordinate deltas should be measured rather
than assumed linear.

## Interpretation limits

- A finite-sample Pearson correlation near zero does not prove independence.
- A nonzero correlation is not a practical scalar-recovery algorithm.
- The audit uses one scalar label bit as a first leakage probe; a positive
  result must be replicated across independent seeds and held-out scalar sets.
- Follow-up work should evaluate mutual information, classifier accuracy,
  confidence intervals, and randomized-coordinate controls.
- No claim of improved secp256k1 discrete-log recovery is made by this experiment.
