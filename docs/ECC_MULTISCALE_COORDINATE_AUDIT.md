# ECC multi-scale integer-coordinate geometry audit

## Question

Does a visually irregular point cloud retain a recognizable geometric shape when its integer coordinates are reduced by a common scale, and can the original point be reconstructed by expanding the reduced coordinates?

This experiment isolates ordinary integer quantization from elliptic-curve group operations.

## Definition

For each canonical secp256k1 coordinate, first choose a centered integer representative
\(z\in[-p/2,p/2]\). For integer scale \(s\ge2\), compute truncating signed division:

\[
z=sq+r,\qquad |r|<s.
\]

Both coordinates are decomposed independently. The exact reconstruction \(z=sq+r\) is guaranteed by integer division; it is not evidence of a hidden geometric route or a private-key search.

## What the code measures

- Exact quotient/remainder reconstruction for public affine points.
- Maximum coordinate remainder and its deterministic bound \(s-1\).
- Whether quotient coordinates accidentally satisfy the original curve equation. They are not assumed to be curve points.
- The squared coordinate quantization error, retained as exact integers.
- Pairwise squared-Euclidean-distance distortion before and after quantization, reported in integer parts per million (ppm) to avoid floating-point loss.
- Repeated runs under independent deterministic seeds.
- A bounded quotient-only reconstruction experiment: discard the true remainders, enumerate sign-consistent remainder pairs, and use the secp256k1 curve equation to count surviving public-coordinate candidates (scales up to 256, at most 128 points).

The public feature function `describePublicPoint(point, scales)` accepts only a public affine point. The audit harness creates sample points from random scalars, but those scalars are not passed to the feature extractor or used as labels.

## Important geometric qualification

Uniform scaling in the Euclidean plane preserves similarity before quantization. Integer division adds a bounded coordinate error, so sufficiently large geometric features may look approximately similar. However, secp256k1 coordinates are elements of a finite field, not measurements in a privileged Euclidean plane. The centered representative introduces a chart boundary, and field addition wraps modulo \(p\). A quotient map is not an elliptic-curve group homomorphism.

Thus this experiment can establish quantization bounds and characterize point-cloud appearance. It cannot establish that the reduced diagram preserves the elliptic-curve group structure.


> **Resolution warning:** scales 2–256 are tiny relative to 256-bit coordinate magnitudes. In the initial three-seed CI output, pairwise relative errors floored to 0 ppm. That is a metric-resolution limitation, not evidence of exact shape invariance. Use `ECC_GRID_PYRAMID_AUDIT.md` for a display-scale experiment such as 1000 → 333 remainder 1.

## Security boundary

Recovering \((x,y)\) from its quotient alone is underdetermined until the remainders are supplied; recovering it from quotient plus remainder is a tautological reconstruction. Neither operation yields the discrete logarithm \(d\). A private-key recovery claim still requires an algorithm that receives only public parameters and \(Q\), outputs \(d\), and verifies \(dG=Q\) on held-out keys.

## Run

```sh
node --test test/ecc-multiscale-coordinate-audit.test.js
printf '{"samples":512,"seed":"20261230"}\n' | node research/ecc-multiscale-coordinate-audit.js
```

## Quotient-only coordinate reconstruction result

The full validation workflow [#190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50437016745) tested the bounded remainder search using only each point's signed integer quotients and the public curve equation. Across three independent seeds (20261230, 20261231, 20270101), 128 public points per seed were tested at each of ten scales: 2, 3, 5, 7, 11, 16, 31, 64, 127, and 256.

- Total tested point/scale cases: 3 × 128 × 10 = 3,840.
- Curve candidates found: exactly 1 in every case.
- Unique coordinate reconstructions: 3,840 / 3,840.
- Cases with zero candidates: 0.

This uniqueness is expected from the experiment's unusually tight quotient: even at scale 256, each centered coordinate is known to within 255 integer units. It does not demonstrate a useful attack against an actual public key, which already publishes the complete coordinates. The 1000×1000 display-grid case remains a fundamentally different, much coarser problem.

This is a valid coordinate-reconstruction observation, but it is not a discrete-log result. At scale 64, the quotient still retains roughly 250 bits of each centered coordinate; the missing remainder is only bounded by 63. The curve equation selects the unique point from a tiny local neighborhood. An actual secp256k1 public key already exposes the full affine coordinates, so recovering those few discarded low-order coordinate units does not recover or constrain the private scalar in a useful way.

Do not confuse this integer-division experiment with the 1000 × 1000 display-grid experiment. A display-grid cell represents a vastly wider interval (roughly one-thousandth of the field range per axis), not a coordinate known to within 63 or 255 integer units. The two quantizers discard radically different amounts of information.

The follow-up implementation replaces the quadratic remainder-pair scan with an equivalent square-index lookup. The scale-256 results are included in Run #190 above.
