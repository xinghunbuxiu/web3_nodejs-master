# EXP-018 Profile 参数影响范围审计

日期：2026-12-23  
分支：`research/ecc-math-validation`

## 目标

验证 renderer Profile 的单字段变化会影响哪些实验、哪些实验负责拒绝不兼容配置，并检查参数是否存在跨实验重复来源。所有变异只作用于内存深拷贝，不写回 v1/v2 Profile 或 fixture。

## 输入与方法

- v1 Profile：`research/ecc-gallery/data/renderer-profile-v1.json`
- 背景 fixture：2,753 条公开点记录。
- 轨迹 fixture：43 个连续位置的公开合成状态。
- 源码范围：Gallery 当前 `index.html` 中 EXP-009 至 EXP-017 函数及 `validateRendererProfile`。
- 对七个字段逐一执行单字段变异；对除数使用 2 倍变异以产生可观察量化变化；Domain、plot span、viewport 尺寸分别做 +1 变异，并同步调整其成对范围字段以避免人为制造简单的内部算术不一致。
- 从函数源码提取字段路径命中，区分直接字段读取与校验/版本保护；使用首个轨迹状态计算投影变化，并重新量化背景点云核对极值。

## 字段消费者矩阵

| Profile 字段 | 直接读取/校验消费者 | 影响范围 |
|---|---|---|
| `quantization.divisorHex` | EXP-009–016；EXP-017 为元审计 | 量化坐标、背景极值、轨迹投影；EXP-015/016 校验固定契约，EXP-017 检查各实验函数的引用声明并复算背景极值 |
| `domain.xMax` | EXP-009–016；EXP-017 为元审计 | X 轴归一化与像素投影；固定 Domain 完整性校验，EXP-017 另行复算背景极值 |
| `domain.yMax` | EXP-009–016；EXP-017 为元审计 | Y 轴归一化与像素投影；固定 Domain 完整性校验，EXP-017 另行复算背景极值 |
| `plot.xSpanPx` | EXP-011–016；EXP-017 为元审计 | X 像素映射及相关漂移/变换计算；EXP-015/016 校验范围与跨度契约 |
| `plot.ySpanPx` | EXP-011、012、013、015、016；EXP-017 为元审计 | Y 像素映射及范围/跨度一致性检查；EXP-015/016 校验固定契约 |
| `viewport.referenceWidth` | EXP-009、010、013–016 | 视口/SVG 尺寸推导与固定尺寸契约 |
| `viewport.referenceHeight` | EXP-009、010、013–016 | 视口/SVG 尺寸推导与固定尺寸契约 |

说明：上表区分直接字段消费者与元审计。EXP-015/016 的字段命中主要来自严格校验器；EXP-017 不直接消费这些绘图参数，而是检查其他实验函数的字段引用声明，并复算 v1 身份、除数和 Domain 极值。EXP-009/010 直接读取 plot ranges，而非把每个 span 字段都当作独立配置源。

## 内存变异数值复算

下列结果由当前公开 fixture 计算，投影差值以轨迹第 1 个状态为样本；不修改 fixture：

| 单字段变异 | 背景量化极值 / SVG 尺寸变化 | 首点投影变化 |
|---|---|---|
| 除数 ×2 | maxX 1,047,478 → 523,739；maxY 1,047,930 → 523,965 | Δx −614.021125 px；Δy +790.113385 px |
| `domain.xMax +1` | 背景极值不变 | Δx −0.001172 px |
| `domain.yMax +1` | 背景极值不变 | Δy +0.001508 px |
| `plot.xSpanPx +1`，同步扩展 X range | 背景极值不变 | Δx +0.456520 px |
| `plot.ySpanPx +1`，同步扩展 Y range | 背景极值不变 | Δy +0.036447 px |
| `viewport.referenceWidth +1`，SVG width +2 | SVG 2780 → 2782 | 首点局部投影不变；影响视口推导 |
| `viewport.referenceHeight +1`，SVG height +2 | SVG 1700 → 1702 | 首点局部投影不变；影响视口推导 |

除数变异后，背景极值与 v1 固定 Domain 不再一致；Domain、range/span 或 viewport 变异也违反 v1 固定版本语义，应通过版本升级而不是静默覆盖旧 Profile 来发布。

## 验收结果

- 7/7 单字段变异定义完成。
- 9/9 实验函数纳入依赖矩阵。
- 7/7 字段均命中至少一个实际字段消费者。
- EXP-015/016 的严格配置校验路径纳入保护消费者；EXP-017 的跨实验身份/极值检查纳入保护消费者。
- 所有变异均使用 JSON 深拷贝；原始 Profile 与 fixture 写入次数为 0。
- 当前证据包括静态源码依赖检查和基于公开 fixture 的数值复算。普通浏览器端运行、DOM 更新和截图尚未独立验收，不标记为浏览器运行 PASS。

## 结论

Profile 参数不是单一绘图函数的局部常量，而是多实验共享的版本化输入。除数、Domain、plot 范围和 viewport 参数必须保持单一来源；任何语义变更都应产生新 Profile 版本，并同步更新消费者矩阵及完整性校验。EXP-018 建立了参数级影响面基线，可用于后续 Profile 变更的回归检查。


## Gallery 部署记录

- 固定 Pages 项目：`ecc-research-gallery`，未创建新项目。
- Deployment ID：`a93b6c54-90a3-49d2-9f7f-7a59ad1dc22f`。
- Preview URL：`https://a93b6c54.ecc-research-gallery.pages.dev/#exp018`。
- 分支：`research/ecc-math-validation`；触发提交：`ff9bd0f32d914a59750932f4ab4aef56c1433300`；`commit_dirty=false`。
- Cloudflare API 最终阶段：`deploy / success`。
- 本次只新增上传 `/index.html`，资源键 `e515b9f3344381fcf3a4605584ff71aa`；v1/v2 Profile 与两个 fixture 复用已有资源。
- BLAKE3 empty/abc 标准向量通过；check-missing 返回新 index 资源缺失，上传与注册后创建部署成功。
- 本部署取代前一版 EXP-018 页面（部署 ID `c7226e02-8c18-4eba-81f0-0e9f346ec146`），修正了 EXP-017 元审计与直接消费者的区分，以及函数源码提取边界。\n- 当前工具无法直接访问 pages.dev，因此普通浏览器页面加载、EXP-018 DOM 运行与截图仍未验收。
