# EXP-014：共享 Renderer Profile 接入验收

日期：2026-12-23  
状态：源码依赖审计与确定性复算逻辑完成；浏览器实际执行/截图 NOT RUN  
分支：`research/ecc-math-validation`

## 1. 验收目标

验证 EXP-009、EXP-010、EXP-012 是否真正共享 EXP-013 建立的 `renderer-profile-v1.json`，而不是仅增加一个配置文件、旧实验仍独立保留坐标常量。本实验只检查公开合成轨迹的坐标量化与绘图映射。

## 2. 唯一配置源

- Schema：`ecc-renderer-profile/v1`
- Profile ID：`sketch2-source-semantics-1440x900-v1`
- 文件：`research/ecc-gallery/data/renderer-profile-v1.json`
- SHA-256：`2ed9e5bfa853ae305de9108ce1f29fea9be4d0750019e144f2cc44a9b4bf9fea`
- 量化除数：59 个十六进制 `f`，即 (2^{236}-1)
- 背景记录：2,753；公开合成轨迹：43 点
- 固定 Domain：X max=1,047,478；Y max=1,047,930
- 参考视口：1440×900；SVG：2780×1700
- 像素范围：X [30,2720]；Y [1670,30]
- 绘图区跨度：2690×1640 px；X/Y 独立线性映射

## 3. 三项实验接入审计

| 实验 | 除数 | Domain | 像素范围/跨度 | 视口 |
|---|---|---|---|---|
| EXP-009 | Profile | Profile | xRangePx / yRangePx | referenceWidth / referenceHeight / SVG |
| EXP-010 | Profile | Profile | xRangePx / yRangePx | referenceWidth / referenceHeight / SVG |
| EXP-012 | Profile | Profile | xSpanPx / ySpanPx | 固定基准来自 Profile |

EXP-014 的页面脚本会下载当前 Gallery HTML，按函数边界抽取三个实验脚本，逐项检查上述依赖，并拒绝旧的 59-f 除数字面量及背景 maxX/maxY 常量重新进入实验函数。

## 4. 确定性复算

- 背景 fixture 重新量化得到 maxX=1,047,478、maxY=1,047,930，要求与 Profile 完全一致。
- 轨迹 fixture 必须为 43 点且 position 连续递增。
- 视口复算基准：

| 视口 | SVG | X 跨度 | Y 跨度 | X/Y 倍率比 |
|---|---:|---:|---:|---:|
| 1440×900 | 2780×1700 | 2690 | 1640 | 1.64095 |
| 1200×900 | 2300×1700 | 2210 | 1640 | 1.34814 |
| 1600×900 | 3100×1700 | 3010 | 1640 | 1.83616 |
| 1024×768 | 1948×1436 | 1858 | 1376 | 1.35087 |
| 1920×1080 | 3740×2060 | 3650 | 2000 | 1.82579 |

本轮加强的运行时验收还会：
1. 检查 EXP-009/010 使用 Profile 像素范围及参考视口参数；
2. 检查 EXP-012 使用 Profile 绘图区跨度；
3. 对 43 点分别使用 Profile span 公式和由像素端点推导的独立公式映射，最大差值要求不超过 (10^{-10}) px；
4. 将 maxX 临时变异为 maxX+1，要求出现非零坐标变化；
5. 对 Profile JSON 重新计算 SHA-256，要求匹配上方固定指纹。

## 5. 本轮代码修正

此前检查仅对 EXP-012 明确断言绘图区跨度，EXP-009/010 的 Domain、像素范围和视口依赖检查不完整；固定映射零漂移对照也重复使用同一表达式，独立性不足。

本轮已加强 Gallery 的 EXP-014 函数：三个实验都必须引用 Profile 的除数与 Domain；EXP-009/010 还必须引用 Profile 的像素范围和视口参数；EXP-012 必须引用 Profile 的绘图区跨度。映射交叉校验使用两种不同代数表达，并加入配置指纹与 maxX+1 变异断言。

## 6. 验收边界

- [x] 三项实验的 Profile 引用已静态检查。
- [x] 五组视口数值基准已记录。
- [x] 更完整的依赖断言、映射交叉比较、变异检测及指纹校验已写入页面。
- [ ] 浏览器实际执行 EXP-014、交互与截图。
- [ ] 历史 H5 页面像素级复现。

Cloudflare API 部署成功只证明资源上传并进入 deploy success 阶段，不等于浏览器脚本已运行。取得浏览器执行证据前，运行时结果保持 NOT RUN。

## 7. 结论

EXP-009、EXP-010、EXP-012 已在源码层统一引用同一份 Renderer Profile。EXP-014 将这一事实转化为可执行的依赖、数据、映射与配置指纹断言。今后若除数、Domain、视口基准或像素范围变化，应创建新的 Profile 版本，而不是静默修改 v1。
