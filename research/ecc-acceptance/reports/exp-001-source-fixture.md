# EXP-001 · Source-faithful synthetic 43-state fixture

Date: 2026-12-22  
Status: **MATHEMATICAL FIXTURE ACCEPTED · BROWSER RENDER NOT RUN**

## Fixture identity

- Schema: `ecc-public-synthetic-trajectory/v1`
- Curve: secp256k1
- Seed: `20261222`
- Source implementation: `Ecc/eth.js`
- Source table: `Ecc/points.js`
- Public data: `research/ecc-gallery/data/exp-001-source-fixture.json`

The fixture contains 43 affine points, one for each forward comb round. The synthetic scalar is not serialized. The data file contains only position labels and affine coordinates, plus source and validation metadata. It does not contain lookup indices or the separate 85-entry residual/summand display sequence.

## Generation and verification

1. Reproduced the source's width-6, 43-round digit extraction and update order.
2. Parsed the 65-entry `p0` table from `Ecc/points.js`.
3. Compared the 65 parsed entries from `Ecc/eth.js`'s `lookTables` with `p0`: exact entrywise match.
4. Generated the 43 intermediate R states in source order.
5. Applied the offset entry only after round 43.
6. Compared the offset-adjusted final point with an independent secp256k1 scalar multiplication: **PASS**.
7. Checked that the exported JSON contains exactly 43 consecutively labelled positions.

## Display contract

The experiment page draws a connected affine-coordinate view of these 43 known, forward-generated states. It uses one shared scale for both axes and centers the displayed bounding range, preserving the affine x/y aspect ratio; it does not modify the stored coordinates. The path order is the fixture's supplied forward order. The terminal state is highlighted.

The separate 85-entry `pnDisplaySequence` is not used by this view. That sequence alternates residual states and removed summands and must not be described as a continuous 43-state R trajectory.

## Acceptance boundary

- Source table parity: **PASS**
- 43-state fixture count and order: **PASS**
- Final offset point vs independent multiplication: **PASS**
- Scalar omitted from exported data: **PASS**
- Browser runtime, responsive layout, screenshot: **NOT RUN**
- Historical H5 reproduction: **NOT CLAIMED**

This experiment validates a deterministic synthetic forward fixture and its data provenance. It makes no claim about recovering a scalar from a public key or from geometric observations.
