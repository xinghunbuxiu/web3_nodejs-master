# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 11:56 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**43**
- 成功运行：**36**
- JSON 文件：**198**
- 原始记录：**36769**
- 有效记录：**6552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1772 | 70.7% | 1.00 |
| 4 | 1924 | 91.6% | 1.00 |
| 5 | 1612 | 97.1% | 1.00 |
| 6 | 1244 | 98.2% | 1.00 |

- 总体 Top-1：**88.6%**（5802/6552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（4549/4780）
- 错误排名中 score margin 为 0：**669/750**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**4000**
- 接受：**2852**；拒绝：**1148**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2852/2852）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 992 | 644 | 100.0% |
| 4 | 1232 | 968 | 100.0% |
| 5 | 960 | 708 | 100.0% |
| 6 | 816 | 532 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [52287457080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457080) | success | 2026-12-28T11:43:32Z |
| ECC full-window boundary consensus audit | [52287457238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457238) | success | 2026-12-28T11:43:36Z |
| ECC affine segment distortion audit | [52287457147](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457147) | success | 2026-12-28T11:43:46Z |
| ECC boundary discovery with spurious observations | [52287457284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457284) | success | 2026-12-28T11:43:51Z |
| ECC missing boundary observations audit | [52287457168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457168) | success | 2026-12-28T11:43:30Z |
| ECC math validation and experiments | [52287457070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457070) | in_progress | 2026-12-28T11:46:33Z |
| ECC boundary discovery with spurious observations | [52287447025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447025) | success | 2026-12-28T11:42:17Z |
| ECC affine segment distortion audit | [52287446992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287446992) | success | 2026-12-28T11:42:24Z |
| ECC missing boundary observations audit | [52287447068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447068) | success | 2026-12-28T11:42:38Z |
| ECC full-window consensus independent holdout | [52287446980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287446980) | success | 2026-12-28T11:42:36Z |
| ECC full-window boundary consensus audit | [52287447015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447015) | success | 2026-12-28T11:42:31Z |
| ECC math validation and experiments | [52287447023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447023) | in_progress | 2026-12-28T11:55:33Z |
| ECC missing boundary observations audit | [52287440779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440779) | success | 2026-12-28T11:41:51Z |
| ECC full-window boundary consensus audit | [52287440585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440585) | success | 2026-12-28T11:41:53Z |
| ECC affine segment distortion audit | [52287440578](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440578) | success | 2026-12-28T11:41:43Z |
| ECC full-window consensus independent holdout | [52287440562](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440562) | success | 2026-12-28T11:41:47Z |
| ECC boundary discovery with spurious observations | [52287440618](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440618) | success | 2026-12-28T11:41:37Z |
| ECC math validation and experiments | [52287440538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287440538) | in_progress | 2026-12-28T11:55:32Z |
| ECC missing boundary observations audit | [52287336192](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336192) | success | 2026-12-28T11:40:47Z |
| ECC full-window boundary consensus audit | [52287336255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336255) | success | 2026-12-28T11:40:53Z |
| ECC boundary discovery with spurious observations | [52287336247](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336247) | success | 2026-12-28T11:40:55Z |
| ECC full-window consensus independent holdout | [52287336160](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336160) | success | 2026-12-28T11:41:06Z |
| ECC affine segment distortion audit | [52287336213](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336213) | success | 2026-12-28T11:41:07Z |
| ECC math validation and experiments | [52287336221](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287336221) | failure | 2026-12-28T11:52:50Z |
| ECC boundary discovery with spurious observations | [52287326108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287326108) | success | 2026-12-28T11:40:47Z |
| ECC missing boundary observations audit | [52287326091](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287326091) | success | 2026-12-28T11:40:44Z |
| ECC full-window boundary consensus audit | [52287325750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287325750) | success | 2026-12-28T11:40:53Z |
| ECC full-window consensus independent holdout | [52287325711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287325711) | success | 2026-12-28T11:41:06Z |
| ECC affine segment distortion audit | [52287325699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287325699) | success | 2026-12-28T11:41:13Z |
| ECC math validation and experiments | [52287326110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287326110) | in_progress | 2026-12-28T11:43:11Z |
| ECC boundary discovery with spurious observations | [52287317350](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317350) | success | 2026-12-28T11:40:49Z |
| ECC full-window consensus independent holdout | [52287317242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317242) | success | 2026-12-28T11:40:52Z |
| ECC affine segment distortion audit | [52287317354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317354) | success | 2026-12-28T11:40:33Z |
| ECC full-window boundary consensus audit | [52287317312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317312) | success | 2026-12-28T11:40:52Z |
| ECC missing boundary observations audit | [52287317282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317282) | success | 2026-12-28T11:40:38Z |
| ECC math validation and experiments | [52287317254](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287317254) | failure | 2026-12-28T11:52:50Z |
| ECC missing boundary observations audit | [52287311362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311362) | success | 2026-12-28T11:40:28Z |
| ECC boundary discovery with spurious observations | [52287311488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311488) | success | 2026-12-28T11:40:24Z |
| ECC affine segment distortion audit | [52287311425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311425) | success | 2026-12-28T11:40:25Z |
| ECC full-window boundary consensus audit | [52287311483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311483) | success | 2026-12-28T11:40:20Z |
| ECC full-window consensus independent holdout | [52287311367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311367) | success | 2026-12-28T11:40:32Z |
| ECC math validation and experiments | [52287311351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287311351) | failure | 2026-12-28T11:49:54Z |
| ECC affine segment distortion audit | [52279745289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745289) | success | 2026-12-28T10:57:29Z |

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

## 7. 采集警告

- JSON parse run=52287457070 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52287457070 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52287457070 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52287457070 name=ecc-trajectory-scale-audit-52287457070
- JSON parse run=52287440538 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52287440538 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52287440538 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52287440538 name=ecc-seven-piece-quantization-robustness-52287440538
- JSON parse run=52287440538 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52287440538 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52287440538 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52287440538 name=ecc-trajectory-scale-audit-52287440538
- JSON parse run=52287336221 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52287336221 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52287336221 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52287336221 name=ecc-trajectory-scale-audit-52287336221
- JSON parse run=52287336221 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52287336221 name=ecc-source-seven-piece-visualization-52287336221
- JSON parse run=52287326110 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52287326110 name=ecc-source-seven-piece-visualization-52287326110
- JSON parse run=52287326110 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52287326110 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52287326110 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52287326110 name=ecc-seven-piece-quantization-robustness-52287326110
- JSON parse run=52287326110 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52287326110 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52287326110 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52287326110 name=ecc-trajectory-scale-audit-52287326110
- JSON parse run=52287317254 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52287317254 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
