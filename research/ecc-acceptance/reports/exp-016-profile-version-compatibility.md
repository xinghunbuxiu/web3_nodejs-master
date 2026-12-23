# EXP-016 Profile 版本迁移与兼容性

日期：2026-12-23  
分支：`research/ecc-math-validation`

## 目的

验证 renderer Profile 的版本化读取策略：保留历史 v1，不覆盖原文件；引入独立 v2；显式识别 schema；拒绝未知版本和不兼容变异；验证相同公开合成轨迹在两版参数下的坐标映射保持一致。

## v2 设计

新增 `research/ecc-gallery/data/renderer-profile-v2.json`，Schema 为 `ecc-renderer-profile/v2`，Profile ID 为 `sketch2-source-semantics-1440x900-v2`。v2 保留 v1 的 renderer semantics、fixture 引用、236-bit 除数、固定 Domain、参考视口、绘图区和轴映射参数，并新增：

- `projection.integerDomainArithmetic = "bigint"`
- `projection.pixelConversion = "number-after-normalization"`

新增字段明确数值投影约定，不改变既有坐标映射。v1 文件及其 Profile ID 不变。

## 运行时验收逻辑

Gallery EXP-016 按版本显式分派：
- v1：继续调用 EXP-015 的严格 v1 校验器；
- v2：先校验 v2 schema、profileId 与 projection 字段白名单，再将共同字段投影为 v1 基础契约，复用 v1 的完整来源、除数、Domain、视口、绘图区、数据数量及顺序校验；
- 未知 schema 不进行自动迁移或猜测式兼容。

同一份 EXP-001 公开合成 43 点分别使用 v1/v2 参数逐点映射，比较最大像素差。

## 负向用例

1. v1 Domain xMax + 1 必须拒绝；
2. v2 pixelConversion 改为未支持值必须拒绝；
3. v2 schema 改为 v3 必须拒绝；
4. 将 v2 专属 projection 字段注入 v1，v1 严格字段白名单必须拒绝。

## 验收判据

- v1 原样识别；
- v2 新版本识别；
- 43 个公开合成点映射最大差值不超过 1e-10 px；
- 4/4 不兼容变异拒绝；
- 不修改 v1 历史 Profile，不自动将 v1 改写为 v2。

静态源码与资源提交不等同于浏览器运行 PASS。部署后仍需在普通浏览器打开 EXP-016，确认两个 JSON 成功加载、表格与状态实际渲染。

## 部署记录

- Pages 项目：`ecc-research-gallery`（复用既有项目）。
- Deployment ID：`e41878be-28fd-4acc-acfd-aebf3cc818c1`。
- Preview URL：`https://e41878be.ecc-research-gallery.pages.dev`。
- 触发提交：`fb578952f33cf9f7c50ac4704fa38d911622d31c`；Cloudflare API 阶段 `deploy / success`。
- 新增资源键：index `c474fd25875033292e39961703180766`；v2 Profile `c93f380c07fc1e8d94487dfd21fcf436`。v1 Profile 与两份 fixture 复用既有资源。
- 当前工具环境访问 pages.dev 返回 HTTP 403，浏览器端脚本执行和截图仍 NOT RUN。
