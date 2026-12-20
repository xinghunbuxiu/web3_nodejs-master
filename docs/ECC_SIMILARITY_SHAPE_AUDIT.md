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

## Fixed-aspect multi-scale trajectory audit (2026-12-20)

A separate coordinate-geometry experiment was added in
`research/ecc-trajectory-scale-audit.js`. It constructs secp256k1 addition paths using the repository's width-6,
43-column comb layout. Each column digit selects a subset of the six basis
points `2^(43k)G`; the selected point is then doubled by the column index.
The 43 interleaved six-bit digits are derived from a uniformly seeded scalar
in `[1,n-1]` and are checked to reconstruct that scalar exactly.

This reproduces the scalar-to-comb contribution structure. It still does not
replay the historical `calcPnPoints()` residual/subtrahend ordering: the original
`var14` digit sequence was not persisted with the hard-coded endpoint, so the
exact old trace cannot currently be reconstructed from that endpoint alone.

The audit compares the original affine coordinates with integer floor-divided
coordinates at powers-of-two scales from 1 through `2^224`. It uses one shared
coordinate unit and one shared aspect ratio for both axes; it does not independently
auto-fit X and Y as the original plotting page does. Quantized coordinates are
mapped back into the original coordinate unit before measuring normalized point
error and the fraction of distinct vertices retained.

The mathematical baseline is straightforward: exact uniform real scaling
preserves every point and every segment ratio of a fixed polyline. Integer
division adds at most one scaled unit of error per coordinate; relative shape
error therefore grows as the path's span approaches the quantization resolution.
This is a generic coordinate-geometry property, not an ECC-specific group
invariant and not evidence of a private-scalar shortcut.

The CI sweep uses three deterministic seed domains, 32 paths per seed, and
records per-scale RMS/max normalized error plus unique-vertex retention. The
experiment deliberately does not claim to reproduce the original 85-vertex
alternating residual/subtrahend trace. A subsequent source-faithful replay
requires the original per-round `var14` values (or the scalar used to generate
them), which are not currently stored with the endpoint.
