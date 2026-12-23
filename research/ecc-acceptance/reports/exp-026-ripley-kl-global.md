# EXP-026 Ripley K/L 累积空间统计

日期：2026-12-23  
状态：脚本与 CI 已提交；数值复算待 CI 完成。

## 研究问题

EXP-024/025 使用分箱配对相关函数 g(r)。本实验改用 Ripley K/L 累积统计：对每个半径 r 累计所有距离不超过 r 的无序点对，观察从微观到较大尺度的整体偏离。

## 固定数据

- 输入：EXP-005 背景点云 2,753 条原始记录，按 Renderer Profile v1 量化并去重为 2,648 个唯一坐标。
- 空间域：[0,1]²；不使用输入顺序、轨迹顺序或隐藏索引。
- 半径：0 至 0.08，32 个累计半径点。

## 估计与校正

采用 translation edge correction：每个无序点对按 1/((1-|dx|)(1-|dy|)) 加权。有限样本归一化为

K(r) = 2/[N(N−1)] × Σ(i<j, dᵢⱼ≤r) weight(i,j)

并计算 L(r)=sqrt(K(r)/π) 与 L(r)-r。整条曲线的检验统计量为各半径上相对 Pilot 均值和标准差的最大绝对标准化偏差。

## 模拟检验设计

- Pilot：199 组独立均匀点云，估计每个半径的均值与标准差。
- Calibration：499 组独立均匀点云，校准最大标准化偏差的 95% 临界值。
- Pilot 与 Calibration 使用独立种子流，避免同批模拟同时估计标准化参数和校准极值阈值。
- 全局 Monte Carlo p 值采用 (1 + exceedances)/(499 + 1)。

## 结果

等待 GitHub Actions 完成后补录观测统计量、临界值、全局 p 值、同时包络越界半径及结论。当前不预设检验结果。

## 解释边界

未拒绝零假设不等于证明数据由 Poisson 过程生成；拒绝也仅表示该统计量、半径范围与模拟零假设下存在整体偏离。该实验不涉及私钥、秘密标量或隐藏序列推断。

## 验收

- 复算脚本：scripts/exp026-ripley-kl-global.mjs
- 工作流：.github/workflows/ecc-ripley-kl.yml
- 结果 JSON：research/ecc-acceptance/results/exp-026-ripley-kl-global.json（CI 生成 artifact，待验收后归档）
- Gallery：research/ecc-gallery/index.html#exp026
