# ECC grid-pyramid shape audit

## Why this experiment exists

The integer quotient experiment divided 256-bit coordinates by small integers. That is not the same operation as shrinking a 1000-pixel diagram to 333 pixels. For a visualization, first map the finite field to a bounded display grid, then reduce the grid resolution.

## Mapping

For canonical field coordinate \(x\in[0,p-1]\) and display width \(W\):

\[
X=\left\lfloor\frac{xW}{p}\right\rfloor,\qquad
Y=\left\lfloor\frac{yW}{p}\right\rfloor.
\]

For downsampling factor \(s\):

\[
X=sX'+r_x,\quad Y=sY'+r_y,
\quad X'=\lfloor X/s\rfloor,\quad r_x=X\bmod s
\]

(and likewise for Y). Thus \(1000=3\cdot333+1\), and the coarse grid has 334 cells to retain the final partial bucket.

## Datasets

- The 2,752 public Comb lookup points (43 layers × 64 points; p0's extra Offset is excluded).
- A deterministic sample of random public secp256k1 points as a control.

For each dataset and factor, the audit reports occupied-cell collisions, exact reconstruction when remainders are retained, coordinate loss without remainders, pairwise squared-distance distortion, nearest-neighbor identity preservation, pairwise-distance correlation, and convex-hull vertex/area/perimeter stability. Pairwise-distance and convex-hull metrics use the same deterministic subset of at most 512 points, so the Comb table and random control are compared at matched sample sizes.

## Interpretation limits

This answers a visualization question: how much of the point-cloud geometry survives finite-resolution downsampling? It does not imply that the curve's group operation survives the map. Grid coordinates are display bins, not curve points. Recovering a point from its grid cell plus remainders is exact bookkeeping; recovering the discrete logarithm remains a separate problem.

## Run

\`\`\`sh
node --test test/ecc-grid-pyramid-audit.test.js
printf '{"seed":"20270102","gridWidth":1000,"randomSamples":512}\n' | node research/ecc-grid-pyramid-audit.js
\`\`\`
