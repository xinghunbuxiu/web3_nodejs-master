# EXP-020 Profile v1/v2 数值语义审计

日期：2026-12-23  
分支：`research/ecc-math-validation`

## 目标与输入

判断 Profile v2 是纯结构升级，还是改变了坐标投影数值行为。输入仅包括：

- `renderer-profile-v1.json` 与 `renderer-profile-v2.json`；
- EXP-001 中 43 个已知顺序的公开合成 secp256k1 状态；
- 两个 Profile 中完全相同的量化除数、Domain、像素范围和轴映射参数。

不使用未知输入、真实私钥或秘密索引。

## 明确比较的两种表达式

两种版本均先执行 BigInt 量化：

`q = BigInt(coordinateHex) / BigInt(divisorHex)`

然后在 BigInt 域内计算偏移量 `delta = q - domainMin` 和域跨度 `D = domainMax - domainMin`。

- v1：`pixel = rangeMin + Number(delta) * pixelSpan / Number(D)`
- v2：`pixel = rangeMin + (Number(delta) / Number(D)) * pixelSpan`

二者代表相同的线性投影，只改变浮点运算顺序。v2 Profile 声明 `integerDomainArithmetic=bigint`、`pixelConversion=number-after-normalization`。本实验把“归一化优先”落实为先计算比例，再乘像素跨度；不是把像素坐标强行取整。

## 43 点逐项结果

共比较 43 点 × X/Y 两轴 = 86 个像素值。基于当前 Profile 的整数 Domain（X=1,047,478；Y=1,047,930）和绘图区跨度（X=2,690 px；Y=1,640 px）：

| 指标 | 结果 |
|---|---:|
| 比较轴值 | 86 |
| 最大绝对差 | 4.547473508864641e-13 px |
| 平均绝对差 | 3.503140929793982e-14 px |
| RMS 差 | 9.194375241188347e-14 px |
| P95 绝对差 | 2.2737367544323206e-13 px |
| 非零差值数量 | 15 / 86 |

差值处于 IEEE-754 双精度运算顺序产生的亚皮像素误差范围。它不构成可见几何变化，也没有改变任何量化格、Domain 或像素范围。

## 边界与舍入策略

- **Domain min/max：** 分别映射到像素范围的两端；两种表达式在容差内一致。
- **Domain max + 1：** 当前投影是线性外推，不自动裁切；两种表达式仍一致。
- **负量化坐标：** 输入坐标契约是 unsigned；负值在量化输入校验层拒绝，不把它伪装成合法 ECC 坐标。若仅把负 q 传给投影函数，公式会外推，但这不属于合法输入。
- **整数除法边界：** `(divisor−1)/divisor=0`、`divisor/divisor=1`、`(divisor+1)/divisor=1`，确认 BigInt 除法向下截断的非负整数语义。
- **半像素阈值附近：** 用域跨度与像素跨度构造 0.5 px 邻域探针，比较两版浮点结果；不引入隐式 `round()`。实际栅格覆盖由下游 SVG/Canvas 渲染器决定。

## 结论

**v2 是投影精度契约显式化，不是几何模型变更。** v1 与 v2 的除数、Domain、像素范围、独立轴映射均相同。按“先归一化、再转换/缩放”的 v2 数值表达式重新计算 43 点，最大差仅约 4.55×10⁻¹³ px。

不能把该结果扩大解释为历史 H5 图像复现，也不证明任意浏览器设备的最终栅格像素完全一致。当前验收是确定性数值层比较；浏览器截图仍单独标记 NOT RUN。

## 自动化门禁

`research/ecc-acceptance/scripts/profile-regression-gate.mjs` 新增数值语义门禁：

- 86 个轴值逐项比较；
- 6 个 Domain min/max/max+1 边界投影；
- 2 个半像素阈值探针；
- 3 个 BigInt 除法边界；
- 负 unsigned 输入拒绝；
- 最大误差必须小于 1e-9 px。

所有测试只读取 fixture，变异只在内存中进行，不修改原始 Profile 或坐标数据。由现有 `ECC Profile Regression Gate` workflow 执行。

## 自动化执行记录

- GitHub Actions workflow：`ECC Profile Regression Gate`。
- Run ID：`51239915145`；Job ID：`158273563751`；结果：`success`。
- 执行提交：`f06d8bf497494e8c65f6a7ad776a39fe741edd16`。
- 实际日志输出：86 个轴值；max/mean/RMS/P95 与上表一致；6 个边界、2 个半像素探针、负坐标拒绝均通过；原始文件变更 0。
- Run URL：https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915145
- Gallery 新版本尚未完成 Cloudflare Pages 部署；API 侧资源检查端点返回 404，本轮不把旧部署页面标记为包含 EXP-020。
