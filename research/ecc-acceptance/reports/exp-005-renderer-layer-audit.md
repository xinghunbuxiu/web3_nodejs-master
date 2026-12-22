# EXP-005：原始 H5 renderer 图层语义验收

- 状态：ACCEPTED（静态源码与合成渲染逻辑）
- 日期：2026-12-22
- 背景数据：`research/ecc-gallery/data/exp-005-public-background-cloud.json`
- 轨迹数据：EXP-001 的 43 点合成 fixture
- 页面：固定工作台实验 05
- 历史 H5 浏览器复刻：NOT VERIFIED

## 数据源与计数

背景 fixture 由当前分支以下静态公开数据按源码声明顺序提取：
- `Ecc/eth.js` 中 64 条 active `lookTables`。
- `Ecc/points.js` 中 65 条 `p0`。
- `p1…p41` 共 41 组、每组 64 条，合计 2,624 条。

因此 lookup-table 背景记录数为 64 + 65 + 2,624 = **2,753**。其中 active `lookTables` 与 `p0` 的前 64 条坐标完全重复；总计 2,648 个唯一坐标对、105 条重复记录。另有独立 `otherPoints[0]` 一条记录，故原始 `dataset` 初始总记录数为 **2,754**。注释掉的 lookTables 记录没有纳入 active fixture。

## 量化与绘图规则

直接复用 `Ecc/sketch2.js` 的 59 位十六进制 `xyScale = 2^236 - 1`（源码字面量含 59 个十六进制 f）：
`qX = Number(BigInt(x) / xyScale)`，`qY = Number(BigInt(y) / xyScale)`。

工作台使用同一个整数除法分别处理背景点和 EXP-001 合成轨迹；保留原始点表作为 fixture，不把量化坐标覆盖原始坐标。背景绘图区使用与源码一致的动态最大值 domain；背景量化范围 X=97…1,047,478，Y=507…1,047,930；2,648 个唯一源坐标对应 2,648 个唯一量化坐标，单个量化坐标最多对应 3 条重复源记录。页面也渲染 `otherPoints[0]`（红色、半径 10）这一独立背景标记。SVG viewport 仅为独立实验页面的可读性布局，不宣称与历史页面像素尺寸一致。

## 图层顺序验收

`sketch2.js:updateChart()` 的追加顺序：
1. 先 append 轨迹 marker。
2. 再 append 橙色 trajectory path。
3. 随后 append 背景 dataset circles。
4. 最后 append 文本标签。

SVG 后追加的兄弟元素绘制在先前元素上方，因此背景圆可能遮盖轨迹 marker/path。EXP-005 页面提供两个切换状态：
- “原源码顺序”：轨迹先画、背景后画。
- “对照”：背景先画、轨迹后画。

这只用于展示 SVG stacking 对可见性的影响；不会修改轨迹数据或顺序。

## 已验证与未验证

- lookup-table 背景记录数：2,753，另加 `otherPoints[0]` 共 2,754，PASS。
- 背景来源数组结构：64 + 65 + 41×64，PASS。
- 两层均使用 sketch2 原始整数除法常数，PASS。
- 轨迹层使用已知合成 fixture 的 43 个点，PASS。
- 图层顺序切换只改变 SVG append order，PASS（代码审阅）。
- 历史 HTML 是否曾加载 sketch2.js：未证实；仓库中已检查的 HTML 不引用它。
- 真实浏览器截图、原 H5 视觉像素对比：NOT RUN。

## 边界

本实验仅重建静态公开背景点云的显示层，并叠加公开合成轨迹用于图层语义对照。没有导入真实用户私钥、秘密标量、秘密相关索引或内部计算轨迹；不做未知顺序推断。
