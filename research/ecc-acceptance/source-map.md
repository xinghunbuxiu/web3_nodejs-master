# ECC source map — browser page and trajectory rendering

Branch: `research/ecc-math-validation`

Review status: **INSPECTED** (static source inspection only; browser execution and image reproduction are not yet accepted).

## 1. Actual browser entry points

| Page | Script order | What it selects |
|---|---|---|
| `Ecc/index.html` | `d3.v5.min.js` → `eth.js` → `points.js` → `sketch.js` | Main page using the `sketch.js` renderer |
| `Ecc/index1.html` | `d3.v5.min.js` → `eth.js` → `points.js` → `sketch1.js` | Alternate renderer |
| `Ecc/test.html` | jQuery, Flot, `ec.js` | Separate generic curve demo; not the ECC comb page |

Important correction: **neither checked HTML page loads `sketch2.js`**. It is an alternate/unwired script in this directory snapshot, not proof of the page currently shown by `index.html`.

## 2. Main page data flow (`Ecc/index.html`)

1. The text input is `#searchInput`; the visible label/placeholder calls it a private key.
2. The `calcPoint` button is bound by `sketch.js` to `calculateKey()`.
3. `calculateKey()` parses the text as a BigInt and calls `multiplyPositive(...)`.
4. The forward calculation in `Ecc/eth.js` updates shared calculation state, including `var14`, `calcAddPoints`, and `lastPoint`; it returns the computed point after the configured offset is added.
5. The caller then invokes `calcPnPoints()` and calls `updateChart()`.
6. `updateChart()` consumes `PnPoints` as plotted point data. The renderer also has separate, pre-existing point data and line-drawing logic; therefore the displayed image is not simply a plot of every item in `points.js`.

The `calc1Point` button takes a different branch: `calculateKeyError()` calls the forward multiplication, then `calcPnPoint1s()`, then redraws. This is a distinct experimental path and must not be silently merged with the main path.

## 3. State ownership and side effects

| Symbol | Role observed in `Ecc/eth.js` | Notes |
|---|---|---|
| `var14` | Shared intermediate state produced by the forward comb routine | Reset/replaced by `multiplyPositive()`; consumed by the subsequent expansion routine. Do not treat as a public point list. |
| `calcAddPoints` | Per-round calculation trace records | Reset/replaced by `multiplyPositive()`; not the same object as the plotted `PnPoints`. |
| `lastPoint` | Mutable point state | Set during forward calculation; the expansion routine further mutates it. Call order matters. |
| `PnPoints` | Ordered point sequence consumed by the chart | Reinitialized by the expansion routines. Its order is significant to the renderer, but this document does not interpret it as a secret-recovery sequence. |

The chart functions read these shared globals directly. They are not passed as explicit function arguments, so isolated replay should capture inputs and outputs at the function boundary rather than rely on whichever global values happen to remain after a prior button click.

## 4. Renderer differences

### `Ecc/sketch.js`

- Its `allPoints` list is `p0` through `p42`.
- Its initial dataset includes the separately configured `otherPoints` and a small set of derived display points.
- On redraw it appends `PnPoints` to the dataset.
- It separately draws lines from the first `otherPoints` entry to members of `allPoints[42]`.

Thus the visible line fan in this renderer is not the same thing as the `PnPoints` sequence.

### `Ecc/sketch2.js`

- Its `allPoints` list is `lookTables` plus `p0` through `p41` (43 arrays total).
- It initially flattens those arrays into the background point dataset.
- On redraw it copies `PnPoints` into a trajectory array and draws the sequence as a connected line with endpoint/interior marker sizing.
- It is **not referenced by `index.html` or `index1.html`** in this snapshot.

### `Ecc/sketch1.js`

- `index1.html` loads this renderer.
- Its normal calculate button calls `calcPnPoints111()`, not `calcPnPoints()`.
- Its error button calls `calcPnPoint1s()`.
- This is another experimental visualization path, not an alias for `sketch.js`.

## 5. File and implementation boundaries

- `Ecc/eth.js` is the implementation used by the two checked ECC HTML pages.
- The repository-root `eth.js` is a separate Node-oriented experiment. It imports packages such as `ethers` and `mongodb`; it is not loaded by `Ecc/index.html`.
- The root `eth.js` contains a function named `calculate8A()`, but that function is not part of the browser page's script chain established above. Its existence does not establish that the H5 page uses it.
- `Ecc/points.js` defines and exports `p0` through `p42`. Its ending uses CommonJS `module.exports`, although the HTML includes it as a classic browser script. This is a browser-runtime compatibility issue to verify in an actual browser; static inspection alone does not establish whether the page continues to render as intended after that error.
- The root `points.js` and `Ecc/points.js` are separate files and must not be interchanged.

## 6. Coordinate/rendering caveats

The two sketch files use different `xyScale` constants and different canvas dimensions/label sizes. Their screenshots are therefore not directly comparable until the coordinate scaling and viewport are normalized. The point coordinates themselves should remain full-precision integers in the fixture; pixel coordinates are a separate rendering output.

## 7. Static execution blockers and renderer semantics (newly verified)

### 7.1 `index.html` currently fails before setup

The first two lines of `Ecc/sketch.js` contain:

```js
const xyScale = BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffff d');
```

The embedded whitespace before the final `d` makes this string invalid for `BigInt()`. A direct JavaScript runtime check throws:

```
SyntaxError: Cannot convert ... to a BigInt
```

Because this is a top-level initializer, execution of `sketch.js` stops immediately. The later `setup()` call is never reached, so the `calcPoint` and `addPoint` handlers are not registered by this file. This is a confirmed static/runtime-expression blocker, not a guess about the CommonJS export.

By contrast, `sketch1.js` and `sketch2.js` have a syntactically valid `xyScale` literal (without the embedded space). The issue is specific to the checked `sketch.js` snapshot.

### 7.2 The CommonJS export is a separate, later issue

`Ecc/points.js` ends with `module.exports = { ... }`, while the HTML loads it as a classic browser script. In a browser without a `module` global, that final statement throws a `ReferenceError`. Since the point-array declarations occur before the export statement, the declarations may already have executed, but the script still reports an uncaught error. This is distinct from the earlier `sketch.js` BigInt initializer failure.

### 7.3 What `sketch.js` actually plots

- Its initial `dataset` is seeded with `otherPoints[0]` (red), plus three successive multiples generated from `p0[0]` (labels `1p`, `2p`, `3p`).
- The loop that would flatten and plot all `p0`–`p42` arrays is commented out.
- On every `updateChart()`, it appends every entry in `PnPoints` to the existing `dataset`; it does not clear `dataset`. Repeated redraws therefore accumulate duplicate trajectory points.
- Separately, it draws a line from `otherPoints[0]` to every point in `allPoints[42]`. It does not connect `PnPoints` into a continuous polyline.
- Consequently, the main renderer's image is a composite of a small initial dataset, accumulated `PnPoints` markers, and a fan of lines to the final precomputed group. It is not a simple rendering of all 43 point arrays.

This also means the prior phrase “the chart consumes PnPoints as plotted point data” is correct but incomplete: the plotted data are appended to a persistent dataset and the renderer has an independent line-fan layer.

### 7.4 Scale constants differ

`sketch1.js` and `sketch2.js` use the valid `xyScale` literal ending in `...fffffff`; `sketch.js` has an additional trailing `d` separated by whitespace. Do not normalize these constants silently: their exact values affect pixel-space coordinates.

## 8. Alternate page `index1.html` is also not a clean reproduction path

`index1.html` loads `sketch1.js`, whose scale literal is syntactically valid, but its normal `calcPoint` handler calls `calcPnPoints111()` rather than the `PnPoints` expansion.

The current `calcPnPoints111()` implementation has two concrete structural defects:

1. It assigns `point1 = allPoints[1]`, but inside the inner loop assigns `p1 = point[i]` instead of using `point1[j]`. Thus the inner loop repeatedly reuses the same outer-loop point; the inner index does not select a point from the second table.
2. It pushes objects shaped as `{p0, p2}` into `trajectoryPoints`, while `updateChart()` later treats every entry as a point with direct `.x` and `.y` fields. Those entries do not have that shape, so coordinate conversion cannot work as written.

This is independent of the `index.html` scale typo. Therefore the two HTML entry points checked in this snapshot are both unsuitable as-is for claiming a successful reproduction.

## 9. Acceptance work still required

1. Verify the exact HTML page used for the historical screenshot/session.
2. Run that page in a browser and record console errors, especially the classic-script/CommonJS export mismatch.
3. Capture the public test input, curve configuration, initial shared state, returned forward point, and ordered plotted coordinates as a reproducible fixture. Use only a known public or synthetic test input.
4. Reproduce the chart independently from the captured fixture and compare point counts, coordinates, ordering, and renderer-specific line construction.
5. Keep numeric ECC validation separate from pixel/image comparison.

No browser execution, H5 screenshot reproduction, or current-branch test pass is claimed by this source map.
