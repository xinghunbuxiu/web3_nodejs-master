# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 11:16 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**46**
- 成功运行：**40**
- JSON 文件：**182**
- 原始记录：**39769**
- 有效记录：**9552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2516 | 71.3% | 1.00 |
| 4 | 2848 | 91.7% | 1.00 |
| 5 | 2332 | 97.0% | 1.00 |
| 6 | 1856 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（8484/9552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（6691/7036）
- 错误排名中 score margin 为 0：**954/1068**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**7000**
- 接受：**4991**；拒绝：**2009**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4991/4991）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1736 | 1127 | 100.0% |
| 4 | 2156 | 1694 | 100.0% |
| 5 | 1680 | 1239 | 100.0% |
| 6 | 1428 | 931 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [51774608611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608611) | success | 2026-12-25T11:03:12Z |
| ECC missing boundary observations audit | [51774608612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608612) | success | 2026-12-25T11:03:34Z |
| ECC affine segment distortion audit | [51774608771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608771) | success | 2026-12-25T11:03:02Z |
| ECC boundary discovery with spurious observations | [51774608590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608590) | success | 2026-12-25T11:02:56Z |
| ECC full-window boundary consensus audit | [51774608675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608675) | success | 2026-12-25T11:02:55Z |
| ECC math validation and experiments | [51774608626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774608626) | in_progress | 2026-12-25T11:14:57Z |
| ECC full-window boundary consensus audit | [51774587481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587481) | success | 2026-12-25T11:02:49Z |
| ECC boundary discovery with spurious observations | [51774587325](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587325) | success | 2026-12-25T11:02:30Z |
| ECC affine segment distortion audit | [51774587280](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587280) | success | 2026-12-25T11:02:44Z |
| ECC full-window consensus independent holdout | [51774587339](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587339) | success | 2026-12-25T11:02:57Z |
| ECC missing boundary observations audit | [51774587415](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587415) | success | 2026-12-25T11:03:19Z |
| ECC math validation and experiments | [51774587374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774587374) | in_progress | 2026-12-25T11:05:00Z |
| ECC boundary discovery with spurious observations | [51774582929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582929) | success | 2026-12-25T11:02:24Z |
| ECC missing boundary observations audit | [51774582940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582940) | success | 2026-12-25T11:02:47Z |
| ECC full-window boundary consensus audit | [51774582951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582951) | success | 2026-12-25T11:02:50Z |
| ECC full-window consensus independent holdout | [51774582931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582931) | success | 2026-12-25T11:02:46Z |
| ECC affine segment distortion audit | [51774582987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582987) | success | 2026-12-25T11:02:19Z |
| ECC math validation and experiments | [51774582973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774582973) | in_progress | 2026-12-25T11:14:04Z |
| ECC affine segment distortion audit | [51774577900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577900) | success | 2026-12-25T11:02:15Z |
| ECC missing boundary observations audit | [51774577925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577925) | success | 2026-12-25T11:02:16Z |
| ECC full-window consensus independent holdout | [51774577885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577885) | success | 2026-12-25T11:02:53Z |
| ECC full-window boundary consensus audit | [51774577975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577975) | success | 2026-12-25T11:02:39Z |
| ECC boundary discovery with spurious observations | [51774577904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577904) | success | 2026-12-25T11:02:33Z |
| ECC math validation and experiments | [51774577893](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774577893) | in_progress | 2026-12-25T11:15:00Z |
| ECC missing boundary observations audit | [51774459185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459185) | success | 2026-12-25T11:01:54Z |
| ECC full-window consensus independent holdout | [51774459216](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459216) | success | 2026-12-25T11:01:59Z |
| ECC full-window boundary consensus audit | [51774459229](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459229) | success | 2026-12-25T11:01:35Z |
| ECC boundary discovery with spurious observations | [51774459162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459162) | success | 2026-12-25T11:01:32Z |
| ECC affine segment distortion audit | [51774459263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459263) | success | 2026-12-25T11:01:13Z |
| ECC math validation and experiments | [51774459183](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774459183) | in_progress | 2026-12-25T11:03:49Z |
| ECC full-window consensus independent holdout | [51774429627](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429627) | success | 2026-12-25T11:01:08Z |
| ECC affine segment distortion audit | [51774429631](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429631) | success | 2026-12-25T11:01:10Z |
| ECC boundary discovery with spurious observations | [51774429660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429660) | success | 2026-12-25T11:01:24Z |
| ECC full-window boundary consensus audit | [51774429754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429754) | success | 2026-12-25T11:01:28Z |
| ECC missing boundary observations audit | [51774429634](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429634) | success | 2026-12-25T11:02:05Z |
| ECC math validation and experiments | [51774429630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774429630) | success | 2026-12-25T11:14:32Z |
| ECC affine segment distortion audit | [51774413314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413314) | success | 2026-12-25T11:00:50Z |
| ECC full-window boundary consensus audit | [51774413347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413347) | success | 2026-12-25T11:00:55Z |
| ECC boundary discovery with spurious observations | [51774413300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413300) | success | 2026-12-25T11:00:56Z |
| ECC full-window consensus independent holdout | [51774413368](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413368) | success | 2026-12-25T11:01:10Z |
| ECC missing boundary observations audit | [51774413275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413275) | success | 2026-12-25T11:01:37Z |
| ECC math validation and experiments | [51774413324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774413324) | in_progress | 2026-12-25T11:03:23Z |
| ECC full-window boundary consensus audit | [51774314664](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774314664) | success | 2026-12-25T11:00:45Z |
| ECC affine segment distortion audit | [51774314662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774314662) | success | 2026-12-25T11:00:35Z |
| ECC full-window consensus independent holdout | [51774314648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774314648) | success | 2026-12-25T11:01:02Z |
| ECC missing boundary observations audit | [51774314697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51774314697) | success | 2026-12-25T11:01:19Z |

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

- JSON parse run=51774608626 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51774608626 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51774608626 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51774608626 name=ecc-seven-piece-quantization-robustness-51774608626
- JSON parse run=51774608626 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51774608626 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51774608626 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51774608626 name=ecc-trajectory-scale-audit-51774608626
- JSON parse run=51774608626 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51774608626 name=ecc-source-seven-piece-visualization-51774608626
- JSON parse run=51774587374 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51774587374 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51774587374 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51774587374 name=ecc-trajectory-scale-audit-51774587374
- JSON parse run=51774587374 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51774587374 name=ecc-source-seven-piece-visualization-51774587374
- JSON parse run=51774582973 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51774582973 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51774582973 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51774582973 name=ecc-trajectory-scale-audit-51774582973
- JSON parse run=51774582973 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51774582973 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51774582973 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51774582973 name=ecc-seven-piece-quantization-robustness-51774582973
- JSON parse run=51774582973 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51774582973 name=ecc-source-seven-piece-visualization-51774582973
- JSON parse run=51774577893 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51774577893 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51774577893 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51774577893 name=ecc-trajectory-scale-audit-51774577893
