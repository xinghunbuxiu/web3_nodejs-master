# Coarse ECC coordinate-grid candidate-space estimate

## Question

If only a coarse `W × W` coordinate cell is retained for a public secp256k1 point, can the curve equation normally identify one point inside that cell?

## Model

secp256k1 has a prime-order group with (N) points including the point at infinity. Public affine points therefore number (N-1). If their coordinates are approximately distributed across the field and a coordinate grid has (W) bins per axis, there are (W^2) coordinate cells.

The mean number of public curve points per cell is approximately

[
rac{N-1}{W^2}.
]

This is an expectation over cells, not a claim that every individual cell has exactly that many points. It gives the right scale for the ambiguity remaining after the coarse cell pair is known.

## Results for the 1000-pixel grid pyramid

| Grid representation | Coarse width (W) | Approx. expected curve points per cell |
|---|---:|---:|
| Original 1000 × 1000 | 1000 | ((N-1)/1,000,000) |
| 1000 downsampled by 2 | 500 | ((N-1)/250,000) |
| 1000 downsampled by 3 | 334 | ((N-1)/111,556) |
| 1000 downsampled by 5 | 200 | ((N-1)/40,000) |
| 1000 downsampled by 10 | 100 | ((N-1)/10,000) |

For the 1000 → 333 remainder 1 experiment, the actual coarse grid width is 334. The expected number of curve points compatible with a coarse cell pair is on the order of (2^{239}), not one.

The curve equation supplies one constraint on the two coordinates. It does not generally collapse a cell whose x- and y-intervals each cover roughly (p/334) field elements to a unique point. This is fundamentally different from the integer-division experiment where each coordinate quotient retained all but at most 255 low-order integer units.

## Interpretation

This estimate explains why the earlier quotient-only uniqueness result does not transfer to the display-grid experiment:

- Integer quotient at scale 256: each coordinate's uncertainty is at most 255 field-coordinate units.
- 1000 → 333 display grid: each coordinate interval is roughly (p/334) wide.
- The latter leaves an astronomical number of expected curve points in a typical coordinate-cell pair.

This is a candidate-space estimate, not a private-key attack and not an exact occupancy measurement for any selected cell. The full affine public key still exposes exact x and y coordinates; neither coarse gridding nor reconstructing coordinates from a grid cell reveals the scalar (d).

## Reproduce

```sh
node --test test/ecc-grid-quotient-candidate-estimate.test.js
printf '{"gridWidth":334}\n' | node research/ecc-grid-quotient-candidate-estimate.js
```
