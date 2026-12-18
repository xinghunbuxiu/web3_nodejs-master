# ECC visualization audit

This audit is separate from the arithmetic validation. It checks what the original
`Ecc/sketch2.js` actually plots.

## Findings

- The projection divisor is `2^252 - 1`. Since each secp256k1 field coordinate is
  below the field prime, integer division maps each coordinate into only 16 buckets
  (0 through 15). The chart therefore displays at most a 16 x 16 grid, not the
  high-resolution coordinate geometry.
- The source has 43 real tables, `p0` through `p42`, with 64 active points each.
  There are 2752 table entries but only 2710 distinct affine points: 42 points are
  repeated exactly twice at adjacent table-layer boundaries.
- The `allPoints` array in `sketch2.js` is `lookTables, p0, ..., p41`. The
  `lookTables` array is a duplicate of the p0 comb table, while p42 is omitted.
  The plotted 43 layers therefore do not represent the 43 distinct source tables.

## Interpretation

The apparent dense contour at this scale cannot be treated as evidence of a closed
cryptographic trajectory. The projection destroys nearly all coordinate precision,
and the plotted cloud contains a duplicated layer and omits the final source layer.
A visual loop must be re-evaluated from full-precision coordinates and with explicit
sequence semantics before it can be interpreted mathematically.

These findings concern the visualization and public precomputation data only. They
do not show a private-key recovery method or a weakness in secp256k1.
