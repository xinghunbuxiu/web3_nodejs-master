# EXP-032 相似变换不变量与负对照

日期：2026-12-23  
状态：CI 复算、断言、Artifact 上传及结果归档全部通过

## 研究问题

区分点云的欧氏几何特征与坐标原点、旋转角度、统一缩放及平移造成的表观变化。

## 数据与方法

- 使用 EXP-005 公开背景点云，按 Renderer Profile v1 量化并去重，共 2648 个唯一坐标。
- 只使用无序点坐标，不使用轨迹顺序、秘密标量或隐藏索引。
- 固定抽样 120,000 个不同点对；所有变换复用完全相同的点对样本。
- 不变量签名为点对欧氏距离除以点云质心 RMS 半径。该签名在旋转、平移和正统一缩放下应保持不变。
- 加入 X 轴 1.5 倍拉伸负对照；该变换不是相似变换，预期签名发生变化。

## 结果

- 相似变换数量：8
- 相似变换最大绝对误差：7.105427e-15
- 负对照平均绝对误差：0.15349432
- 负对照最大绝对误差：0.52116654
- 相似变换误差低于 1e-12：true
- 负对照检出变化：true

## 解释边界

这是确定性数值不变量审计，不是对未知秘密或输入的推断。结果只说明所定义的抽样距离签名对相似变换的数值稳定性；它不证明点云生成机制，也不意味着任意非线性或非均匀变换保持几何结构。

## 资产

- 脚本：scripts/exp032-similarity-invariance.mjs
- 结果：research/ecc-acceptance/results/exp-032-similarity-invariance.json
- Gallery 数据：research/ecc-gallery/data/exp-032-similarity-invariance.json
- Gallery：research/ecc-gallery/index.html#exp032
