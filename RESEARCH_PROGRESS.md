# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 13:29 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**26**
- JSON 文件：**63**
- 原始记录：**19521**
- 有效记录：**2552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 780 | 68.3% | 1.00 |
| 4 | 692 | 91.0% | 1.00 |
| 5 | 652 | 97.9% | 1.00 |
| 6 | 428 | 99.3% | 1.00 |

- 总体 Top-1：**87.2%**（2226/2552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.5%**（1693/1772）
- 错误排名中 score margin 为 0：**289/326**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [51342924513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924513) | queued | 2026-12-23T13:23:22Z |
| ECC full-window boundary consensus audit | [51342924499](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924499) | queued | 2026-12-23T13:23:22Z |
| ECC affine segment distortion audit | [51342924421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924421) | queued | 2026-12-23T13:23:22Z |
| ECC math validation and experiments | [51342924447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924447) | queued | 2026-12-23T13:23:22Z |
| ECC boundary discovery with spurious observations | [51342924448](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924448) | queued | 2026-12-23T13:23:22Z |
| ECC missing boundary observations audit | [51342924487](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342924487) | queued | 2026-12-23T13:23:22Z |
| ECC affine segment distortion audit | [51342896211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342896211) | queued | 2026-12-23T13:23:13Z |
| ECC full-window boundary consensus audit | [51342896116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342896116) | queued | 2026-12-23T13:23:13Z |
| ECC missing boundary observations audit | [51342896154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342896154) | queued | 2026-12-23T13:23:13Z |
| ECC boundary discovery with spurious observations | [51342896169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342896169) | queued | 2026-12-23T13:23:13Z |
| ECC full-window consensus independent holdout | [51342896159](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342896159) | queued | 2026-12-23T13:23:13Z |
| ECC affine segment distortion audit | [51342876879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342876879) | queued | 2026-12-23T13:23:08Z |
| ECC full-window consensus independent holdout | [51342876909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342876909) | queued | 2026-12-23T13:23:08Z |
| ECC math validation and experiments | [51342876898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342876898) | queued | 2026-12-23T13:23:08Z |
| ECC full-window boundary consensus audit | [51342877154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342877154) | queued | 2026-12-23T13:23:08Z |
| ECC boundary discovery with spurious observations | [51342876951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342876951) | queued | 2026-12-23T13:23:08Z |
| ECC missing boundary observations audit | [51342878074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342878074) | queued | 2026-12-23T13:23:08Z |
| ECC math validation and experiments | [51342085685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085685) | queued | 2026-12-23T13:19:11Z |
| ECC boundary discovery with spurious observations | [51342085530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085530) | queued | 2026-12-23T13:19:11Z |
| ECC missing boundary observations audit | [51342085629](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085629) | queued | 2026-12-23T13:19:11Z |
| ECC full-window consensus independent holdout | [51342085517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085517) | queued | 2026-12-23T13:19:11Z |
| ECC full-window boundary consensus audit | [51342085577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085577) | queued | 2026-12-23T13:19:11Z |
| ECC affine segment distortion audit | [51342085478](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342085478) | queued | 2026-12-23T13:19:11Z |
| ECC math validation and experiments | [51342076249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076249) | queued | 2026-12-23T13:19:08Z |
| ECC boundary discovery with spurious observations | [51342076239](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076239) | success | 2026-12-23T13:29:06Z |
| ECC missing boundary observations audit | [51342076213](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076213) | success | 2026-12-23T13:29:08Z |
| ECC full-window consensus independent holdout | [51342076248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076248) | success | 2026-12-23T13:29:12Z |
| ECC full-window boundary consensus audit | [51342076243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076243) | success | 2026-12-23T13:29:19Z |
| ECC affine segment distortion audit | [51342076224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342076224) | in_progress | 2026-12-23T13:29:15Z |
| ECC math validation and experiments | [51342068376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068376) | queued | 2026-12-23T13:19:05Z |
| ECC full-window boundary consensus audit | [51342068371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068371) | success | 2026-12-23T13:28:40Z |
| ECC missing boundary observations audit | [51342068439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068439) | success | 2026-12-23T13:28:36Z |
| ECC affine segment distortion audit | [51342068421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068421) | success | 2026-12-23T13:28:14Z |
| ECC full-window consensus independent holdout | [51342068381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068381) | success | 2026-12-23T13:28:23Z |
| ECC boundary discovery with spurious observations | [51342068464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51342068464) | success | 2026-12-23T13:28:24Z |
| ECC math validation and experiments | [51338336656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336656) | queued | 2026-12-23T13:00:14Z |
| ECC boundary discovery with spurious observations | [51338336545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336545) | success | 2026-12-23T13:24:40Z |
| ECC full-window consensus independent holdout | [51338336580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336580) | success | 2026-12-23T13:24:19Z |
| ECC affine segment distortion audit | [51338336557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336557) | success | 2026-12-23T13:24:14Z |
| ECC full-window boundary consensus audit | [51338336551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336551) | success | 2026-12-23T13:24:56Z |
| ECC missing boundary observations audit | [51338336867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336867) | success | 2026-12-23T13:24:39Z |
| ECC affine segment distortion audit | [51338315460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315460) | success | 2026-12-23T13:24:05Z |
| ECC math validation and experiments | [51338315257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315257) | queued | 2026-12-23T13:00:08Z |
| ECC missing boundary observations audit | [51338315209](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315209) | success | 2026-12-23T13:23:53Z |
| ECC boundary discovery with spurious observations | [51338315179](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315179) | success | 2026-12-23T13:23:54Z |
| ECC full-window boundary consensus audit | [51338315201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315201) | success | 2026-12-23T13:23:49Z |
| ECC full-window consensus independent holdout | [51338315192](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315192) | success | 2026-12-23T13:24:16Z |
| ECC math validation and experiments | [51338304243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304243) | queued | 2026-12-23T13:00:05Z |
| ECC boundary discovery with spurious observations | [51338304139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304139) | success | 2026-12-23T13:23:35Z |
| ECC missing boundary observations audit | [51338304046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304046) | success | 2026-12-23T13:23:17Z |
| ECC full-window boundary consensus audit | [51338304072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304072) | success | 2026-12-23T13:23:11Z |
| ECC full-window consensus independent holdout | [51338304064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304064) | success | 2026-12-23T13:23:22Z |
| ECC affine segment distortion audit | [51338304070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304070) | success | 2026-12-23T13:23:24Z |
| ECC math validation and experiments | [51338276297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276297) | queued | 2026-12-23T12:59:58Z |
| ECC missing boundary observations audit | [51338276230](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276230) | success | 2026-12-23T13:22:51Z |
| ECC boundary discovery with spurious observations | [51338276261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276261) | success | 2026-12-23T13:22:37Z |

## 5. 已确认的研究边界

1. 43 轮 comb multiplication 的中间状态可用于重建该实现的 scalar digit 路径，并与独立标量乘法交叉验证。
2. 完整轨迹统一缩放后再切段保留整体几何关系；各段独立拟合会破坏段间相对位置和尺度。
3. 对应点已知时，两个不同匹配点可确定保方向二维相似变换；一个点不足以确定旋转和尺度。
4. Full-window monotonic consensus 加入全窗口一致性约束；三点重叠仍有歧义，应使用排名置信度与拒绝机制。
5. 当前证据以合成、有序点列为主，尚未证明适用于真实图片点云、无序检测、遮挡或未知边界。

## 6. 下一步

- 推进真实图片点云提取、去噪、骨架/轨迹候选生成和局部边缘窗口匹配。
- 加入第一/第二名共识差、同分候选数、跨尺度稳定性等拒绝机制。
- Holdout 按轨迹/seed 分组，避免同一轨迹的不同参数组合泄漏。
- 保存原图哈希、预处理参数、阈值、坐标变换与 Artifact，确保复现。
- 几何实验只验证轨迹结构与匹配方法；**不能据此反推出 ECC 私钥**.
