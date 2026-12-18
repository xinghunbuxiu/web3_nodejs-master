# ECC Comb public-key inverse analysis

## Public input model

The fixed-point Comb table exposes six public basis points:

`T[k] = 2^(43*k) * G`, for `k = 0..5`.

A 256-bit scalar can therefore be written as six base-`2^43` limbs:

`d = a[0] + a[1]*2^43 + ... + a[5]*2^215`.

The final limb has at most 41 significant bits. The public key equation is:

`Q = a[0]*T[0] + a[1]*T[1] + ... + a[5]*T[5]`.

This is a change of representation of the ordinary scalar multiplication equation
`Q=dG`. It does not add six independent unknowns or six independent group
dimensions: each `T[k]` is a known scalar multiple of the same generator.

## Six-limb meet-in-the-middle experiment

A public-input-only candidate was added at `research/toy-comb-mitm.js`.
It receives only the toy curve, generator, target public key, subgroup order, and
six public basis points. The expected scalar is held by the parent test process
and is never sent to the candidate.

The candidate splits six small limbs into two groups of three:
- enumerate all low-half sums and store their encoded points;
- enumerate high-half sums;
- subtract each high-half point from Q and look for a low-half match;
- verify any recovered scalar by independently checking `dG = Q`.

The regression test `test/ecc-public-key-comb-mitm.test.js` checks all 18 nonzero
scalars in the order-19 toy group. For the toy setup it enumerates 8 low and 8
high combinations. This confirms the process boundary and the decomposition
mechanics; it is not evidence of a practical secp256k1 attack.

## secp256k1 cost estimate

For the actual 43-bit limb decomposition, a balanced 3+3 split has approximately:

- low half: `2^(43*3) = 2^129` combinations;
- high half: `2^(43*2 + 41) = 2^127` combinations.

The dominant enumeration/storage is therefore about `2^129`, while generic
Baby-step Giant-step for a 256-bit prime-order group is about `2^128` time and
memory. This direct limb MITM is not an improvement; its dominant side is roughly
twice the BSGS exponent's operation count in the idealized comparison, before
accounting for point encoding, hashing, and memory overhead.

The table's 64 precomputed entries are only a tiny subset of the possible limb
combinations. They cannot replace the `2^129`-entry low-half table. Treating
the six public basis points as independent dimensions does not reduce the search:
the scalar limbs still encode one unknown scalar in the same cyclic subgroup.

## Current conclusion

- The Comb table construction and scalar-bit mapping are now explicit.
- The six-limb decomposition is a valid public-key-only representation.
- A straightforward 3+3 meet-in-the-middle implementation is no better than
  generic BSGS at secp256k1 scale.
- The toy MITM test validates implementation mechanics only.
- No faster-than-generic public-key-only recovery has been demonstrated.

Further research should only promote a candidate if it reduces the measured
operation or memory exponent on independent blind public keys, while using no
secret-derived index, forward trace, or scalar-correlated metadata.
