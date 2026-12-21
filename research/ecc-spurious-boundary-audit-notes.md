# Combined boundary-discovery stress test

This experiment extends the seven-piece ECC trajectory reconstruction audit with two observation defects:

- independently missing copies of true shared boundary observations;
- one inserted spurious point in each adjacent segment's search window.

Coordinates are quantized at several grid widths. Candidate joins are searched as ordered subsequences over lengths 3–6, and similarity fitting is compared with affine least squares. The artifact records the raw candidate rankings and per-condition summaries.

All inputs are synthetic trajectories generated from secp256k1 scalar multiplication. This validates a geometric stitching procedure under controlled assumptions; it does not recover private scalars, infer unknown point order, or establish performance on rasterized screenshots.
