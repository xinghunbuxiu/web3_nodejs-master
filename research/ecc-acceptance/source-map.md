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

## 10. sketch2.js provenance and exact renderer path (newly checked)

### 10.1 Current repository references and history

- A repository-wide code search finds trajectoryPoints1 and the .trajectory-line renderer in Ecc/sketch2.js (and a separate .trajectory-line implementation in Ecc/sketch1.js).
- The only checked HTML files in Ecc/ are index.html, index1.html, and test.html. Their script tags select sketch.js, sketch1.js, and the separate ec.js demo respectively; none selects sketch2.js.
- GitHub's path-specific commit history for both Ecc/sketch2.js and Ecc/index.html returns only the repository's initial import commit (6737746baf5a2a43d88eca5691bc621cd6aac3f6, 2026-12-18). There is no earlier tracked revision in this repository history from which to recover a former HTML/script pairing.
- Therefore, the repository proves that sketch2.js exists and is internally wired to matching control IDs, but does not prove that it was the deployed H5 renderer. The historical page may have existed outside this repository snapshot or in an untracked deployment artifact; that remains unverified.

### 10.2 sketch2.js rendering contract

- Its background dataset is built at script initialization from the single otherPoints entry and the arrays in allPoints (lookTables plus p0–p41). Each background entry is converted to coarse display coordinates by integer division with xyScale; the original point object is retained in the dataset for inspection/click handling.
- updateChart() removes existing circles, axes, and trajectory elements, then copies the current PnPoints entries into trajectoryPoints1.
- It maps each trajectory point to [scaledX, scaledY, radius], with a larger marker at the first and last positions and a smaller marker for interior positions.
- It draws the trajectory as a D3 path using those ordered scaled coordinate pairs. This is the renderer in this directory that explicitly connects the PnPoints sequence as one polyline.
- It then redraws the background dataset as circles and labels. The chart is a layered rendering: precomputed background point cloud plus a separately styled ordered trajectory.
- The calcPoint control handler in this script calls the forward calculation, then the expansion routine, then updateChart(). setup() binds #calcPoint, #addPoint, and #calc1Point; the IDs exist in the checked index.html, but the script reference itself is absent there.

### 10.3 What can and cannot be concluded

Established by static source: sketch2.js has a coherent data-to-polyline renderer for PnPoints; its background and trajectory are distinct datasets; and the checked HTML files do not load it.

Not established: that this exact file produced the user's historical H5 image; that the deployed page used the same script versions as this branch; or that the page ran successfully in a browser. Those require the actual historical URL/build or browser capture.

Do not substitute sketch2.js into an HTML page and call the resulting image an original reproduction. First identify the historical page/build; a separate disposable fixture may then test the renderer using an explicitly public synthetic forward input.
## 11. Renderer input state, output point, and sensitive trace exposure

- In Ecc/eth.js, multiplyPositive() assigns the pre-offset accumulated point to shared lastPoint, then adds the configured offset to a separate local R and returns that offset-adjusted point.
- The page's calculateKey() calls calcPnPoints() after multiplyPositive(). calcPnPoints() reads the shared lastPoint, not the returned offset-adjusted point. Therefore the trajectory expansion starts from the pre-offset accumulated state; it is not simply a path whose endpoint is the returned public point.
- The sketch2 renderer plots the ordered PnPoints array over the precomputed background cloud. The sequence has 85 entries under the fixed 43-iteration loop: two appended entries for each of 42 iterations, followed by one final residual entry. This is a structural count from the loop, not a claim that the image was browser-verified.
- The code also writes scalar-dependent internal indices and selected table entries to the browser console, and updateChart() exposes the internal index list in the #var14s label. These values are sensitive computation traces. A page accepting real wallet private keys must not expose them to users, logs, telemetry, or a server endpoint.
- The renderer's click handler sends a point representation to /find and displays the point in an alert. Treat this as a data disclosure surface; do not connect it to real wallet secrets or publish a database of secret-dependent trace associations.

Acceptance rule: use only explicitly public synthetic inputs. Validate the visual renderer with non-sensitive fixture points; do not derive, enumerate, or infer scalar bits, internal indices, or secret ordering from points or trajectories.

## 12. Background lookup-table identity and display quantization (newly compared)

### 12.1 Exact identity: `lookTables` and `p0`

A source-level coordinate comparison was performed on the two declarations in this branch:

- `Ecc/eth.js` declares `lookTables` inline.
- `Ecc/points.js` declares `p0` as a separate array.
- Browser `Ecc/points.js` declares 65 active (x, y) pairs in `p0`.
- Browser `Ecc/eth.js` has **64 active** `lookTables` entries plus one matching entry left commented out.
- The 64 active `lookTables` pairs compare exactly with the first 64 `p0` pairs, in the same order; there are **zero mismatches** across those 64 entries.
- The 65th `p0` pair is the same coordinate pair as the commented-out entry in the `lookTables` source.

This is a 64-entry active-table identity plus a commented source record, not a 65-entry active-table identity. It establishes source-level correspondence, not independent provenance: the committed files do not show which copy was authored first or how the original point dataset was generated.

The repository also contains Node-side variants (`eth1copy.js`, `eth1.js`, and `eth3.js`) that assign their lookup table from `points[0]`. This is evidence that other experiments reuse the first point array as their lookup-table source. It does not establish that those Node files are part of the browser page's runtime chain.

### 12.2 Consequence for the sketch2 background

The `sketch2.js` `allPoints` declaration contains `lookTables` followed by `p0` through `p41`; it does not include `p42`.

The active `lookTables` array has 64 entries and matches the first 64 entries of the 65-entry `p0` array. The flattening step therefore inserts 64 exactly duplicated coordinate records across those two arrays, while retaining the additional 65th `p0` record. The background count is 64 + 65 + (41 × 64) = **2,753 records**. The separate one-entry `otherPoints` list makes the initial `dataset` count **2,754 records**. This is a record count, not a count of unique coordinates.

### 12.3 Coordinate quantization

In the checked-in `Ecc/sketch2.js`, the exact literal is:

```js
const xyScale = BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
```

The literal contains **59 hexadecimal `f` digits**, so its value is **2^236 − 1** (236 bits), not 2^252 − 1. The renderer uses integer division: `Number(BigInt(coord) / xyScale)`.

This produces a coarse integer projection with values around one million for the current point table, rather than a 16 × 16 grid. The plotted pixel positions are then produced by D3's chart scales and viewport dimensions. Preserve original integer coordinates in fixtures; do not use plotted pixel positions as substitutes for ECC coordinates.

### 12.4 Actual quantized background occupancy (static source calculation)

A fresh calculation over the active `lookTables` entries and `p0` through `p41`, using the exact 59-digit divisor above, produced:

- 2,753 background records.
- 2,648 distinct full-precision coordinate pairs.
- 2,648 occupied quantized coordinate pairs.
- 105 duplicate records beyond the distinct source coordinate pairs.
- At most 3 records per quantized coordinate pair.
- Quantized X range: 97…1,047,478; Y range: 507…1,047,930.

Thus, for this committed background dataset, distinct source coordinate pairs remain distinct after this integer-division projection; the repeated records arise from duplicate source coordinates across arrays. This is a static calculation from committed source data, not a browser screenshot or visual acceptance run.

### 12.5 Pixel mapping and SVG draw order

The source renderer derives its D3 domains from the maximum quantized values in the initial dataset. Its scale ranges are:

- X: `[0, maxX]` → pixel range `[30, w − 60]`.
- Y: `[0, maxY]` → pixel range `[h − 30, 30]` (vertical inversion).
- SVG dimensions: `w = 2 × window.innerWidth − 100`, `h = 2 × window.innerHeight − 100`.
- The configured `otherPoints[0]` maps to quantized coordinate **(1,045,189, 392,661)** under the exact source divisor.

The renderer therefore projects 256-bit coordinates into an approximately million-unit integer coordinate plane; it does not render native 256-bit coordinate geometry.

The SVG append order is also significant: `updateChart()` appends trajectory circles and the orange trajectory path first, then appends the background dataset circles, and finally the text labels. The background circles are therefore later SVG elements and can visually cover portions of the trajectory markers or path where they overlap. Background points use radius 3 by default (the `otherPoints` record has radius 10); trajectory markers use radii 9, 5, and 10 for first, interior, and last entries respectively.

### 12.6 What remains unknown

- No source comment or verified generation script in this pass establishes the original authoring procedure for all 65 table points.
- Exact identity between the duplicated arrays does not prove the H5 deployment used this branch snapshot.
- The 59-hex-digit divisor is a renderer-specific display scaling choice; it is not a curve parameter and does not change secp256k1 arithmetic.
- Browser rendering and screenshot reproduction remain **NOT RUN**.

## 13. Lookup-table generator provenance check

The repository's `precomb.js` was inspected because it contains a table-construction experiment.

- It begins with an empty `lookTables` array and its `precompute()` function returns that array as the lookup table.
- Later in the file, it constructs local point variables named `table0` through `table63` from the curve generator and intermediate power-of-two points, then logs those local values.
- The inspected code does not append those local values to `lookTables`, does not write a generated `points.js`, and does not export the resulting 64-entry local table as `p0`.
- Therefore, `precomb.js` is evidence of a related precomputation experiment, but it is **not a demonstrated generator for the 65-entry `p0` array** used by the browser files.

The current provenance chain is consequently:

1. The browser files contain a static 65-point `p0` dataset.
2. `Ecc/eth.js` contains the first 64 coordinates as active `lookTables` entries and retains the 65th matching coordinate only as a commented-out source line.
3. `sketch2.js` includes both arrays in its background flattening; the active overlap is 64 exact coordinate pairs, while the additional 65th `p0` point corresponds to the commented-out `lookTables` entry.
4. Other Node experiments often select the first exported point array as their lookup-table input.
5. The original script or authoring process that produced the committed 65-point dataset remains unidentified.

No secret-dependent table selection, scalar-index sequence, or recovery procedure is part of this provenance review. Browser execution and image reproduction remain **NOT RUN**.


## 14. points.js history and browser-vs-Node table discrepancy

### 14.1 Git history

Path-specific GitHub commit history for all four files below returns only the repository's initial import commit `6737746baf5a2a43d88eca5691bc621cd6aac3f6` (2026-12-18):

- `points.js`
- `Ecc/points.js`
- `Ecc/eth.js`
- `Ecc/sketch2.js`

There is no earlier repository commit available for these paths. Therefore Git history in this repository cannot identify who or what generated the static point arrays before import. The initial import establishes only that the arrays were already present at repository creation.

### 14.2 Root Node data versus browser data

The root `points.js` and `Ecc/points.js` are not byte-identical and do not contain exactly the same `p0` length:

| Dataset | p0 | p1–p42 | Total |
|---|---:|---:|---:|
| Root `points.js` | 64 | 42 × 64 | 2,752 |
| Browser `Ecc/points.js` | 65 | 42 × 64 | 2,753 |

The first 64 coordinate pairs of both `p0` arrays are identical and in the same order. Browser `Ecc/points.js` has one additional trailing coordinate pair; root `points.js` does not.

The browser's inline `lookTables` has 64 active entries; one additional matching source entry is commented out. The browser `Ecc/points.js` `p0` has 65 active entries: its first 64 pairs match active `lookTables` exactly, and its final pair matches the commented-out `lookTables` entry. In `sketch2.js`, `allPoints` is exactly `[lookTables, p0, p1, ..., p41]`: it contains 43 arrays and **does not include p42**. With 64 active entries in `lookTables`, 65 in `p0`, and 64 in each of `p1` through `p41`, the flattened `allPoints` background contains **2,753 point records**. The first 64 entries of `lookTables` and `p0` duplicate the same coordinates.

The separate `otherPoints` array currently contributes one additional record to `dataset`. Therefore the initial `sketch2.js` dataset contains **2,754 records** in total: 2,753 from `allPoints` plus one from `otherPoints`. This is a record count; it does not imply 2,754 unique coordinates.

Do not confuse this with `sketch.js`: its separate `allPoints` declaration is `p0` through `p42`, and its line-fan code specifically iterates `allPoints[42]` (the `p42` array). That renderer does not flatten all 43 arrays into its initial background dataset.

By contrast, the Node-side variants that import root `points.js` and set `lookTables = points[0]` receive a 64-entry `p0`. Do not assume Node and browser table cardinalities are interchangeable.

### 14.3 Generator status

No generator for either committed `points.js` variant was found in the repository search performed in this pass. `precomb.js` contains a 64-entry local table-construction experiment, but its generated values are only logged; the inspected code does not populate the exported static arrays or write either committed file. The file's `point_precomb.log` output path is declared, but the relevant file-writing line is commented out.

Thus the 64-versus-65 discrepancy is established from source, but its historical cause is unknown. It must not be silently normalized during reproduction.

Browser runtime and screenshot reproduction remain **NOT RUN**.


## 15. Historical renderer contract: background cloud versus ordered overlay

This section records only the renderer's data-flow and visual semantics. It deliberately excludes scalar-dependent selection details and intermediate secret traces.

### 15.1 Two independent visual layers

- **Background cloud:** `sketch2.js` constructs `dataset` during script initialization. It contains the single configured `otherPoints` record and the flattened records from `allPoints`. Each source coordinate is converted to coarse display coordinates by integer division with the renderer's configured divisor; the original point object is retained as record metadata.
- **Ordered overlay:** `updateChart()` clears prior trajectory elements, copies the current `PnPoints` records into a separate local array, and converts that array to display-coordinate tuples. The background cloud is not the source of this overlay.
- **Connection rule:** the D3 line generator consumes the overlay tuples in their existing array order and emits one path. Therefore the orange line represents the ordering supplied by `PnPoints`; it is not a geometric curve independently inferred from the background cloud.
- **Markers:** the first and final overlay records receive larger marker radii than interior records. This is a visual emphasis convention only; it does not establish that either marker is the page's returned public point.

### 15.2 Count and interpretation

The current fixed expansion loop has a static output count of 85 `PnPoints` records. This is a source-structure count, not browser evidence. The renderer maps every available record into the overlay; it does not independently validate that the records form a mathematically meaningful public-key path.

In particular, the expansion reads shared internal state distinct from the offset-adjusted point returned by the forward multiplication function. The orange path's final marker must therefore not be labelled as the returned public key without a separate, explicit equality check. This audit does not expose or reconstruct the internal state, selected indices, or the scalar-dependent ordering.

### 15.3 SVG stacking and interaction side effects

`updateChart()` appends the overlay circles and orange path before it appends the background circles. The background circles are later SVG siblings and may visually cover portions of the overlay. Text labels are appended after the circles.

Background-point click handling invokes the `/find` request and displays the selected point representation in an alert. This is an information-disclosure surface, not a required part of rendering. Any safe reproduction should disable this network lookup and use public synthetic fixture data only.

### 15.4 Reproduction status

Static source inspection establishes the renderer contract above. It does **not** establish that `sketch2.js` was loaded by the historical deployed page: the checked-in HTML entry points do not reference it. No browser execution, historical screenshot match, or deployment provenance has been established. A future renderer test must use a separately named synthetic fixture and must not export scalar-dependent indices or internal trace points.


## 16. EXP-006：sketch.js 与 sketch2.js renderer 语义对照

- `sketch.js` 的连线遍历 `allPoints[42]`，每个点与 `otherPoints[0]` 组成一条独立二点线段；这是锚点线束，不是 `PnPoints` 的连续折线。
- `sketch2.js` 将 `PnPoints` 保持数组顺序映射为轨迹 tuples，再由一个 D3 line generator 生成连续折线；轨迹 marker 与背景云分层处理。
- `sketch.js` 在每次 `updateChart()` 中把 PnPoints 追加到共享 `dataset`，但未清空 dataset；重复重绘会积累记录。其圆半径固定 20、标签 50px。
- `sketch2.js` 清除旧轨迹层，背景 dataset 与 trajectory 独立；背景点默认半径 3、otherPoints 半径 10，轨迹首尾半径 9/10、中间 5，标签 12px。
- 两者画布尺寸不同：sketch.js 为 `2×innerWidth−300` / `2×innerHeight−300`；sketch2.js 为 `2×innerWidth−100` / `2×innerHeight−100`。两者 x/y scale 均独立映射，源码未保持几何等比例。
- 当前 `sketch.js` 的 `xyScale` 字符串末尾包含空格与 `d`，BigInt 初始化会抛错，阻断后续顶层执行和 setup 绑定。入口 `Ecc/index.html` 确实引用 sketch.js，但这不等于当前版本成功运行。
- 工作台 EXP-006 使用 EXP-001 的公开合成 fixture 展示两种拓扑；锚点为示意选择，明确不是原始 otherPoints[0]。该示意不是历史 H5 截图复刻。详见 `reports/exp-006-sketch-renderer-comparison.md`。



## 17. EXP-007：sketch.js 数据集生命周期

- dataset 初始化由 otherPoints[0] 的 1 条记录和 p0[0] 的 3 个倍点组成，共 4 条。
- Ecc/eth.js 中 PnPoints 初始为空；calcPnPoints() 每次先重置该数组，再按 42 轮、每轮 2 条并在末尾追加 1 条，静态记录数为 85。
- sketch.js:updateChart() 删除 SVG circles 与 axes，但不清空 dataset；随后把当前 PnPoints 逐条 push 到 dataset。因此轨迹计算后的每次 updateChart 会令 dataset 额外增加 85 条记录。聚合计数模型为 4 + 85 × completed redraws。
- addPointBtn() 只向 otherPoints 添加记录并调用 updateChart；updateChart 不重新遍历 otherPoints，因此新增项没有同步加入 dataset 的圆点/标签数据绑定。线束锚点仍读取 otherPoints[0]。
- 点点击会调用 findPoint 并发起 /find 请求，同时弹出对象 JSON。该行为并非绘图必需；工作台不复制网络回传或对象弹窗。
- EXP-007 工作台只展示聚合计数，不展示任何轨迹坐标或用户输入。详见 reports/exp-007-sketch-dataset-lifecycle.md。

