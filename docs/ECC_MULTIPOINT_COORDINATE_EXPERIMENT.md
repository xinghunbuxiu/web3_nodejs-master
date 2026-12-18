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

All arithmetic is exact BigInt arithmetic over the secp256k1 field.

## Controls and split

The experiment uses a deterministic 80/20 held-out split, a shuffled-label control, and a cross-sample shuffled-coordinate control. The 13 tested scalar bit positions match the previous coordinate leakage audit. Run independent seeds; do not select features on the held-out data and then report the same data as confirmation.

## Interpretation constraint

Every Q+jG is a deterministic public transformation of Q. The sequence cannot increase information-theoretic entropy about the scalar. It may nevertheless expose a feature that a restricted statistical predictor can exploit. Any apparent advantage must beat both controls and replicate across independent seeds. This is a diagnostic, not a private-key recovery method.

## Execution

`node research/ecc-multipoint-coordinate-audit.js` accepts JSON on stdin, for example:

```sh
printf '{"samples":512,"seed":"20261221"}\n' | node research/ecc-multipoint-coordinate-audit.js
```

GitHub Actions archives per-seed JSON output as an artifact.
