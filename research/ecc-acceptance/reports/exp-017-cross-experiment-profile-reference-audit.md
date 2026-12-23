# EXP-017 跨实验 Profile 引用一致性审计

日期：2026-12-23  
分支：`research/ecc-math-validation`

## 目标

审计 EXP-009 至 EXP-016 对 renderer Profile 的引用路径、版本声明和参数来源，发现并消除同一渲染参数在不同实验内重复硬编码的问题。

## 审计发现与修复

EXP-009、010、012、013、014、015 使用 `renderer-profile-v1.json`；EXP-016 显式读取 v1 与 v2，分别校验版本身份及 v2 的 projection 精度约定。

审计发现 EXP-011 此前仍直接硬编码 236-bit 除数，并将背景记录数、轨迹点数写成常量。该实现与 v1 Profile 数值相同，但形成了重复配置来源，未来升级容易漂移。本轮将 EXP-011 改为读取 v1 Profile 的 `quantization.divisorHex`、`source.backgroundRecordCount` 和 `source.trajectoryPointCount`。排序、极值敏感性算法及结果定义保持不变。

## Gallery 运行时矩阵

新增固定实验 17，读取实际 `index.html` 源码、v1/v2 Profile、背景 fixture 和轨迹 fixture。对 EXP-009 至 EXP-016 的函数源码分别检查预期 Profile 路径、关键字段依赖和版本分派。

同时验证：
- v1/v2 Schema 与 Profile ID；
- v2 projection 字段值；
- 背景记录数与轨迹点数/顺序；
- 按 v1 除数重新计算背景最大 X/Y，并与固定 Domain 对照；
- EXP-011 不再出现重复硬编码的除数或固定 Domain 极值。

## 验收标准

8 个实验函数均按声明读取正确版本；EXP-011 硬编码漂移数为 0；v1/v2 身份有效；fixture 完整性通过。

本报告描述的是已加入页面的运行时审计逻辑。普通浏览器实际执行前，不将其标记为运行时 PASS。

## 部署记录

- Pages 项目：`ecc-research-gallery`（复用原项目）。
- Deployment ID：`10d3813a-806b-4d8a-9ad2-e60901d1bfac`。
- Preview URL：`https://10d3813a.ecc-research-gallery.pages.dev`。
- 分支：`research/ecc-math-validation`；触发提交：`14c22333a40c5591a327be9592b886c941d42020`；`commit_dirty=false`。
- Cloudflare Deployment detail：`deploy / success`。
- BLAKE3 empty/abc 标准向量通过；check-missing 无缺失资源；本次复用现有 v1/v2 Profile 与两份 fixture 资源，index 资源键 `09633ef1926e4484a73239d274fa2c10`。
- 普通浏览器运行与截图仍需单独验收；Cloudflare API 部署成功不等于页面 JS 运行 PASS。
