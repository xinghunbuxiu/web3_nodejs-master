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

## Reverse-trace algebra

Let the 43 comb lookup points selected by the scalar bits be Q_0, Q_1, ..., Q_42. The forward routine repeatedly applies R <- 2R + Q_i, so before applying the fixed offset its result is

R = 2^42 Q_0 + 2^41 Q_1 + ... + 2 Q_41 + Q_42.

The reverse routine does not walk one continuous sequence of group-operation states. At iteration i = 1..42, it records the current remainder, separately records the term 2^(i-1) Q_(42-i+1), and subtracts that term. It therefore removes Q_42, 2 Q_41, ..., 2^41 Q_1 and ends at

R_final = 2^42 Q_0.

The displayed PnPoints array alternates between remainder states and subtracted terms. Drawing straight Euclidean segments between those entries does not turn them into elliptic-curve group-operation edges. The final remainder is not expected to be the point at infinity; it is the unremoved first comb contribution. Regression tests now verify this identity for several scalars.

## What this establishes

It explains the endpoint of this particular reverse procedure exactly. It does not establish a closed orbit, a private-key shortcut, or a public-key-only recovery technique. The lookup indices Q_i are derived from the scalar bits in the forward computation; they are not available merely from the public key.

## Coordinate-resolution audit

A second regression test counts distinct coordinate pairs after retaining the highest
4, 8, 12, 16, 32, 128, and 256 bits of each coordinate. The expected counts for the
2752 table entries are:

| Retained bits per coordinate | Distinct projected pairs |
|---:|---:|
| 4 | 256 |
| 8 | 2660 |
| 12 | 2710 |
| 16 | 2710 |
| 32 | 2710 |
| 128 | 2710 |
| 256 (full precision) | 2710 |

At 4 bits per coordinate, the projection compresses 2752 entries into at most 256
cells. At 12 bits and above, all 2710 distinct source points remain distinct. The
42 repeated entries are source-table boundary duplicates, not collisions introduced
by the high-bit projection.

This is a point-cloud resolution check, not a trajectory-recovery result. It says
nothing about whether an unknown scalar can be inferred from a public point.
