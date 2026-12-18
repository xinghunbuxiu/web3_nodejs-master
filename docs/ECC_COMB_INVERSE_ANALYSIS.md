# ECC Comb public-key inverse analysis

## Public input model

The fixed-point Comb table exposes six public basis points:

`T[k] = 2^(43*k) * G`, for `k = 0..5`.

A 256-bit scalar can be written as six mixed-radix limbs with widths
`[43, 43, 43, 43, 43, 41]`. The public key equation is
`Q = sum(a[k] * T[k]) = dG`. These are six representations of one scalar
in the same cyclic subgroup, not six independent unknown dimensions.

## Six-limb meet-in-the-middle experiment

`research/toy-comb-mitm.js` is a public-input-only toy candidate. Its child
process receives the toy curve, generator, target public key, subgroup order,
six public basis points, and six limb widths. The expected scalar remains in
the parent test process and is never sent to the candidate.

The candidate divides the six limbs into contiguous groups of three. It sums
the actual widths on both sides, stores the smaller side, enumerates the larger
side, subtracts each search-side point from Q, and looks up a matching table
point. Any recovered scalar is independently checked with `dG = Q`.

The table side is now selected dynamically:
- equal side widths select the low side deterministically;
- if the high side has fewer bits, the high side is stored;
- if the low side has fewer bits, the low side is stored.

The candidate reports `tableSide`, `tableBits`, `searchBits`,
`tableEnumeratedEntries`, `tableUniqueEntries`,
`searchEnumeratedEntries`, and `totalEnumeratedEntries`. This separates
enumeration work from unique hash-table occupancy.

The regression suite `test/ecc-public-key-comb-mitm.test.js` checks all 18
nonzero scalars in the order-19 toy group for both equal-width limbs and an
asymmetric `[2, 2, 2, 1, 1, 1]` split. In the asymmetric case the high side
is only 3 bits, so the expected behavior is to store its 8 combinations and
enumerate the low side's 64 combinations. This validates the side-selection
logic and public-input process boundary, not a practical secp256k1 attack.

## secp256k1 cost estimate and implementation boundary

For the actual widths `[43, 43, 43, 43, 43, 41]`, a 3+3 split gives:
- low side: 129 bits, or `2^129` combinations;
- high side: 127 bits, or `2^127` combinations.

With dynamic table-side selection, the smaller high side can be stored
(`2^127` entries) and the larger low side enumerated (`2^129` candidates).
Generic BSGS for a 256-bit prime-order group is approximately `2^128` time
and `2^128` table entries. Thus this split saves one exponent in idealized
table size while costing one exponent more in enumeration work. It is not an
overall asymptotic improvement over BSGS.

The toy candidate has strict toy limits and refuses large curve/order inputs.
It is not a secp256k1 search implementation. The theoretical `2^127` table
would also be far beyond practical memory. The public Comb table's 64 entries
per layer cannot replace enumeration of the limb combinations.

## Current conclusion

- The Comb table construction and scalar-bit mapping are explicit.
- The six-limb decomposition is a valid public-key-only representation.
- The MITM implementation now chooses the smaller side for its table using
  the supplied limb widths.
- Toy tests exercise both balanced and unbalanced splits.
- No faster-than-generic public-key-only recovery has been demonstrated.

Any proposed improvement must reduce measured operation or memory cost on
independent blind public keys without secret-derived indices, forward traces,
or scalar-correlated metadata.
