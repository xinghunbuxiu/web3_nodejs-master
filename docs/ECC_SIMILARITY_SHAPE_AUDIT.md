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

## Source-faithful forward and reverse trajectory audit (2026-12-20)

The forward trajectory audit in `research/ecc-trajectory-scale-audit.js` now
replays the repository's `Ecc/eth.js` operation order exactly:
43 rounds of `R <- 2R + p0[digit]`, retaining each intermediate point, followed
by the `p0[64]` offset. The 43 interleaved six-bit digits are reconstructed
from each sampled scalar. The offset-adjusted endpoint is checked against an
independent scalar multiplication.

The source also stores `lastPoint = R` immediately before adding the offset.
Therefore `calcPnPoints()` starts from the pre-offset 43-round point, not the
final offset-adjusted public point. With `var14` containing the 43 round
digits, its 42 iterations use `var14[42]` down through `var14[1]`.
For iteration `i=1..42`, the subtrahend is
`2^(i-1) * p0[var14[43-i]]`. The final residual is exactly
`2^42 * p0[var14[0]]`. The alternating sequence contains 42 residuals
before subtraction, 42 subtrahends, and the final residual: 85 vertices.
This algebraic decomposition is now covered by an independent test against
the source-faithful forward construction. It describes a known-scalar
reconstruction of the trace; it is not a method for obtaining the digits from
an endpoint alone.

The multi-scale audit uses one shared coordinate unit and one shared aspect
ratio for both axes. It compares each original point with its integer
floor-quantized representation after translation normalization. Exact
`BigInt` remainder differences are computed before conversion to floating
point, avoiding cancellation when the normalized quantization error is much
smaller than the coordinate values. For divisor `2^b`, each coordinate's
quantization displacement is bounded by less than `2^b`; the normalized
Euclidean error is consequently bounded by
`sqrt(2) * 2^b / coordinateSpan`.

Earlier reports from the first source-faithful run used floating subtraction
of nearly equal normalized coordinates. Their zero errors at smaller scales
were precision artifacts and must not be interpreted as exact zero error.
The corrected integer-remainder implementation completed in CI run
`50571994769` for three independent seeds, each with 32 source-faithful
scalar trajectories. Mean normalized RMS errors averaged across the three
seeds were:

| Divisor | Mean normalized RMS error |
|---:|---:|
| 2^16 | 3.28e-73 |
| 2^32 | 2.27e-68 |
| 2^64 | 9.45e-59 |
| 2^96 | 4.03e-49 |
| 2^128 | 1.65e-39 |
| 2^160 | 7.23e-30 |
| 2^192 | 3.24e-20 |
| 2^224 | 1.34e-10 |

All reported 43-point paths retained 43 unique quantized points at these
scales. The errors are nonzero below the unscaled case and satisfy the
stated quantization bound. Their small magnitude follows from dividing
256-bit coordinate values by powers of two while measuring error relative
to the original coordinate span; it is a quantization-resolution result,
not evidence of a secret-dependent invariant or scalar recovery.

Exact uniform real scaling preserves a fixed polyline. Integer quantization
introduces bounded coordinate error. Neither fact is an ECC-specific group
invariant or evidence of a private-scalar shortcut. The separate question of
whether trajectories from different scalars share a reproducible shape
requires an independent cross-scalar comparison with a preregistered null
baseline; the within-trajectory quantization audit does not answer it.

## Preregistered cross-scalar trajectory alignment (2026-12-20)

A focused CI job tested whether independent scalar trajectories share an ordered
43-round shape after translation normalization and one positive uniform scale.
For each of 32 independently sampled valid secp256k1 scalars, the source-faithful
43 intermediate points were normalized by subtracting the path's minimum x/y
and dividing both axes by the same maximum-axis span. Corresponding round
indices were compared across all 496 path pairs. The null independently shuffled
the point order within each path, preserving each path's point cloud while
breaking round alignment. Each seed used 999 permutations.

| Seed | Observed mean pairwise RMS | Shuffled null mean | Null P05–P95 | Lower-tail permutation p |
|---|---:|---:|---:|---:|
| 20270111 | 0.591851 | 0.593416 | 0.591034–0.595588 | 0.121 |
| 20270112 | 0.595021 | 0.594640 | 0.592203–0.596942 | 0.579 |
| 20270113 | 0.598205 | 0.599627 | 0.596986–0.601912 | 0.186 |

None of the three independent seed domains passed the predeclared 0.05
lower-tail threshold. The observed statistic is not consistently smaller
than the shuffled-order null; in the second seed it is slightly larger.
Therefore this experiment provides no statistically supported evidence that
independently sampled scalar trajectories share a round-aligned shape under
translation plus uniform scaling.

The first attempt at this job had a shell JSON-escaping error: all three report
files silently used the script's default seed. Those reports were discarded.
The workflow input was corrected, and the table above comes from the corrected
run (50572350722), whose focused test and three-seed experiment steps passed.

This is a negative result only for the specified 43-point representation,
normalization, distance statistic, null, sample size and seed domains. It does
not rule out every possible geometric representation, and it does not test
private-scalar recovery directly.

## Exact round-transition residual (2026-12-20)

The source recurrence is `R_i = 2*R_(i-1) + p0[d_i]`, with the initial
previous point equal to the point at infinity. Therefore the exact group-law
residual `R_i - 2*R_(i-1)` is precisely `p0[d_i]`. Since the ordinary Comb
lookup table has 64 entries, a complete sequence of exact intermediate affine
points reveals each six-bit round digit by a 64-entry lookup. Reassembling the
43 digits in their interleaved bit positions reconstructs the scalar, and the
test independently verifies the corresponding public point.

## Sparse intermediate-checkpoint recovery (2026-12-20)

The full-trace residual can be generalized across a gap of (m) rounds.
For checkpoints (R_a) and (R_{a+m}), the source recurrence gives

[
R_{a+m}-2^mR_a
=sum_{t=1}^{m}2^{m-t}p0[d_t].
]

Each table point has the audited form

[
p0[d_t]=left(1+sum_{k=0}^{5}b_{t,k}2^{43k}ight)G,
quad b_{t,k}in{0,1}.
]

After subtracting the known bias ((2^m-1)G), the checkpoint difference is

[
sum_{k=0}^{5}B_k(2^{43k}G),qquad
B_k=sum_{t=1}^{m}2^{m-t}b_{t,k}.
]

For a short gap, each (B_k) is an (m)-bit coefficient. The audit splits
the six coefficients into two groups of three and uses a bounded
meet-in-the-middle lookup with (2^{3m}) entries per side. It then converts
the recovered coefficient bits back into the per-round six-bit digits and
verifies the reconstructed endpoint using the original recurrence.

The implementation in `research/ecc-sparse-checkpoint-audit.js` currently
limits each gap to at most five rounds (at most 32,768 entries per half-table).
The focused test covers gap lengths 1–4 directly and complete 43-round traces
with checkpoint strides 1–5. CI status is tracked in the linked workflow run;
the result should not be treated as validated until that job passes.

This is still an internal-state exposure result. It assumes exact affine
intermediate checkpoints and the known Comb table. It does not recover a
scalar from the final public point alone, and the bounded search cost grows
exponentially with the number of missing rounds.

This is a deterministic trace-disclosure result, not a geometric-shape
statistical effect. It requires all 43 exact intermediate points in source
order and the public lookup table. A final public point alone does not expose
the transition residuals. The experiment must therefore be interpreted as
an implementation side-channel / internal-state exposure audit: do not log,
export, or expose intermediate scalar-multiplication points to untrusted
callers. It does not provide an endpoint-only discrete-log method.


### Sparse exact-checkpoint Comb decoding extended to six rounds (2026-12-20)

The sparse-checkpoint audit now supports a maximum gap of six rounds. For a gap of length m, it solves

\[
R_{i+m}-2^mR_i-(2^m-1)G
=\sum_{k=0}^{5} c_k 2^{43k}G,
\qquad 0\le c_k<2^m.
\]

The six bounded coefficients are split into two groups of three and matched with a meet-in-the-middle table. Each half contains \(2^{3m}\) entries: 32,768 at m=5 and 262,144 at m=6. The decoded digit sequence is replayed against the exact endpoint before it is accepted.

The terminal pre-offset checkpoint is derived from the public key by subtracting the known Offset point. This does not make the public key alone sufficient: the other checkpoints are exact internal affine points. The experiment tests trace leakage under sparse sampling, not an endpoint-only discrete-log attack.
