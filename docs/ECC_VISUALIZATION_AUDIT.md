# ECC visualization audit

This audit is separate from the arithmetic validation. It checks what the original
`Ecc/sketch2.js` actually plots.

## Findings

- The projection divisor in `Ecc/sketch2.js` is `2^236 - 1` (59 hexadecimal `f`
  digits), not `2^252 - 1`. A 256-bit field coordinate can therefore map to values
  up to `2^20`, giving up to `2^20 + 1` integer buckets per axis. The original chart
  is still a lossy integer projection, but the earlier claim that it collapses the
  cloud into a 16 x 16 grid was incorrect.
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

At 4 bits per coordinate, the separate high-bit audit compresses 2752 entries into
at most 256 cells. At 12 bits and above, all 2710 distinct source points remain distinct. The
42 repeated entries are source-table boundary duplicates, not collisions introduced
by the high-bit projection.

This is a point-cloud resolution check, not a trajectory-recovery result. It says
nothing about whether an unknown scalar can be inferred from a public point.


## Exact structure of the 43 public comb layers

The source tables have a stronger relationship than a generic point-cloud resemblance.
For every lookup index j in 0..63 and every layer i in 0..42, direct secp256k1
field arithmetic verifies:

`p_i[j] = 2^i * p_0[j]`

The regression check covers all 43 x 64 = 2752 layer entries. It computes
successive point doublings from the 64 active entries in p0 and compares full
256-bit affine coordinates against every source table entry. All 2752 comparisons
match.

There is an important storage detail: `Ecc/points.js` stores 65 entries in p0.
The first 64 are the comb lookup table. The 65th is the fixed offset point
`(ed7f09...09c33, ffd05c...da5b7)`, which the implementation also stores
separately as `precompute().offset`. It is not a valid 65th lookup index.
Tables p1 through p42 each contain exactly 64 lookup entries.

This means the 43 colored layers are not 43 independent clouds. They are 43
doubling scales of one 64-point base table. The repeated boundary coordinates
are a natural consequence of this construction: some entries in the base comb
table are themselves powers/doubles that coincide with entries in adjacent
layers.

### What the structure means for scalar recovery

The forward comb loop selects one of 64 points from the same base table per
iteration, then applies `R <- 2R + Q_i`. Equivalently, the public point before
the fixed offset is a weighted sum of selected base-table points:

`R = 2^42 Q_0 + 2^41 Q_1 + ... + 2 Q_41 + Q_42`.

Because each `Q_i` is itself one of the 64 public base points, the 43-layer
representation is redundant: it does not add 2752 independent basis points.
It is a structured representation of 43 hidden 6-bit comb selections. Recovering
those selections from the final public point remains a discrete-logarithm problem;
the public table by itself does not expose the selected indices. The relation
reduces the description of the table, but has not been shown to reduce the
cryptographic search complexity.

A new test, `test/ecc-comb-layer-structure.test.js`, verifies the exact doubling
identity and the offset metadata boundary. This is an arithmetic identity check,
not a public-key-only recovery result.


## Exact index ordering and scalar-bit mapping inside the lookup table

The original `precomb.js` contains the table-generation procedure. It sets
`width = 6`, `d = ceil(256 / 6) = 43`, starts with `pow2Table[0] = G`,
and repeatedly doubles each basis point 43 times:

`T[k] = 2^(43*k) * G`, for `k = 0..5`.

The 64 lookup points are a conventional binary subset-sum table with a nonzero
base point:

`P[index] = G + sum(bit_k(index) * T[k], k = 0..5)`.

This identity has been independently checked against all 64 stored lookup
coordinates using full-precision secp256k1 point addition and doubling. No
private scalar or forward-operation trace is used in the check.

The 65th p0 entry is the offset:

`Offset = G - T[1] = -(2^43 - 1) * G`.

It cancels the 43 copies of the baseline G introduced by the 43 lookup rounds.

The source's `secretIndex` recurrence appends the six scalar bits encountered
from high to low. Since the lookup index is a normal six-bit integer, its bit
`k` is the scalar bit at position `42 - i + 43*k` in round `i`, where
`i = 0..42`. Thus the selected lookup point is:

`Q[i] = G + sum(K[42 - i + 43*k] * 2^(43*k) * G, k = 0..5)`.

The forward loop computes `R <- 2R + Q[i]`. Expanding all 43 rounds gives
`(2^43 - 1)G` from the repeated baseline terms, plus each scalar bit
`K[j]` multiplied by `2^j G`. The fixed offset cancels the baseline, leaving
exactly `K * G`.

This resolves the lookup-table construction and the precise relationship
between each six-bit lookup index and the scalar bits. It explains why the
table has its observed binary-counter transition pattern. It does **not** solve
the inverse problem: given only `K*G`, recovering K remains the secp256k1
discrete-logarithm problem. The table is a public acceleration structure for
the forward multiplication, not an additional source of information about K.

The regression test `test/ecc-comb-lookup-index-structure.test.js` now checks
both the 63 transition steps and the direct six-basis formula for all 64 entries,
including the offset identity.


### End-to-end forward arithmetic regression

`test/ecc-comb-scalar-bit-layout.test.js` compares the table-driven comb routine
against an independently implemented double-and-add multiplier. The deterministic
fixtures include 0, 1, 2, 3, 7, a small nontrivial scalar, a fixed 256-bit scalar,
`n/2`, and `n-1`. All nine results match in the independent arithmetic run.

The regression also executes the original `secretIndex` XOR/shift recurrence and checks every round against the derived six scalar-bit positions. The comb routine processes 258 padded bit positions because `43 * 6 = 258`.
For a 256-bit scalar, positions 257 and 256 are zero padding; the remaining
positions are consumed exactly once. This validates the forward bit layout and
the fixed-offset cancellation. It is not a public-key-only private-key recovery
experiment.


## Correction: original sketch2 divisor

A direct re-read of the source literal establishes that `xyScale` is `2^236 - 1`.
The earlier 16-bucket interpretation confused the source divisor with a different
252-bit scale. Dividing a 256-bit coordinate by this divisor retains roughly 20
high-order bits (the quotient is at most `2^20`), so the chart is not a 16 x 16
projection. The 4/8/12/16/32/128/256-bit table above is a separate controlled
projection-resolution experiment and remains valid. The regression test now checks
the literal divisor and its quotient bound directly.
