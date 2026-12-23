# EXP-031 局部主轴跨尺度持续性检验

日期：2026-12-23  
状态：独立复算完成；CI 复算验收中

## 研究问题

同一局部区域内，背景点云的主轴方向是否会随着观察窗口从小尺度扩展到大尺度而保持一致？本实验关注局部协方差主轴在相邻窗口尺度之间的持续性。

## 数据与方法

- 使用 EXP-005 公开背景点云，按 Renderer Profile v1 量化并去重，共 2648 个唯一坐标。
- 只使用无序背景坐标；不使用轨迹点、点序、秘密标量或隐藏索引。
- 3×3 固定中心 x,y ∈ {0.25,0.50,0.75}；窗口宽度为 0.25、0.50、0.75。
- 每个窗口计算协方差主轴方向 θ 与各向异性强度 A。相邻尺度方向持续性 C = sqrt(A_small × A_large) × cos(2(θ_small − θ_large))。
- 共 18 个中心/尺度比较单元。先用独立 199 组均匀点云估计均值和标准差，再用独立 999 组点云对 18 个标准化偏差的最大绝对值进行全局校准。

## 结果

- 观测全局最大 |Z|：2.212246
- 95% 全局模拟临界值：2.842148
- Monte Carlo 全局 p 值：0.283
- 校准模拟超过观测值：282/999
- 5% 水平：不拒绝零假设

## 解释边界

不拒绝零假设不证明局部方向完全随机，也不证明生成机制是 Poisson 过程；结果只适用于本实验指定的窗口中心、尺度与均匀独立点云零假设。窗口相互重叠，18 个单元不视为独立；多重性由完整点云级最大统计量模拟校准。

## 资产

- 脚本：scripts/exp031-local-axis-scale-persistence.mjs
- 结果：research/ecc-acceptance/results/exp-031-local-axis-scale-persistence.json
- Gallery 数据：research/ecc-gallery/data/exp-031-local-axis-scale-persistence.json
- Gallery：research/ecc-gallery/index.html#exp031
