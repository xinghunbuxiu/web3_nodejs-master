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
- `--cell-size 1`: retain every foreground pixel as a point.
- Larger cells aggregate stroke pixels into local centroids, reducing point density.
- `--min-pixels` filters sparse bins.

The JSON preserves source dimensions and pixel coordinates and also provides normalized
coordinates `u,v` in [0,1]. The SVG is a point-cloud diagnostic rendering, not a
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
