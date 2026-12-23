# EXP-027 Ripley K/L 扩展半径全曲线检验

日期：2026-12-23  
状态：**PASS（GitHub Actions 复算及结构断言通过）**

## 研究问题

EXP-026 的最大半径为 0.08。本实验把范围扩展至 0.25，观察更大空间尺度上的累积聚集或疏散偏离。

## 固定数据与口径

- EXP-005 原始背景点云 2,753 条记录，按 Renderer Profile v1 量化并去重为 2,648 个唯一坐标。
- 单位正方形 [0,1]²；不使用输入顺序或轨迹顺序。
- 半径范围 0.005 至 0.25，50 个累计半径点。
- translation edge correction：`1/((1-|dx|)(1-|dy|))`。
- `K(r)=2/[N(N−1)] × Σ(i<j,d≤r) weight(i,j)`；`L(r)=sqrt(K(r)/π)`。

## 全曲线检验方法

Pilot 199 组，Calibration 499 组，使用独立固定种子流。统计量为 50 个半径上的最大标准化绝对偏差。Pilot 估计各半径均值与标准差，独立 Calibration 的最大统计量 95% 分位数构造双侧同时包络；全局 Monte Carlo p 值采用 `(1 + exceedances)/(499 + 1)`。

## 结果

| 指标 | 结果 |
|---|---:|
| 唯一坐标 | 2,648 |
| 观测最大标准化偏差 T | 2.112874 |
| 95% 临界值 | 2.914423 |
| 全局 Monte Carlo p 值 | **0.242** |
| Calibration 超过观测 T | 120 / 499 |
| 同时包络越界半径 | 0 |
| 5% 水平是否拒绝零假设 | 否 |

在 0.005–0.25 的 50 个半径上，观测曲线均位于 95% 同时包络内。按本实验预先定义的检验口径，在 5% 水平下不拒绝均匀独立点云零假设。

## 解释边界

这是“未发现足够证据拒绝该零假设”，不是“证明数据由 Poisson 过程生成”。检验结论只适用于当前归一化点集、边界修正、半径范围和模拟校准方案；不能排除非平稳强度、其他尺度或其他空间结构。

## 可复现资产

- 脚本：`scripts/exp027-ripley-kl-extended.mjs`
- 工作流：`.github/workflows/ecc-ripley-kl-extended.yml`
- 结果：`research/ecc-gallery/data/exp-027-ripley-kl-extended.json`（Gallery 展示数据，数值按 10 位小数精度展示；完整精度复算产物见 CI artifact）
- Gallery：`research/ecc-gallery/index.html#exp027`
- CI：[Run 51303105151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51303105151)（完整精度 JSON artifact）
- Cloudflare Pages 预览：[打开 EXP-027 Gallery](https://research-ecc-math-validation.ecc-research-gallery.pages.dev/#exp027)
