# ECC Comb Arithmetic Validation

This branch adds an independent, dependency-free arithmetic test for the ECC tables in
`Ecc/points.js` and the comb implementation in `Ecc/eth.js`.

## Run

Requires Node.js with built-in `node:test` support:

```sh
npm test
```

No third-party package is used by the validation test itself.

## What is checked

1. The source contains 43 active tables (`p0` through `p42`), each with 64 points.
2. Every active point is on secp256k1: (y^2 = x^3 + 7 \pmod p).
3. Each table layer is the point-wise double of the preceding layer:
   (p_{i+1}[j] = 2p_i[j]).
4. The 64 entries in `p0` match the six-column comb construction:
   (T[a] = G + \sum_{c=0}^{5} a_c 2^{43c}G).
5. The precomputation offset is (-(2^{43}-1)G), cancelling the fixed (+G)
   included in each lookup entry.
6. A separately implemented double-and-add scalar multiplication agrees with the
   source comb procedure for zero, small values, bit-boundary values, fixed 256-bit
   vectors, and (n-1).
7. The bit-index recurrence in `multiplyPositive` is equivalent to appending the
   low bit of each extracted word.

## Current mathematical interpretation

The lookup table is not a list of unrelated points. It is a six-bit fixed-point comb
table with a fixed (+G) term. The 43 table layers are successive doublings of that
same table. The offset cancels the repeated fixed term, so the arithmetic computes
ordinary secp256k1 scalar multiplication.

The recurrence in the source does not need an explicit `& 1` on
`secretBit`: its two XOR/shift operations reduce the appended contribution to the
low bit. This test protects that equivalence against accidental changes.

## Scope and limits

These tests validate the point tables, offset, and scalar multiplication arithmetic.
They do **not** demonstrate a private-key recovery method, a weakness in secp256k1,
or useful information leakage from the plotted coordinates.

The 4-bit plot projection is a lossy visualization: it maps each coordinate to one
of 16 integer buckets. Any visual loop or contour must be re-tested at higher
precision and against shuffled/control data before it can be interpreted as a
cryptographic property.

The tests deliberately do not change the original ECC implementation or its
visualization. They are a separate verification layer.
