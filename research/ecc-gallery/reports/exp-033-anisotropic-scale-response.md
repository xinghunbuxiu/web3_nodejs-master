# EXP-033 非等比缩放响应曲线

日期：2026-12-23  
状态：待 CI 复算验收

## 研究问题

量化 X/Y 比例不一致时，无序点云的距离分布与协方差形状如何变化。该实验用于区分统一缩放与非等比缩放，不涉及轨迹顺序或秘密输入。

## 数据与方法

- EXP-005 背景点云经 Renderer Profile v1 量化并去重，固定 2648 个唯一坐标。
- 固定抽样 120,000 个无序点对，所有缩放因子复用同一抽样。
- 以点云质心为中心，仅沿 X 轴分别施加 0.5 至 2.0 倍缩放，Y 轴保持不变。
- 距离签名为点对欧氏距离除以 RMS 半径；另记录协方差特征值比与主轴角变化。

## 结果

- Identity 平均误差：1.780072e-16
- Identity 最大误差：1.332268e-15
- X 拉伸 1.5 倍平均误差：0.15345849
- X 拉伸 1.5 倍最大误差：0.52201502

完整响应曲线见结果 JSON。

## 解释边界

该结果描述指定点云在已知仿射变换下的几何响应，不证明原始数据的生成分布，也不能用于恢复未知输入。

## 资产

- 脚本：scripts/exp033-anisotropic-scale-response.mjs
- 结果：research/ecc-acceptance/results/exp-033-anisotropic-scale-response.json
- Gallery 数据：research/ecc-gallery/data/exp-033-anisotropic-scale-response.json
- Gallery：research/ecc-gallery/index.html#exp033
