# ECC similarity-shape audit

## Hypothesis

A local sequence of public points Q, Q+G, ..., Q+7G may have a coarse shape descriptor that is less dependent on the plotting origin and orientation than raw x/y coordinates. This experiment tests one fixed descriptor against scalar bit 42.

## Descriptor

For the eight affine public points, compute all 28 pairwise distances using shortest signed modular coordinate differences on each axis (the flat torus metric). Divide the sum of the 28 distances by the maximum pairwise distance. The result is dimensionless and invariant under modular translation, reflection, axis swaps and quarter-turns. It is also invariant under uniform scaling when the scaling does not change the selected modular geodesic branches.

This is a plotting-space descriptor, not an elliptic-curve group invariant. The modular torus metric is not the secp256k1 group law.

## Fixed evaluation protocol

- Feature extractor receives only the public points Q+jG, j=0..7.
- One descriptor, 16 fixed bins, one majority classifier.
- Evaluator-only target: scalar bit 42.
- Three fixed seed domains: 20270120, 20270121, 20270122.
- 2,048 training and 2,048 independently generated test samples per seed.
- 999 independent-test label permutations.
- Controls: shuffled training labels and shuffled test shape descriptors.
- Report held-out balanced accuracy, Wilson-based approximate interval, permutation p-value, control comparisons and descriptor-bin occupancy.

## Falsification and limits

A seed is not a success merely because accuracy exceeds 50%. It must beat both controls and pass the predeclared permutation threshold. Replication across all three seeds is required before treating the effect as reproducible.

A negative result rejects only this descriptor/classifier at this sample size. A positive result predicts at most one scalar bit and does not recover a private scalar or establish a practical discrete-log attack.

## Preregistered stride sweep (2026-12-20)

A follow-up tested ten fixed strides `[1,2,3,5,8,13,21,34,55,89]` using public sequences
`Q + j*(stride*G)`, for `j=0..7`. The target remained evaluator-only scalar bit 42.
Each of three independent seed domains used 2,048 training samples and 2,048 independent
test samples, the same fixed 16-bin majority classifier, and 999 permutations. The
familywise permutation test used the maximum statistic across all ten strides.

| Seed | Best stride | Held-out balanced accuracy | Familywise p |
|---|---:|---:|---:|
| 20270105 | 34 | 50.98% | 0.720 |
| 20270106 | 34 | 51.44% | 0.531 |
| 20270107 | 3 | 52.50% | 0.074 |

None of the three seed domains passed the predeclared 0.05 familywise threshold.
The apparent 52.50% result in the third domain is not significant after correcting
for the ten tested strides, and its best stride does not replicate in the other
two domains. This sweep therefore provides no statistically supported evidence
that these point-sequence shape descriptors predict scalar bit 42.

This is a negative result for this fixed stride set, descriptor, classifier, sample
size and target bit. It does not rule out every possible geometric representation.
It also does not constitute a private-scalar recovery experiment.

