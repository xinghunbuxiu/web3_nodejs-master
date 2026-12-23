# ECC 正向生成与轨迹验收实验区

本目录是 ECC 研究的**验收区**。只收录可复现、可说明输入来源、具有明确通过条件的正向计算与轨迹可视化实验。临时推算、未复核脚本、猜测性结论留在原研究区，不复制进来。

## 范围

- secp256k1 的公开数学运算正确性；
- 已知测试输入下的正向点乘与中间状态记录；
- H5 页面、H5 数据文件与原始绘图代码的数据结构核对；
- 坐标变换、缩放、采样、绘图顺序和图像复现；
- 合成 fixture 的可重复性测试。

本目录不用于从公钥、终点、点云或轨迹推断私钥、秘密标量、秘密索引或秘密顺序。

## 目录约定

- `README.md`：验收边界、状态定义和入口。
- `source-map.md`：原始代码、H5、页面入口与数据流映射。
- `cases/`：固定输入的验收用例与预期结果。
- `results/`：实际运行产生的日志、数值摘要和图片索引。
- `reports/`：阶段性验收报告。

只有通过复核的结果才能标记为 **ACCEPTED**。仅完成代码阅读标记为 **INSPECTED**；尚未运行标记为 **NOT RUN**；结果不一致标记为 **REJECTED**。不得把历史 CI 结果写成当前分支刚刚运行的结果。

## 验收记录（初始盘点）

| 项目 | 当前状态 | 依据 / 备注 |
|---|---|---|
| 基础曲线与点运算入口 | INSPECTED | `Ecc/eth.js`、根目录 `eth.js` 均存在相关实现；需统一核对边界情况和模运算规范 |
| 正向 comb 计算与 43 轮结构 | INSPECTED | `Ecc/eth.js` 中 width=6、size=256，按 ceil(256/6)=43 轮组织；43 轮是该参数组合的结果，不是 ECC 通用常数 |
| 预计算表数据 | INSPECTED | 已确认浏览器 `p0` 为65点、活跃 `lookTables` 为64点；前64点一致，第65点在 `lookTables` 中被注释 |
| 残余点/倍点展开 | INSPECTED | 已核对 `calcPnPoints()` 的共享状态依赖、85项结构计数及与返回点的状态差异；不解释秘密索引 |
| H5 页面绘图数据流 | INSPECTED | 已核对三个 HTML 的 script 入口、两个 renderer 的差异、量化与绘制顺序；尚未确认历史部署页面版本 |
| 原始图复现 | NOT RUN | 尚未取得历史 H5 页面/构建版本，未建立端到端图像基准 |
| EXP-001 合成 43 状态 fixture | ACCEPTED（数学/数据） | `reports/exp-001-source-fixture.md`；65 项表逐项一致，43 状态顺序完整，最终 offset 点通过独立点乘核验；浏览器渲染仍 NOT RUN |
| EXP-002 七段共享边界重建 | ACCEPTED（数学/数据） | `reports/exp-002-seven-segment-reconstruction.md`；7 段各 7 点、6 个共享边界坐标一致，去重后 43 点坐标与顺序逐项完全一致；浏览器截图仍 NOT RUN |
| EXP-003 全局/局部尺度对照 | ACCEPTED（数值变换） | `reports/exp-003-global-local-scale.md`；统一全局比例尺与七段独立等比例视窗已量化，局部倍率 1.019×–1.260×；浏览器截图仍 NOT RUN |
| EXP-004 多尺度栅格量化 | ACCEPTED（数值/页面逻辑） | `reports/exp-004-multiscale-grid-quantization.md`；基于同一 43 点 fixture 的通用 N 分辨率 BigInt 分箱规则，16²/32²/64²/128² 四种尺度统计占用、碰撞与量化误差；不复刻 sketch2 固定除数；浏览器截图仍 NOT RUN |
| EXP-005 renderer 图层语义 | ACCEPTED（静态源码/合成渲染逻辑） | `reports/exp-005-renderer-layer-audit.md`；提取 2,753 条公开背景点记录，按 sketch2 量化并对照轨迹/背景 SVG 叠放顺序；历史 H5 像素复刻仍 NOT VERIFIED |
| EXP-006 双 Renderer 拓扑对照 | INSPECTED（静态源码 + 合成拓扑示意） | `reports/exp-006-sketch-renderer-comparison.md`；确认 sketch.js 锚点线束与 sketch2.js 有序折线不同；sketch.js 当前 BigInt 初始化错误；浏览器截图仍 NOT RUN。 |
| 历史合成输入验证 | HISTORICAL | 历史记录中有 32 组独立合成输入验证通过的记录；此处仅登记为历史证据，后续需定位脚本、workflow、artifact 并复核可复现性 |

## EXP-004 补充结论（2026-12-22）

- 43 个合成状态的原始坐标均唯一。
- 16×16 栅格占用 39 格，4 个额外点与其他点发生格子碰撞；最大单格 2 点。
- 32×32、64×64、128×128 栅格下，43 个点均各自占据独立格子。
- 该实验统计的是 EXP-001 的 43 点轨迹，不是 sketch2 历史背景点云 2,753 条记录。
- 页面动态计算量化结果；浏览器截图/真实交互验收仍未执行。

## EXP-005 补充结论（2026-12-22）

- 原始 sketch2 背景点云按 active 数据记录数为 2,753（64 + 65 + 41×64）；其中有 105 条重复记录。
- 工作台实验05将公开背景点云与 EXP-001 的43点合成轨迹分层展示，并允许切换 SVG 绘制顺序。
- 原源码先画轨迹、再画背景点，后绘制的背景圆可能遮挡轨迹。真实 `xyScale` 是 59 位 hex f（2^236−1），不是旧报告写的 2^252−1。
- 这是一项独立的合成渲染语义验证，不证明 sketch2 是历史线上页面的实际脚本；浏览器截图和历史页面复刻仍未验收。

## 当前阶段结论（2026-12-22）

- 当前仓库的 `Ecc/index.html` 加载 `sketch.js`，`Ecc/index1.html` 加载 `sketch1.js`；两个页面都没有加载 `sketch2.js`。
- `sketch.js` 存在顶层 BigInt 字符串语法错误；`sketch1.js` 存在轨迹数据结构与索引使用问题。当前仓库快照不能直接作为已复现原始图的证据。
- `sketch2.js` 有独立的背景点云 + 轨迹折线 renderer，但尚无证据证明它曾是历史 H5 部署入口。
- `sketch2.js` 当前静态背景数据为 2,753 条点记录，另有 1 条 `otherPoints`；按源码量化规则，背景记录映射到 256 个网格位置。
- 所有点数、表项及量化统计均来自静态源码核对；未声称浏览器执行、原始图复现或 CI 通过。
- 页面会显示并记录输入相关的内部计算痕迹，且点击点会向 `/find` 发送点数据。真实私钥不得输入该页面；验收仅使用公开合成 fixture。

下一步优先级：定位历史 H5 的真实 URL/构建产物与脚本版本；在此之前，不把 `sketch2.js` 人工接入 HTML 后生成的图片称为原图复现。

## EXP-007 补充结论（2026-12-22）

- `4 + 85 × n` 仅适用于每次更新时 `PnPoints` 都有 85 项；通用计数为 `4 + Σ length(PnPoints_at_each_updateChart_call)`。新增点按钮同样触发 updateChart，因此在 PnPoints 非空时也会重复追加当前轨迹记录。
- `sketch.js` 的线束层独立遍历 `allPoints[42]`；当前 `p42` 表含 64 个坐标项，对应 64 条锚点到终点的线段。它不使用 PnPoints 作为线束终点集。
- 坐标轴 domain 由累计 dataset 的最大 X/Y 值计算，因此历史记录未清除时会影响后续尺度。
- 上述均为静态函数结构审计；当前 sketch.js 顶层 BigInt 初始化错误仍会阻断后续代码，未声称浏览器运行通过。

## EXP-008 双版本图层合成审计（2026-12-22）

- `sketch.js` 初始 dataset 为 4 条（otherPoints 1 + p0[0] 三个倍点）；全点表背景遍历代码被注释。
- `sketch.js` 单独遍历 p42 的 64 个坐标项绘制锚点线束；PnPoints 则追加到 dataset，重绘不清空。
- `sketch2.js` 的 allPoints 为 lookTables + p0..p41 共 43 组，合计 2753 条点表记录；加 otherPoints 后初始 dataset 为 2754。
- `sketch2.js` 的 PnPoints 只进入独立轨迹层，不进入背景 dataset；p42 不在其 allPoints 中。
- sketch.js 以累计 dataset 计算 domain；sketch2.js 以静态背景 dataset 计算 domain。
- SVG append 顺序不同：sketch.js 的线束最后追加；sketch2.js 的背景圆在轨迹圆和路径之后追加，可能遮挡轨迹。
- 以上为静态源码审计；未声称浏览器截图或历史图复刻通过。详见 `reports/exp-008-renderer-layer-composition.md`。

## 验收原则

1. 每个用例固定公开测试输入、曲线参数、数据版本和运行命令。
2. 数值验收与图像验收分开：点坐标一致不代表绘图复现；图像相似也不代表数学运算正确。
3. 每次结果记录代码 commit、输入 fixture 哈希、运行环境、命令、退出码和产物位置。
4. 不能确认来源的数据必须标记为未知，不得补造来源。
5. 原始实验代码保持不动；验收实现应独立、可重复，并明确引用原文件。

## EXP-006 补充结论（2026-12-22）

- `sketch.js` 是锚点线束绘制；`sketch2.js` 是 PnPoints 顺序折线，不能混称为同一条轨迹。
- 当前 sketch.js 的 BigInt 除数字符串格式错误，源码执行在顶层初始化阶段即会中断。
- 工作台双图只用 EXP-001 的公开合成坐标展示拓扑差异；不代表历史 H5 已运行或原图已复刻。

| EXP-007 sketch.js 数据集生命周期 | INSPECTED（静态源码 + 聚合计数模型） | `reports/exp-007-sketch-dataset-lifecycle.md`；dataset 不清空导致追加累积；新增 otherPoints 未同步到 dataset；浏览器截图 NOT RUN。 |


## EXP-009 坐标压缩与画布比例（2026-12-22）

- sketch2.js 以独立 X/Y 线性比例尺映射到不同像素跨度；背景量化 domain 最大值分别为 X=1,047,478、Y=1,047,930。
- 在 1440×900 的明确演示视口下，sketch2 SVG 为 2780×1700，X/Y 每单位像素倍率比约 1.64095，画面不是等比例仿射显示。
- Gallery EXP-009 使用同一份 43 点公开合成 fixture，对照源码式独立轴映射与共享比例尺参照，并可切换 16:9 / 4:3 模拟视口。
- sketch.js 当前 xyScale 字符串仍包含非法尾部字符，BigInt 顶层初始化会失败；本实验不对它虚构有效数值，也不擅自修改原始源码。
- 本实验是源码公式审计和合成数据可视化；浏览器截图及历史 H5 像素复刻仍 NOT RUN。
## EXP-010 视口变化与轨迹形状畸变敏感性（2026-12-22）

- 固定 EXP-001 的 43 点公开合成 fixture 与 EXP-005 的背景量化 domain，只改变视口尺寸。
- 复用 sketch2.js 的画布公式和独立 X/Y 线性比例尺，计算五组视口的 SVG 尺寸、绘图区跨度及 X/Y 单位像素倍率比。
- 1440×900 下倍率比为 1.64095；1200×900 为 1.34814；1600×900 为 1.83616；1024×768 为 1.35087；1920×1080 为 1.82579。
- 结果表明畸变由视口尺寸、固定像素边距和 X/Y domain 共同决定，不能只归因于屏幕宽高比。
- Gallery 新增固定 EXP-010 交互条目，包含五组视口预设、独立轴映射与共享比例尺参照。
- 数值公式验收完成；浏览器真实截图与设备实测仍 NOT RUN。详见 `reports/exp-010-viewport-distortion-sensitivity.md`。


## EXP-011 背景点云极值敏感性与 Domain 稳定性（2026-12-22）

- 固定 2,753 条公开背景点记录、59 个十六进制 f 的量化除数，以及 EXP-001 的 43 点公开合成轨迹。
- 分别按量化 X/Y 排名取 top-k，联合删减集合定义为 top-k(X) 与 top-k(Y) 的并集；轨迹坐标保持不变，只重新计算背景 domain 并映射到固定绘图区。
- 每轴 k=50 时，联合去重移除 99 条背景记录；X/Y domain 分别下降 1.5965% / 1.6233%；43 点轨迹最大/平均屏幕漂移约 49.7159 / 27.3400 px。
- 每轴 k=100 时，联合移除 197 条，最大/平均漂移约 106.6068 / 58.4837 px。
- 结果说明背景点云记录完整性会影响动态 domain，继而改变不变轨迹的屏幕映射。建议固定数据版本和 domain 完整性断言。
- 数值结果与 Gallery 逻辑验收完成；浏览器截图仍 NOT RUN。详见 `reports/exp-011-domain-extrema-sensitivity.md`。


## EXP-012 动态 Domain 与固定 Domain 对照（2026-12-22）

- 使用同一份 2,753 条公开背景记录、EXP-001 的 43 点合成轨迹、源码 (2^{236}-1) 量化除数和 2,690×1,640 px 绘图区。
- 背景删减集合按 top-k(X) ∪ top-k(Y) 构造；对照动态重算 maxX/maxY 与始终使用原始 maxX=1,047,478、maxY=1,047,930 的固定策略。
- 每轴 k=50 时，删减 99 条背景记录，动态策略最大/平均漂移 49.715856 / 27.339981 px；固定策略均为 0。
- 每轴 k=500 时，删减 902 条背景记录，动态最大/平均漂移 666.861327 / 367.933516 px；固定策略仍为 0。
- 结论：本实验的漂移完全来自动态 Domain 重算，不是轨迹坐标变化。建议将 Domain 元数据作为 renderer 版本化配置保存。
- 数值对照与 Gallery 逻辑完成；浏览器截图仍 NOT RUN。详见 `reports/exp-012-dynamic-vs-fixed-domain.md`。


## EXP-013 Renderer Profile 版本化（2026-12-22）

- 新增 `research/ecc-gallery/data/renderer-profile-v1.json`，统一记录 sketch2 语义版本、59 个十六进制 f 的量化除数、2,753 条背景记录、43 个公开合成轨迹点、固定 X/Y Domain、参考视口、SVG 尺寸和像素范围。
- Profile ID：`sketch2-source-semantics-1440x900-v1`；Schema：`ecc-renderer-profile/v1`；文件 SHA-256：`2ed9e5bfa853ae305de9108ce1f29fea9be4d0750019e144f2cc44a9b4bf9fea`。
- EXP-013 页面从 profile 与两份既有 fixture 读取数据，校验背景极值、轨迹数量/顺序、逐点独立公式映射，并执行 maxX + 1 的内存变异检测。
- 设计验收预期：profile 与参考公式最大坐标误差 0 px；参数变异必须产生非零坐标变化。浏览器实际执行仍需打开部署页面核验，未将静态检查冒充浏览器 PASS。
- 详见 `reports/exp-013-renderer-profile-versioning.md`。



## EXP-015 Renderer Profile 异常配置拒绝（2026-12-23）

- 新增严格 Profile 校验器：根对象与嵌套对象字段白名单、Schema/Profile/Renderer 身份、Fixture 引用、除数、Domain、视口、像素范围、轴映射语义均需精确匹配。
- 重新校验背景记录数与量化极值；轨迹必须为 43 点且 position 连续递增。
- 新增 9 项内存负向测试：Schema 版本、除数、Domain、轨迹数量、像素跨度、绘图区越界、未知字段、轨迹顺序、背景记录缺失。
- 目标为基准配置 PASS、异常样本 9/9 REJECT、意外放行 0；浏览器实际执行未完成前保持 NOT RUN。
- 详见 `reports/exp-015-profile-invalid-config-rejection.md`。

## EXP-014 Shared Renderer Profile 接入（2026-12-22）

- EXP-009、EXP-010、EXP-012 已统一读取 EXP-013 的 `renderer-profile-v1.json`，不再分别硬编码量化除数和背景 maxX/maxY。
- EXP-009 保留 16:9 / 4:3 视口切换；EXP-010 保留五种视口预设，并由 Profile 推导画布边距与绘图区跨度；EXP-012 使用 Profile 固定 Domain 和绘图区跨度，并重新校验背景极值。
- 独立复算的五组视口结果与原基准一致：倍率比分别为 1.64095、1.34814、1.83616、1.35087、1.82579。
- Gallery 新增固定实验 14，运行时检查三个实验是否读取同一 Profile、是否仍有重复硬编码、背景极值是否一致，并复算五种视口参数。
- 详见 `reports/exp-014-shared-renderer-profile-adoption.md`。浏览器实际运行状态以部署后打开页面为准。
- 本轮加强运行时断言：逐项检查三个实验的除数/Domain 依赖、EXP-009/010 的像素范围与视口依赖、EXP-012 的像素跨度依赖；增加两种代数表达的逐点映射交叉比较、maxX+1 变异检测和 Profile SHA-256 固定指纹校验。静态源码检查不等同于浏览器运行 PASS。


## EXP-016 Renderer Profile 版本迁移与兼容性（2026-12-23）

- 保留 `renderer-profile-v1.json` 原样不变，新增独立 `renderer-profile-v2.json` 与 v2 Schema/Profile ID。
- v2 新增 projection 精度契约（BigInt 域运算、归一化后转 Number），不改变 v1 已有几何参数。
- Gallery EXP-016 按 schema 显式分派，v1 复用严格旧校验器，v2 先校验新增字段再复用共同契约；未知 v3 拒绝。
- 运行时逐点比较同一份 43 点公开合成轨迹在 v1/v2 下的像素映射，并拒绝四类不兼容变异。
- 浏览器端实际执行未完成前，运行时结果保持 NOT RUN。详见 `reports/exp-016-profile-version-compatibility.md`。

- EXP-016 已部署至既有 Pages 项目，Deployment `e41878be-28fd-4acc-acfd-aebf3cc818c1`；API `deploy / success`。当前工具环境公网探测返回 403，浏览器运行状态仍 NOT RUN。


## EXP-017 跨实验 Profile 引用一致性（2026-12-23）

- 审计 EXP-009 至 EXP-016 的 8 个实验函数，校验 Profile 路径、Schema 版本、Profile ID 和参数依赖。
- 发现 EXP-011 仍硬编码 236-bit 除数与数据数量；已改为读取 v1 Profile 的 quantization/source 字段，敏感性计算定义不变。
- EXP-009 至 EXP-015 固定使用 v1；EXP-016 显式读取 v1/v2。新增 Gallery EXP-017 运行时引用矩阵与 fixture 极值检查。
- 浏览器实际执行仍需独立验收，静态源码接入不代表运行时 PASS。详见 `reports/exp-017-cross-experiment-profile-reference-audit.md`。

- EXP-017 已部署到原 Pages 项目，Deployment `10d3813a-806b-4d8a-9ad2-e60901d1bfac`，Cloudflare `deploy / success`；浏览器执行状态仍 NOT RUN。


## EXP-018 Profile 参数影响范围审计（2026-12-23）

- 对 v1 Profile 的除数、X/Y Domain、X/Y plot span、viewport reference width/height 执行 7 类单字段内存变异。
- 以当前页面函数源码审计 EXP-009 至 EXP-017 的字段消费者，并区分直接读取、严格配置校验与跨版本保护。
- 使用 2,753 条公开背景点与 43 个公开合成轨迹状态复算变异前后的量化极值和首点像素投影。
- 所有变异仅作用于内存深拷贝；原始 Profile 与 fixture 未修改。静态依赖与数值复算结果见 `reports/exp-018-profile-parameter-impact-audit.md`。
- 7/7 字段均有消费者，9/9 实验函数纳入矩阵；普通浏览器运行与截图仍 NOT RUN。


## EXP-019 Profile 变更回归门禁（2026-12-23）

- 固化七个 Profile 字段的直接消费者基线，函数提取限定在 EXP-009 至 EXP-014 的函数体，防止把校验器/后续实验误计入。
- 对 v1 Profile 七个参数逐项做内存单字段变异，并调用既有 `validateRendererProfile`；任何异常参数被接受即判定门禁失败。
- 检查 v1/v2 schema、profileId 和版本分派隔离；未知 schema 不得静默进入 v2。
- 变异均作用于深拷贝，原始 Profile 与 fixture 写入次数为 0。
- 报告：`reports/exp-019-profile-regression-gate.md`。页面静态检查完成后部署；浏览器 DOM 实际执行仍需独立验收。


- 自动化执行：`.github/workflows/ecc-profile-regression.yml` 只监听 ECC Gallery、Profile、fixture 与门禁脚本路径；Node 回归脚本 `scripts/profile-regression-gate.mjs` 已在 GitHub Actions Run `51239316215` 实际执行并 PASS（7/7 消费者、7/7 变异拒绝、4 项版本检查）。
- Gallery 部署：`https://b440ea68.ecc-research-gallery.pages.dev/#exp019`，Cloudflare Deployment `b440ea68-28e0-45c8-adbb-0ae780d6a631`，API 最终阶段 `deploy / success`。


## EXP-020 Profile v1/v2 数值语义审计（2026-12-23）

- 以同一份 43 点公开合成轨迹比较 v1“转换后乘除”与 v2“先归一化再乘像素跨度”的浮点运算顺序，共比较 86 个轴值。
- 最大绝对差 4.547473508864641e-13 px，平均差 3.503140929793982e-14 px，RMS 9.194375241188347e-14 px，P95 2.2737367544323206e-13 px；15/86 个差值非零，均为双精度舍入顺序差。
- Domain min/max、max+1 外推、半像素阈值、BigInt 除法边界及负 unsigned 输入策略纳入门禁。
- 结论：v2 是数值精度契约显式化，不改变当前 Profile 的几何投影；不是历史 H5 像素复现证明。
- 报告：`reports/exp-020-profile-numeric-semantics.md`。GitHub Actions Run `51239915145`（Job `158273563751`）实际执行 PASS；浏览器端运行和截图仍需单独验收。Cloudflare Pages 本轮未更新，不能把旧部署页面标记为包含 EXP-020。


## EXP-021 缩放相似性与几何不变量（2026-12-23）

- 固定 EXP-001 的 43 个公开合成轨迹点、Profile v1 量化除数和 Domain，只改变视口尺寸，比较 41 个相邻线段转角相对基准视口的变化。
- 各视口独立轴归一化后的 43 个坐标逐点一致，最大归一化误差为 0；说明缩放只改变投影，不改变底层点集。
- 相同窗口宽高比例的视口，平均转角差不超过 0.656°；改变宽高比后，最大转角差最高为 10.926°，来自 X/Y 独立缩放与固定边距导致的非等比例拉伸。
- 结论：图形缩放后整体结构相似这一观察成立，但不是所有窗口比例下严格相似；像素栅格、线宽、抗锯齿和点重叠仍会改变细节。
- 报告：`reports/exp-021-zoom-similarity-invariants.md`。Gallery 新增固定 EXP-021 左侧条目；此项是确定性数值审计，不代表历史 H5 浏览器截图验收。


## EXP-022 局部缩放与点云结构稳定性（2026-12-23）

- 直接读取 2,753 个公开背景点，按 Profile v1 的 236-bit 无符号整数除法和固定 X/Y Domain 映射至单位正方形。
- 固定 7 个窗口边长；1.0、0.75 使用中心单窗口，其余尺度使用 3×3 九窗口。窗口内坐标归一化后计算面积密度、协方差特征值比、8×8 网格占用熵和占用格数。
- 各尺度局部密度中位数为 2,716.4–2,816.0；整体 8×8 占用熵 0.9967。最小窗口边长 0.125 时，中位点数 44、占用熵 0.7953、各向异性 1.2990。
- 结果支持本次尺度和窗口位置下的局部密度近似稳定；细尺度统计波动上升。不构成分形、严格自相似或隐藏数学结构的证明。
- 数值复算完成；浏览器执行、截图与 Cloudflare Pages 部署均 NOT RUN。详见 `reports/exp-022-local-scale-stability.md`。


## EXP-023 邻域结构与空间聚集性（2026-12-23）

- 对 EXP-005 的 2,753 条记录按 Profile v1 量化后坐标去重，得到 2,648 个唯一位置；重复分布为 2,544 个单次、103 个双次、1 个三次位置。
- 最近邻距离（除以 (1/\sqrt{N})）实测均值 0.50883、中位数 0.47712、CV 0.52197；与均匀 Poisson 点过程理论参照 0.50000、0.46972、0.52272 接近。
- 半径 (r=c/\sqrt{N})，c=0.5/1/1.5/2/3 时，内部点平均邻居数与理论 (\pi c^2) 的比值分别为 0.9778、1.0060、0.9904、0.9792、0.9853。
- 四象限唯一点数 683/661/643/659；8×8、16×16 网格全占用，细网格空格随分辨率增加。
- 结论：数据与近似均匀散点背景相容，未显示明显强聚集或规则排斥；不证明生成机制为 Poisson。浏览器截图和部署 NOT RUN。详见 `reports/exp-023-neighborhood-spatial-structure.md`。


### EXP-022 统计口径修订（EXP-023 后）

- EXP-023 识别出原始 2,753 条背景记录包含 105 条重复坐标记录；EXP-022 已按 2,648 个唯一位置重新计算。
- 修订后各尺度密度中位数范围为 2,638.2–2,689.8；最小窗口边长 0.125 的中位点数 42、占用熵 0.8005、各向异性 1.3018。
- EXP-022 报告与 Gallery 数据表均已同步修订；此前基于未去重记录的统计不再作为最终验收值。


## EXP-024 空间配对相关函数 g(r)（2026-12-23）

- 对 EXP-005 背景点云按 Profile v1 量化并去重，使用 2,648 个唯一坐标；仅分析无序空间位置。
- 计算 r∈[0,0.08] 的 32 箱配对相关函数，使用 translation edge correction 权重 1/((1−|dx|)(1−|dy|)) 修正单位正方形边界。
- 与 199 组同点数（2,648）的确定性均匀随机点云比较；28/32 个距离箱落入逐箱经验 95% 区间，4 箱越界。逐箱区间不是同时置信带，不据此作全局显著性判断。
- 初步结果整体围绕 g(r)=1，未见连续尺度的强聚集峰或强排斥谷；结果与近似均匀散点基准大体相容，不证明 Poisson 生成机制。
- 复算脚本：`scripts/exp024-pair-correlation.mjs`；结果：`results/exp-024-pair-correlation.json`；报告：`reports/exp-024-pair-correlation.md`。
- 数值复算完成；Gallery 浏览器执行、截图验收和 Cloudflare Pages 部署均 NOT RUN。


## EXP-025 全曲线同时包络检验（2026-12-23）

- 针对 EXP-024 的逐箱区间多重比较问题，以最大标准化偏差 T=max_b |(g_b−pilot_mean_b)/pilot_sd_b| 作为全局统计量。
- 使用 199 组独立均匀点云估计每箱均值/标准差；另用 499 组独立点云校准 95% 最大统计量阈值，避免同一批模拟同时拟合尺度并校准极值。
- 固定数据为 2,648 个去重公开背景坐标，r∈[0,0.08]、32 箱；仅使用无序空间坐标。
- 脚本：`scripts/exp025-global-envelope.mjs`；结果：`results/exp-025-global-envelope.json`；报告：`reports/exp-025-global-envelope.md`。
- 观测最大标准化偏差 T=2.62608；全曲线 95% 临界值=3.30493；独立校准 Monte Carlo p=0.2960（147/499）；同时包络外距离箱 0 个；5% 水平未拒绝均匀独立点云零假设。
- GitHub Actions PASS：[Run 51299626696](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626696)。浏览器截图验收和 Cloudflare Pages 部署未执行。
