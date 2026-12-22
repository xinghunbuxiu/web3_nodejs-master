# Raster image to point-cloud pipeline

The first image-input stage is now available as `research/image-to-pointcloud.py`.

## Run

Install Pillow, then run:

```bash
python -m pip install Pillow
python research/image-to-pointcloud.py input.png \
  --threshold 128 --polarity dark --cell-size 3 \
  --json output/points.json --svg output/points.svg
```

- `--polarity dark`: treat pixels at or below the threshold as foreground.
- `--polarity light`: treat pixels at or above the threshold as foreground.
- `--representation pixels`: retain every foreground pixel as an individual point.
- `--representation centroids` (default): aggregate stroke pixels into local centroids using `--cell-size`.
- `--representation skeleton`: pad the binary mask with one background pixel on every side, apply Zhang-Suen thinning, then crop the padding and retain each skeleton pixel as a point. Padding lets strokes touching the original image boundary participate in thinning. The result is a centerline approximation, not semantic understanding of the drawing. This is a centerline approximation, not a semantic understanding of the drawing. The JSON also reports 8-connected component count, endpoint count, regular-pixel count, isolated pixels, and junction count to help detect breaks and branches. It ranks up to 100 possible links between endpoints from different components using normalized gap distance and opposing outward-tangent alignment. A spatial hash prunes endpoint pairs beyond the configured maximum gap, avoiding a full all-pairs scan for typical sparse endpoint layouts. The helper validates its parameters and rejects ragged masks. These are review candidates only; the tool never joins strokes automatically.
- `--min-pixels` filters sparse centroid bins; it must remain `1` for pixel and skeleton modes, which preserve individual pixels.

The JSON records the selected representation, source dimensions and pixel coordinates and also provides normalized
coordinates `u,v` in [0,1]. `skeletonTopology` and `endpointConnectionCandidates` are populated only for skeleton mode; other modes return `null`. The SVG is a point-cloud diagnostic rendering, not a
reconstruction result.

## Experimental protocol

1. Preserve the original input; record its hash and never overwrite it.
2. Fix threshold, polarity, and cell size before evaluating candidate segment matches.
3. Inspect the SVG overlay to verify that the foreground mask represents the intended
   trace rather than text, axes, compression artifacts, or background texture.
4. Run boundary discovery only after extraction quality is acceptable.
5. Keep extraction failures and rejected matches in the report; do not silently discard them.

## Current limitation

The repository's existing ECC samples are numeric coordinate data in `Ecc/points.js`;
they are not a user-provided raster source image. No real raster input has yet been
validated through this pipeline. Synthetic fixtures can test the extractor mechanics,
but cannot establish performance on the target image. A real source image is required
before reporting real-image extraction or reconstruction accuracy.

This pipeline measures visible image geometry only. It does not infer or recover ECC
private keys.

## Representation comparison

For each real source image, run three fixed extractions: `pixels` (baseline), `centroids` (density reduction), and `skeleton` (centerline geometry). Compare foreground retention, point count, connected components, endpoints, junctions, endpoint-link candidate precision/recall, nearest-neighbor distances, and downstream segment-link precision/recall. Do not select a representation solely because it produces the cleanest-looking SVG; judge it against known source geometry or manually annotated landmarks.


### Deterministic endpoint diagnostics

Endpoint enumeration uses row-major coordinate order. This prevents Python set/hash iteration order from changing the orientation/order of equally ranked candidate pairs between runs; geometric scores are unchanged and candidates are never automatically joined.

## Image and coordinate conventions

- EXIF orientation is applied before measurement.
- Input is converted to RGBA, composited over white for luminance evaluation, and converted to grayscale.
- Pixels with alpha equal to zero are excluded from the foreground mask for both polarity modes. Partially transparent pixels are evaluated after white compositing.
- Pixel coordinates use the image origin at the top-left: x increases rightward and y increases downward. Normalized coordinates are `u=x/(width-1)` and `v=y/(height-1)` (with a denominator floor of 1 for one-pixel dimensions).
- The source SHA-256 is computed from the original file bytes, not the normalized or composited image.
- Skeleton topology uses 8-neighbor connectivity. This is a pixel-neighborhood summary; diagonal adjacency can affect local degree counts, so junction counts are diagnostics rather than a graph-theoretic proof of branch structure.

## Regression coverage

The GitHub Actions workflow `.github/workflows/image-pointcloud-tests.yml` runs deterministic Pillow fixtures for pixel preservation and hashing, centroid binning, a straight-line skeleton, edge-touching strokes, transparent dark/light polarity, and non-automatic endpoint-link diagnostics. These tests verify implementation invariants only; they are not a substitute for annotated real-image validation.


## Known-geometry benchmark

Run the deterministic synthetic-line benchmark with:

```bash
python research/image-pointcloud-benchmark.py --output output/geometric-benchmark.json
```

The benchmark currently evaluates 30 single-line fixtures: two square resolutions (128 and 256 pixels), three stroke widths (1, 3, 5 pixels), and five orientations (0°, 30°, 45°, 60°, 90°). Each fixture has an analytically defined line segment. It reports skeleton-to-ideal-segment mean/median/p95 distance normalized by image diagonal, endpoint error when exactly two endpoints are detected, connected-component correctness, symmetric skeleton/truth distance, and truth coverage within 1.5 pixels.

A separate topology suite evaluates four deterministic fixtures: a cross, a T-junction, a broken line, and a line with three isolated foreground noise pixels. It reports component count, endpoint count, degree-based junction pixels, crossing-number junction pixels, and isolated pixels. The topology summary compares observed component count, endpoint count, and junction presence against each fixture's known expected values. The CI run currently passes all four topology fixtures. Degree-based junction pixels are retained as a diagnostic only: diagonal 8-neighbor adjacency can inflate local degree along rasterized oblique lines. Crossing number is a complementary local diagnostic, not a universal graph-topology proof.

This is a controlled synthetic rasterization benchmark, not an annotated real-world image benchmark. The ideal geometry is the reference; rasterization and thinning can legitimately introduce pixel-scale endpoint and centerline deviations. Results must be interpreted per fixture as well as in aggregate. Synthetic fixture success must not be presented as real-image accuracy. The CI smoke test runs a smaller six-fixture subset to keep regression feedback fast.


### Deterministic degradation benchmark

The full CI benchmark also evaluates five controlled degradations at 96×96 pixels with a 3-pixel source stroke: a 7×7 interruption, eight isolated black salt-noise pixels, four short white pepper-noise interruptions, Gaussian blur (radius 1.0), and JPEG quality 35 with 4:2:0 subsampling. These are deterministic diagnostic fixtures, not a statistically representative noise study.

Verified CI results (run [50999232524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232524)):

| Degradation | Components | Endpoints | Truth coverage ≤1.5 px | Symmetric mean distance / diagonal |
|---|---:|---:|---:|---:|
| 7×7 gap | 2 | 4 | 86.15% | 0.001947 |
| 8 isolated salt pixels | 9 | 2 | 98.46% | 0.015518 |
| Four pepper interruptions | 5 | 10 | 80.00% | 0.002290 |
| Gaussian blur | 1 | 2 | 96.92% | 0.000344 |
| JPEG quality 35 | 1 | 2 | 98.46% | 0.000229 |

The salt-noise case is the clearest false-positive failure: eight isolated pixels are retained, reducing skeleton precision to 88.57% and increasing the symmetric distance. Pepper interruptions produce five components and ten endpoints, so the topology diagnostics expose the breaks rather than concealing them. The gap fixture likewise remains two components with four endpoints. Blur and this particular JPEG fixture preserve one component and two endpoints, but this single setting does not establish general compression robustness.

Do not automatically remove small components or connect nearby endpoints based on these results. A minimum-component-size filter can erase legitimate short marks, while automatic gap repair can invent geometry. Any cleanup should be evaluated as a separately configurable stage against both noise rejection and preservation of small true features.


### Tiny-feature cleanup stress test

The CI stress benchmark adds separate true features of 1, 2, 3, and 4 pixels to a 71-pixel main stroke, plus eight distant isolated specks and one noise pixel placed near the true feature. It compares the unfiltered skeleton, component minimum sizes 2–5, and four local-density settings. These are deterministic synthetic fixtures, not real-image validation.

Verified CI run [51003709848](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003709848):

| True feature length | Component min 2 | Component min 3 | Component min 4 |
|---:|---:|---:|---:|
| 1 px | removed | removed | removed |
| 2 px | preserved | removed | removed |
| 3 px | preserved | preserved | removed |
| 4 px | preserved | preserved | preserved |

For the 1-pixel feature, every tested filter that removes isolated specks also removes that feature. This demonstrates an information limitation of size-only filtering: without additional image context or semantics, a one-pixel mark and a one-pixel isolated noise sample have the same local evidence. The density radius-2 settings also retain the deliberately nearby noise pixel because it lies within the neighborhood of the true feature. A radius-1.5 setting removes it in this fixture, but that result is not a general guarantee.

No cleanup strategy is promoted to production default. Preserve the raw mask and expose cleanup as an optional, auditable derived layer. For ambiguous components, retain provenance and allow review rather than silently deleting them. Real-image validation with annotated small marks and noise remains outstanding.


### Non-destructive component audit

`component_audit(mask, near_distance=3.0)` reports each 8-connected component's pixel count, bounding box, centroid, nearest other component's bounding-box gap, and review reasons. Single-pixel components, components of at most three pixels, and components whose bounding boxes are nearby are marked as review candidates. The input mask is never modified, and the result explicitly reports `sourceMaskModified: false`.

The proximity measure is a bounding-box gap, not an exact nearest-pixel distance; it is a coarse review signal and can flag elongated or irregular components whose actual strokes are farther apart. It must not be interpreted as evidence that two components belong together. This audit is deliberately separate from extraction and cleanup: all raw points remain available, and no candidate is deleted or joined.


### Local tangent direction field

Skeleton mode now includes `localTangentField`, a non-destructive local PCA diagnostic. For each foreground skeleton pixel, it gathers foreground coordinates inside a circular radius (default 4 pixels), computes the 2×2 coordinate covariance matrix, and reports the principal-axis angle, neighborhood sample count, and anisotropy confidence `(lambda_max-lambda_min)/(lambda_max+lambda_min)`. The angle is an unoriented axis in [0°,180°), using image coordinates (x right, y down). A neighborhood below the minimum sample count is marked `insufficient_support`; a nearly isotropic covariance is marked `isotropic` rather than assigned a confident direction.

The direction field does not modify the mask, remove pixels, infer semantic stroke identity, or connect endpoints. At crossings, mixed directions can reduce anisotropy; this is a local diagnostic, not a universal junction detector. Radius changes the spatial scale: larger neighborhoods smooth local curvature but may mix nearby strokes. Short features may not provide enough samples. The default parameters are initial measurement settings, not tuned production thresholds. Tests cover horizontal, vertical, diagonal, crossing-center, and insufficient-support fixtures; real annotated images remain necessary for external validity.


### Curvature and neighborhood-scale checks

Curved synthetic centerlines are included in the regression suite to ensure local PCA directions vary along a bend rather than being treated as one global straight axis. The neighborhood radius is an explicit measurement scale: a smaller radius follows local changes more closely but has fewer samples and is more sensitive to rasterization; a larger radius is more stable on noisy pixels but can mix curvature or nearby strokes. These tests establish behavior on constructed curves only, not accuracy on unannotated real handwriting or diagrams.


### Local multi-direction orientation diagnostics

Skeleton mode also emits `localOrientationDistribution`. It builds undirected 8-neighbor skeleton edges, suppressing diagonal edges when an orthogonal foreground bridge already connects the same corner pair. For each skeleton pixel, edge midpoints inside a configurable circular radius contribute to an unoriented [0°,180°) histogram. The default uses 18 bins (10° each), light circular smoothing, a relative peak-strength threshold, and a minimum angular separation between peaks.

The output includes the local edge sample count, normalized histogram entropy, peak angles and strengths, and a coarse single/multi-direction status. Straight lines should produce one dominant axis; crossing and T-shaped neighborhoods can expose two axes. This is a local distribution summary, not a stroke decomposition: curved strokes can broaden or split a peak, nearby parallel strokes can merge, and rasterization can alter bins. Thresholds are explicit diagnostics, not learned universal constants.

The orientation distribution does not alter the mask, point set, or tangent field and does not join components or infer missing geometry. Synthetic tests cover a straight line, a cross, a T-junction, nearby parallel but disconnected strokes, two collinear fragments separated by a gap, remote isolated noise, and invalid inputs. The gap fixture verifies that a local neighborhood does not infer a missing bridge; remote noise outside the radius does not contaminate the local histogram; and increasing the radius increases available edge support while preserving the dominant axis in this straight-line fixture. These are locality checks on constructed masks, not general noise-robustness guarantees. The source mask remains unchanged. A short attached spur fixture additionally compares permissive and conservative peak ratios: the lower threshold is expected to expose a secondary direction, while the higher threshold suppresses it in this constructed case. This demonstrates a precision/recall trade-off, not a universal rule for classifying spurs; a real branch and a raster artifact can be geometrically indistinguishable without external context. Real annotated raster validation remains outstanding.


### Local orientation peak sensitivity sweep

Run the synthetic parameter sweep with:

```bash
python research/image-pointcloud-orientation-stress-benchmark.py --output output/orientation-sensitivity.json
```

The sweep varies neighborhood radius (3.0, 4.5, 6.0 px), relative peak threshold (0.20, 0.30, 0.45, 0.60), attached-branch length (2, 3, 4, 6, 8 px), and branch angle (30°, 45°, 60°, 90°). It reports second-direction detection recall on 240 known attached-branch cases and false multi-direction detections on five straight controls (0°, 30°, 45°, 60°, 90°) per parameter combination. Oblique straight controls matter because rasterized stair-step lines can contain multiple local pixel-edge directions despite having one ideal geometric axis. CI stores the full parameter-level report as `image-pointcloud-orientation-stress-benchmark`.

Interpretation is deliberately narrow: this measures whether the histogram exposes a second geometric axis near a known junction. A short real branch and a short attached raster artifact can have identical pixels; no threshold can determine their semantic origin without additional evidence. The benchmark therefore does not recommend a universal threshold, perform branch cleanup, join components, or modify the source mask. Real annotated images are still required before making production accuracy claims.
