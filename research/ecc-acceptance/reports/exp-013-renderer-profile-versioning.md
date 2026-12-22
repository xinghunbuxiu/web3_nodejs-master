# EXP-013 · Renderer Domain 与坐标变换版本化

日期：2026-12-22  
状态：ACCEPTED（配置结构、输入一致性与逐点映射公式核验）；浏览器端仍 NOT RUN。

## 目的

将 EXP-009 至 EXP-012 中反复使用的量化除数、背景 Domain、参考视口和绘图区像素范围收敛为一个可引用、可校验的 renderer profile。配置描述的是公开合成数据的显示变换，不包含任何秘密输入或内部索引。

## 固定 Profile

文件：`research/ecc-gallery/data/renderer-profile-v1.json`  
Schema：`ecc-renderer-profile/v1`  
Profile ID：`sketch2-source-semantics-1440x900-v1`  
SHA-256（文件原始 UTF-8 字节）：`2ed9e5bfa853ae305de9108ce1f29fea9be4d0750019e144f2cc44a9b4bf9fea`

| 字段 | 固定值 |
|---|---:|
| 量化除数 | 59 个十六进制 f，即 (2^{236}-1) |
| 除数位宽 | 236 |
| 背景记录数 | 2,753 |
| 轨迹点数 | 43 |
| Domain X | 0…1,047,478 |
| Domain Y | 0…1,047,930 |
| 参考视口 | 1,440 × 900 |
| SVG | 2,780 × 1,700 |
| X 像素范围 | 30…2,720 |
| Y 像素范围 | 1,670…30 |
| 绘图区跨度 | 2,690 × 1,640 |

## 映射定义

对 fixture 中每个公开点先执行整数除法：

[
q_x = \lfloor x / (2^{236}-1) \rfloor,\quad
q_y = \lfloor y / (2^{236}-1) \rfloor
]

再按 profile 的固定 Domain 和像素范围做线性映射：

[
p_x = 30 + q_x \cdot 2690 / 1047478
]

[
p_y = 1670 - q_y \cdot 1640 / 1047930
]

X/Y 独立缩放，保持 sketch2 的源码语义；不把它误标为等比例仿射投影。

## 验收设计与结果

Gallery 的 EXP-013 从 profile JSON 和两份既有 fixture 读取输入，完成以下断言：

1. schema/profile ID 精确匹配，除数恰为 59 个 f，位宽为 236。
2. 背景点云 2,753 条、轨迹 43 条且 position 连续递增。
3. 从背景 fixture 重新量化得到的 maxX/maxY 与 profile Domain 完全一致。
4. Profile 驱动的映射与同一公式的独立参考映射逐点比较；最大绝对 X/Y 误差均应为 0 px。
5. 计算 SHA-256 profile 文件指纹，并在页面显示，便于部署版本对照。
6. 页面提供只在内存中进行的变异检查：临时把 maxX 加 1，确认映射结果改变；原 profile 文件不被修改。

## 结论

Domain、量化规则、视口和绘图区范围必须作为一个整体版本化。仅固定 maxX/maxY 而不固定除数、像素范围或轴方向，仍可能产生静默的图形变化。profile 更新应创建新版本/新 ID，并保留旧配置，避免历史实验结果被无意覆盖。

## 边界

这是公开合成轨迹的正向坐标映射与 renderer 配置验收，不执行也不提供从公钥、点云或图像恢复私钥、秘密标量、索引或顺序的方法。Cloudflare API 部署成功不等于浏览器端交互截图通过。
