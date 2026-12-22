# EXP-007：sketch.js 数据集生命周期与重绘审计

**状态：静态源码审计完成；合成生命周期示意完成；浏览器截图验收 NOT RUN。**

## 审计范围
只检查 Ecc/sketch.js 的数组初始化、重绘清理、数据追加和 SVG 绑定方式。没有读取或展示用户输入产生的内部轨迹内容；数量示意只描述容器生命周期。

## 源码结论

### 初始 dataset
- otherPoints[0] 转换后加入 dataset：1 条。
- p0[0] 的 3 个倍点加入 dataset：3 条。
- 首次 updateChart 前 dataset 基础记录数为 **4**。
- Ecc/eth.js 中 PnPoints 初始为空数组，首次更新时追加数为 0。

### updateChart 的清理与追加
updateChart 删除 SVG circles 和 x/y axes，但**不清空 dataset**。随后遍历当前 PnPoints，将记录转换后 push 到 dataset，再以整个 dataset 重建 circles 和 labels。

Ecc/eth.js 的 calcPnPoints() 每次先重置 PnPoints；静态循环结构为 42 轮、每轮 push 两条记录，最后再 push 一条 residual，总计 **85 条记录**。

在 PnPoints 已填充且每次更新都追加整批记录时：
- 初始：4 条
- 第一次轨迹重绘：89 条
- 第二次轨迹重绘：174 条
- 第三次轨迹重绘：259 条

这是数组写入次数的结构计数，不代表轨迹的数学含义。

### addPointBtn 的状态不一致
addPointBtn() 向 otherPoints push 新坐标后调用 updateChart()。但 updateChart() 不重新遍历 otherPoints 来构造 dataset，只追加当前 PnPoints。因此新增项不会自动进入 dataset 的圆点/标签绑定；线束锚点仍取 otherPoints[0]。

### 图层清理范围
- circles：清除后按 dataset 全量重建。
- axes：清除后重建。
- labels：清除 SVG text 后按 dataset 重建。
- .line paths：清除旧线，再按 allPoints[42] 生成线束。
- dataset：保留并持续追加，不随 SVG 清理而重置。

### 防御性风险记录
点点击会把绑定对象交给 findPoint()，再发起同源 /find 请求，并弹出对象 JSON。该交互不是绘图必需功能，会扩大数据暴露面。工作台不复制请求、回传或对象弹窗。

## 合成生命周期示意
工作台只展示聚合计数模型：**dataset_count = 4 + 85 × completed_redraws**。不含坐标、轨迹点内容、索引或用户输入。

## 验收
- [x] 初始 dataset：1 + 3 = 4。
- [x] PnPoints 初始为空。
- [x] calcPnPoints() 静态结构计数为 85。
- [x] updateChart 删除 SVG circles/axes 但不清空 dataset。
- [x] addPointBtn 修改 otherPoints，却没有将新增项同步到 dataset。
- [x] 记录点击回传风险；工作台不复现。
- [ ] 浏览器截图验收。

## 结论
问题不是 SVG 没有清理，而是**SVG 清理与数据缓存清理脱节**。重复更新会让 dataset 逐次膨胀；新增 otherPoints 也没有完整进入渲染数据。正确结构应为：数据源独立 → 每次更新重建派生 dataset → 重建 SVG 图层。

## 追加核验：重绘触发源与独立线束层

### 1. 计数公式的适用条件

简化公式 `4 + 85 × n` 只适用于每次重绘时 `PnPoints` 都恰好有 85 项的情况。更一般的静态计数关系是：

```
dataset_after = 4 + Σ length(PnPoints_at_each_updateChart_call)
```

原因是 `updateChart()` 不只由计算按钮触发：页面初始化会调用一次（此时 PnPoints 为空）；计算按钮会在 `calcPnPoints()` 后调用；新增点按钮也会调用 `updateChart()`，但它不会重建 PnPoints。因此，在轨迹已经填充后点击新增点按钮，也会再次把同一批当前 PnPoints 追加进 dataset。

### 2. 三条互相独立的数据/绘制路径

- **圆点与标签层：** 绑定累计的 `dataset`。
- **线束层：** 每次重绘单独遍历 `allPoints[42]`，以 `otherPoints[0]` 为固定锚点；核对 `Ecc/points.js` 的 `p42` 数组，含 64 个坐标项，因此源码结构对应 64 条二点线段。
- **坐标轴 domain：** 从累计 dataset 的最大 X/Y 值计算。历史记录不清除时，domain 也可能被此前绘图数据持续影响；它并不是仅根据当前 PnPoints 重新计算。

这三条路径并非同一个数据集合。尤其线束的 64 个终点不来自 PnPoints，也不因为 addPointBtn 新增了 otherPoints 就自动改为多个锚点。

### 3. 可运行性边界

以上是对函数体和调用关系的静态结构分析。当前 `sketch.js` 的顶层 `xyScale` BigInt 初始化仍然会先失败，故这些后续函数在当前文件快照中不会正常注册/执行。生命周期计数是对修复该初始化阻断后源码逻辑的结构推演，不是当前页面运行日志。

