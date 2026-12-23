# EXP-027 Ripley K/L 扩展半径全曲线检验

日期：2026-12-23  
状态：复算与 CI 验收进行中。

## 研究问题

EXP-026 的最大半径为 0.08。本实验把范围扩展至 0.25，以观察更大空间尺度上的累积聚集或疏散偏离。

## 固定数据与口径

- EXP-005 原始背景点云 2,753 条记录，按 Renderer Profile v1 量化并去重为 2,648 个唯一坐标。
- 单位正方形 [0,1]²；不使用输入顺序或轨迹顺序。
- 半径范围 0.005 至 0.25，50 个累计半径点。
- translation edge correction：`1/((1-|dx|)(1-|dy|))`。
- `K(r)=2/[N(N−1)] × Σ(i<j,d≤r) weight(i,j)`；`L(r)=sqrt(K(r)/π)`。

## 全曲线检验

Pilot 199 组，Calibration 499 组，使用独立固定种子流。统计量为 50 个半径上的最大标准化绝对偏差；通过独立 Calibration 的 95% 分位数构造同时包络，并计算 Monte Carlo 全局 p 值。

## 结果

待复算完成后补录观测统计量、临界值、全局 p 值、越界半径及结论。不得把未拒绝零假设解释为已证明 Poisson 生成机制。

## 验收

- 脚本：`scripts/exp027-ripley-kl-extended.mjs`
- 工作流：`.github/workflows/ecc-ripley-kl-extended.yml`
- 结果：`research/ecc-acceptance/results/exp-027-ripley-kl-extended.json`
- Gallery：`research/ecc-gallery/index.html#exp027`
