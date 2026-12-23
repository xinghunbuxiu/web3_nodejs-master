# EXP-026 Ripley K/L 累积空间统计

日期：2026-12-23  
状态：数值复算完成；GitHub Actions PASS（Run 51301422269）。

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

复算结果（固定种子，可重复）：

- 观测最大标准化偏差：2.306242。
- 95% 全曲线临界值：3.018623。
- 全局 Monte Carlo p 值：**0.2740**（136/499 次 calibration 统计量不小于观测值）。
- 同时包络外半径：无。
- 5% 水平结论：**未拒绝独立均匀点云零假设**。

在较大半径处，观测 L(r)-r 多数为负，但最大标准化偏差仍处于全曲线同时包络内；目前不能将其解释为显著空间排斥。

## 解释边界

未拒绝零假设不等于证明数据由 Poisson 过程生成；拒绝也仅表示该统计量、半径范围与模拟零假设下存在整体偏离。该实验不涉及私钥、秘密标量或隐藏序列推断。

## 验收

- 复算脚本：scripts/exp026-ripley-kl-global.mjs
- 工作流：.github/workflows/ecc-ripley-kl.yml
- 结果 JSON：research/ecc-acceptance/results/exp-026-ripley-kl-global.json（已提交，包含 32 个半径点及同时包络）
- Gallery：research/ecc-gallery/index.html#exp026

- GitHub Actions：PASS，Run [51301422269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301422269)；复算、结构断言、结果 artifact 上传均成功。
- Artifact：[EXP-026 结果包](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301422269/artifacts/17648717857)。
