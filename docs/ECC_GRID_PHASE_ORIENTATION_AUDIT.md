# ECC grid phase and orientation robustness audit

## Question

The earlier grid-pyramid experiment found that coarse 1000×1000 quantization preserves much of the global point-cloud geometry. This follow-up asks whether that apparent stability depends on an arbitrary grid origin or axis orientation.

## Protocol

- Inputs are public affine coordinates only.
- Deduplicate the 2,752 public Comb lookup entries by affine `(x,y)` first (2,710 unique points), then compare against two controls: 2,710 independently generated random public points and 2,710 sequential generator multiples.
- Map both datasets to the same 1000×1000 integer grid.
- Use seed-derived, independent random samples without replacement for both datasets; use the same sample size (128) for distance and nearest-neighbor metrics. Comb, random, and sequential controls use separate sampling seed domains.
- Evaluate downsampling factors 3, 5, and 10.
- For each factor, evaluate eight square symmetries: identity, quarter-turn rotations, reflections, and axis transpositions.
- For every orientation, sweep all integer phase offsets `(phaseX, phaseY)` in `[0,factor-1]²`.
- Record occupied coarse cells, pairwise squared-distance correlation, and nearest-neighbor identity retention.
- Use a fixed seed; repeat with independent seeds in CI before treating any group difference as stable.

## Interpretation constraints

Rotations, reflections, and axis swaps preserve Euclidean distances by construction. The substantive test is whether the distribution of quantization damage across grid phases differs consistently among Comb, random public points, and sequential generator multiples.

A phase-specific result is not a private-key signal. The experiment does not receive scalar labels, Comb indices, or secret-derived trajectories. It cannot recover a private scalar. Any apparent difference must survive independent seeds, matched sample sizes, and multiple-comparison controls before being treated as evidence of a Comb-specific geometric property.

## Status

The audit implementation and unit tests are committed on the isolated research branch. The next CI run will provide a three-dataset comparison with matched population sizes. No result is claimed until those artifacts have been inspected.
