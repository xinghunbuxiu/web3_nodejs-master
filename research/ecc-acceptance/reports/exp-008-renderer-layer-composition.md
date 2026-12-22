# EXP-008：双版本数据层与 SVG 合成顺序对照

**状态：静态源码审计完成；合成拓扑说明完成；浏览器截图验收 NOT RUN。**

## 目标与边界

比较 `Ecc/sketch.js` 与 `Ecc/sketch2.js` 的数据来源、背景数据集、轨迹层、线束层、坐标 domain 和 SVG append 顺序。只描述公开源码结构，不重建任何秘密相关的输入或索引；不把两套 renderer 合成为所谓历史原图。

## A. sketch.js

### 初始数据集
- `otherPoints` 当前初始化 1 个坐标，转成一条 dataset 记录。
- 循环对 `p0[0]` 做 3 次倍点运算，再加入 3 条记录。
- 初始 dataset = 4 条记录。
- 原本遍历所有点表的代码被注释，故不能把它计入初始背景数据。

### 更新数据
- 每次 `updateChart()` 将当前 `PnPoints` 全量追加到 dataset。
- `dataset` 不清空，SVG circles / axes 被移除后，再从累计 dataset 重建。
- 坐标轴 domain 根据累计 dataset 的最大 X/Y 计算。
- 当前文件中的 `xyScale` BigInt 字面量含非法尾部字符，顶层初始化会失败；以上函数体结论是静态审计，不代表此快照可以在浏览器运行。

### 独立线束
- `allPoints` 为 `p0...p42`。
- 线束只遍历 `allPoints[42]`，即 p42。
- p42 有 64 个坐标项，因此源码生成 64 条锚点到各点的独立线段。
- 锚点固定取 `otherPoints[0]`，新增的 otherPoints 不会自动变成多个锚点。
- append 顺序：背景/轨迹 circles → labels → 64 条 line paths。因此线束 path 位于后追加层。

## B. sketch2.js

### 初始背景数据集
- `otherPoints` 初始化 1 条记录。
- `allPoints` 为 `lookTables,p0,p1,...,p41`，共 43 组。
- 精确源码统计：lookTables 64 项，p0 65 项，p1..p41 共 41×64 项，总计 2753 项。
- 加上 otherPoints，初始 dataset = 2754 条记录。
- p42 不在 sketch2 的 allPoints 中。

### 独立轨迹层
- `PnPoints` 被复制到 `trajectoryPoints1`。
- 轨迹坐标被转换成 trajectoryData，首点半径 9、中间点半径 5、末点半径 10。
- 轨迹圆点和橙色 path 独立绘制，不追加到背景 dataset。
- 每次更新会重置 trajectoryPoints1，并清理旧 trajectory circles/path。

### 坐标轴与 append 顺序
- domain 取静态背景 dataset 的最大 X/Y；PnPoints 不参与背景 domain 的重新计算。
- append 顺序：trajectory circles → trajectory path → axes → background circles → labels。
- 因为背景 circles 在轨迹层之后追加，空间重叠处可能遮挡轨迹圆点或线段；labels 最后追加。

## C. 不能混淆的结论

| 项目 | sketch.js | sketch2.js |
|---|---|---|
| 初始 dataset | 4 | 2754 |
| 点表背景 | 未启用（全表遍历代码注释） | lookTables + p0..p41 |
| p42 | 独立线束终点表 | 不在 allPoints |
| PnPoints | 追加到 dataset | 独立轨迹层 |
| 重绘缓存 | dataset 持续累积 | 背景 dataset 静态，轨迹层清理重建 |
| domain | 累计 dataset 最大值 | 静态背景 dataset 最大值 |
| 主要遮挡关系 | 线束后追加 | 背景圆后追加，可能盖住轨迹 |

这些差异意味着两版图像不能通过简单叠加或交换 path 绘制代码来等价复现。

## D. 视觉示意建议

任何使用 EXP-001 合成 fixture 的对照都必须标记为“renderer topology demonstration”。它只演示层级、遮挡与数据源分离，不声称复刻了历史页面截图，也不应把合成轨迹当作 p42 或真实用户输入。

## 验收清单

- [x] sketch.js 初始 4 条 dataset 记录。
- [x] sketch.js 全点表遍历代码处于注释状态。
- [x] sketch.js 线束读取 p42，64 个坐标项。
- [x] sketch2.js 初始 dataset 2754 条记录。
- [x] sketch2.js allPoints 为 lookTables + p0..p41，不含 p42。
- [x] sketch2.js PnPoints 独立于背景 dataset。
- [x] 两版 domain 来源和 SVG append 顺序已区分。
- [ ] 浏览器截图验收。

## 结论

`sketch.js` 是“小型初始点集 + 累积轨迹点集 + p42 锚点线束”；`sketch2.js` 是“完整点表背景云 + 独立有序轨迹层”。它们是不同的数据合成模型，不应合并成一张推定的原始图。
