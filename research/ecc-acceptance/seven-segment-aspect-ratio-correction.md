# Aspect-ratio correction — seven-segment viewer

Status: **CODE UPDATED / NUMERIC CONTROL RECHECKED / BROWSER NOT RUN**

## Issue found

The first viewer version normalized x and y independently to their own min/max ranges. That makes every cloud fill a square regardless of its original affine bounding-box aspect ratio. This is anisotropic scaling: it can stretch or compress the silhouette and therefore contaminate any later judgment about whole-shape similarity.

## Correction

The viewer now computes one shared scale from the larger of the x-span and y-span, centers both axes in the unit square, and then quantizes. The same affine-to-screen scale is applied to x and y, so aspect ratio is preserved. The page footer and panel descriptions now state this projection rule.

## Recheck

The public synthetic fixture remains G, 2G, ..., 43G. Recomputed with the corrected shared-scale transform:

| Grid | Occupied cells | Collision excess |
|---:|---:|---:|
| 16 × 16 | 41 | 2 |
| 64 × 64 | 43 | 0 |
| 256 × 256 | 43 | 0 |

The counts happen to match the previous independent-axis normalization for this fixture. That does not mean the transforms are equivalent; the displayed geometry is now aspect-preserving.

The calculation was rerun in Node.js using BigInt secp256k1 arithmetic and the same six-decimal normalized-coordinate quantization as the page.

## Acceptance status

- Shared-scale projection implementation: **INSPECTED**
- Independent numeric recomputation: **PASS**
- Collision counts: **PASS**
- Actual browser rendering / screenshot comparison: **NOT RUN**
- Historical H5 trace reproduction: **NOT RUN**

## Why this matters

The earlier viewer could be useful for testing cell collisions, but its independently normalized axes were unsuitable for judging geometric silhouette similarity. Future visual comparisons must use the corrected aspect-preserving transform and must keep full-precision affine coordinates separate from screen coordinates.
