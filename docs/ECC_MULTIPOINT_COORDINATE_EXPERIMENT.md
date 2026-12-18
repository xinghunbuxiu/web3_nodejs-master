# ECC multi-point coordinate sequence experiment

## Question

Does the public sequence Q, Q+G, ..., Q+7G expose coordinate-difference or finite-field-slope features that improve held-out prediction of scalar bits?

## Input boundary

The feature extractor receives only eight public curve points. Scalar values are held by the evaluator solely to generate labels. Candidate features never receive scalar, Comb index, precomputation trace, or secret-derived intermediate state.

## Features

- Initial point x/y high 32 bits.
- First coordinate differences modulo p.
- Second coordinate differences modulo p.
- Consecutive chord slope modulo p: (y[i+1]-y[i])/(x[i+1]-x[i]).
- Difference between consecutive slopes modulo p.
- Modular sum of every sliding four-value cross-ratio window over all eight x-coordinates.
- Modular sum of every sliding four-value cross-ratio window over all seven consecutive chord slopes.

All arithmetic is exact BigInt arithmetic over the secp256k1 field. The cross ratio is `(a-c)(b-d)/((a-d)(b-c)) mod p`; each feature sums all overlapping four-value windows modulo p, so all eight points (and all seven connecting slopes) contribute. A zero denominator or vertical slope is encoded as `2^32`, a separate invalid bucket outside the complete uint32 value range (`0..2^32-1`); valid `0xffffffff` feature values remain representable. Cross ratio is invariant under a fractional-linear (Möbius) transformation of its four inputs, which gives an independent coordinate-structure diagnostic. This invariance does not imply that the transformed coordinates remain points on the original elliptic curve.

## Controls and split

The experiment uses a deterministic 80/20 held-out split, a shuffled-label control, and a cross-sample shuffled-coordinate control. Its deterministic xorshift PRNG (not cryptographically secure and used only for reproducible sampling) explicitly masks state to 256 bits after each operation; a fixed-vector regression test prevents accidental growth of the BigInt state. The 13 tested scalar bit positions match the previous coordinate leakage audit. Run independent seeds; do not select features on the held-out data and then report the same data as confirmation.

## Interpretation constraint

Every Q+jG is a deterministic public transformation of Q. The sequence cannot increase information-theoretic entropy about the scalar. It may nevertheless expose a feature that a restricted statistical predictor can exploit. Any apparent advantage must beat both controls and replicate across independent seeds. This is a diagnostic, not a private-key recovery method.

## Execution

`node research/ecc-multipoint-coordinate-audit.js` accepts JSON on stdin, for example:

```sh
printf '{"samples":512,"seed":"20261221"}\n' | node research/ecc-multipoint-coordinate-audit.js
```

GitHub Actions archives per-seed JSON output as an artifact.

## Exact recurrence for each public step

For a public point (A_j=(x_j,y_j)=Q+jG) and fixed (G=(x_G,y_G)), except for the point-at-infinity / vertical exceptional case, the affine group law gives

```
lambda_j = 3*x_j^2 / (2*y_j) mod p, if A_j = G (point doubling)
lambda_j = (y_j - y_G) / (x_j - x_G) mod p, otherwise
x_(j+1) = lambda_j^2 - x_j - x_G mod p
y_(j+1) = lambda_j * (x_j - x_(j+1)) - y_j mod p
```

Consequently the measured first differences are not independent observations:

```
Delta_x(j) = x_(j+1) - x_j mod p
Delta_y(j) = y_(j+1) - y_j mod p
```

They are algebraic functions of the same starting public point and fixed generator. When consecutive points have equal x-coordinates, the implementation distinguishes point doubling (same y-coordinate, tangent slope `3x²/(2y)`) from inverse points (opposite y-coordinates, vertical chord encoded in the separate invalid bucket `2^32`). It never attempts to invert zero in the field. A regression vector with `Q=G` verifies the first chord from `G` to `2G`; a separate repeated-point fixture exercises the tangent branch directly. Feature extraction rejects infinity/malformed points rather than silently coercing missing coordinates. Scalar sampling is bounded to `1 <= d <= n-8`, so all eight points `Q+jG` remain affine and do not cross the group-order boundary.

## Current execution status

The latest source and test changes include affine-point guards, a bounded scalar interval, an independent test of the public-step affine recurrence, finite-field cross-ratio features with a Möbius-invariance regression test, and a bounded 256-bit deterministic PRNG with fixed-vector coverage. The cross-ratio features aggregate all overlapping four-value windows, ensuring every x-coordinate and every one of the seven connecting slopes contributes. GitHub Actions has repeatedly created the job without assigning a runner (the latest job has `steps: null` and `logs_url: null`). This is an Actions execution/runner issue, not a passing test and not evidence about the experiment. Do not report numerical results until a runner actually executes the Node.js test and experiment steps.


## Regression clarification

For the sequence `Q, Q+G, ...`, choosing `Q=G` makes the first pair `G, 2G`; its slope is a chord, not the tangent at G. The tangent formula is used only when the two adjacent affine points are identical. Tests now cover these as separate cases, preventing a test fixture from mislabeling a chord as a tangent.
