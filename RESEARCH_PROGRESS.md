# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 04:51 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**50**
- JSON 文件：**277**
- 原始记录：**42769**
- 有效记录：**12552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3260 | 71.6% | 1.00 |
| 4 | 3772 | 91.7% | 1.00 |
| 5 | 3052 | 96.9% | 1.00 |
| 6 | 2468 | 97.9% | 1.00 |

- 总体 Top-1：**89.0%**（11166/12552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8833/9292）
- 错误排名中 score margin 为 0：**1239/1386**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**10000**
- 接受：**7130**；拒绝：**2870**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（7130/7130）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2480 | 1610 | 100.0% |
| 4 | 3080 | 2420 | 100.0% |
| 5 | 2400 | 1770 | 100.0% |
| 6 | 2040 | 1330 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [51248781539](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781539) | success | 2026-12-23T04:39:30Z |
| ECC boundary discovery with spurious observations | [51248781475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781475) | success | 2026-12-23T04:39:36Z |
| ECC math validation and experiments | [51248781459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781459) | in_progress | 2026-12-23T04:39:46Z |
| ECC full-window consensus independent holdout | [51248781460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781460) | success | 2026-12-23T04:39:28Z |
| ECC full-window boundary consensus audit | [51248781436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781436) | success | 2026-12-23T04:39:29Z |
| ECC missing boundary observations audit | [51248781463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781463) | success | 2026-12-23T04:39:04Z |
| ECC boundary discovery with spurious observations | [51248774935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774935) | success | 2026-12-23T04:39:14Z |
| ECC full-window consensus independent holdout | [51248774932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774932) | success | 2026-12-23T04:39:22Z |
| ECC missing boundary observations audit | [51248774881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774881) | success | 2026-12-23T04:38:56Z |
| ECC full-window boundary consensus audit | [51248774926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774926) | success | 2026-12-23T04:39:08Z |
| ECC affine segment distortion audit | [51248774910](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774910) | success | 2026-12-23T04:38:59Z |
| ECC math validation and experiments | [51248774925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774925) | failure | 2026-12-23T04:47:56Z |
| ECC affine segment distortion audit | [51248768139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768139) | success | 2026-12-23T04:38:47Z |
| ECC full-window boundary consensus audit | [51248768146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768146) | success | 2026-12-23T04:38:52Z |
| ECC missing boundary observations audit | [51248768136](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768136) | success | 2026-12-23T04:38:48Z |
| ECC full-window consensus independent holdout | [51248768149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768149) | success | 2026-12-23T04:38:52Z |
| ECC boundary discovery with spurious observations | [51248768117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768117) | success | 2026-12-23T04:38:46Z |
| ECC math validation and experiments | [51248768135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768135) | in_progress | 2026-12-23T04:49:50Z |
| ECC missing boundary observations audit | [51248442592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442592) | success | 2026-12-23T04:36:46Z |
| ECC full-window consensus independent holdout | [51248442599](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442599) | success | 2026-12-23T04:36:52Z |
| ECC boundary discovery with spurious observations | [51248442457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442457) | success | 2026-12-23T04:37:05Z |
| ECC full-window boundary consensus audit | [51248442537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442537) | success | 2026-12-23T04:36:49Z |
| ECC affine segment distortion audit | [51248442433](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442433) | success | 2026-12-23T04:37:06Z |
| ECC math validation and experiments | [51248442463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442463) | failure | 2026-12-23T04:45:06Z |
| ECC boundary discovery with spurious observations | [51248407093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407093) | success | 2026-12-23T04:36:45Z |
| ECC full-window boundary consensus audit | [51248407029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407029) | success | 2026-12-23T04:36:42Z |
| ECC affine segment distortion audit | [51248407057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407057) | success | 2026-12-23T04:37:03Z |
| ECC full-window consensus independent holdout | [51248407041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407041) | success | 2026-12-23T04:36:54Z |
| ECC missing boundary observations audit | [51248407252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407252) | success | 2026-12-23T04:36:29Z |
| ECC math validation and experiments | [51248407058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248407058) | in_progress | 2026-12-23T04:37:07Z |
| ECC affine segment distortion audit | [51248388641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388641) | success | 2026-12-23T04:36:19Z |
| ECC missing boundary observations audit | [51248388750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388750) | success | 2026-12-23T04:36:16Z |
| ECC full-window consensus independent holdout | [51248388686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388686) | success | 2026-12-23T04:36:39Z |
| ECC full-window boundary consensus audit | [51248388777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388777) | success | 2026-12-23T04:36:22Z |
| ECC boundary discovery with spurious observations | [51248388695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388695) | success | 2026-12-23T04:36:24Z |
| ECC math validation and experiments | [51248388664](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248388664) | success | 2026-12-23T04:46:11Z |
| ECC math validation and experiments | [51248362824](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362824) | in_progress | 2026-12-23T04:36:09Z |
| ECC boundary discovery with spurious observations | [51248362683](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362683) | success | 2026-12-23T04:36:03Z |
| ECC full-window consensus independent holdout | [51248362776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362776) | success | 2026-12-23T04:36:13Z |
| ECC missing boundary observations audit | [51248362735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362735) | success | 2026-12-23T04:36:20Z |
| ECC full-window boundary consensus audit | [51248362781](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362781) | success | 2026-12-23T04:36:03Z |
| ECC affine segment distortion audit | [51248362763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248362763) | success | 2026-12-23T04:36:18Z |
| ECC math validation and experiments | [51240203305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203305) | failure | 2026-12-23T04:05:36Z |
| ECC missing boundary observations audit | [51240203312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203312) | success | 2026-12-23T03:44:03Z |
| ECC full-window consensus independent holdout | [51240203306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203306) | success | 2026-12-23T03:43:48Z |
| ECC full-window boundary consensus audit | [51240203301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203301) | success | 2026-12-23T03:43:34Z |
| ECC affine segment distortion audit | [51240203320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203320) | success | 2026-12-23T03:44:17Z |
| ECC boundary discovery with spurious observations | [51240203374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203374) | success | 2026-12-23T03:44:18Z |
| ECC math validation and experiments | [51240196221](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196221) | failure | 2026-12-23T04:04:38Z |
| ECC boundary discovery with spurious observations | [51240196112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196112) | success | 2026-12-23T03:44:09Z |
| ECC affine segment distortion audit | [51240196150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196150) | success | 2026-12-23T03:44:06Z |
| ECC full-window boundary consensus audit | [51240196090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196090) | success | 2026-12-23T03:43:22Z |
| ECC full-window consensus independent holdout | [51240196095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196095) | success | 2026-12-23T03:43:49Z |
| ECC missing boundary observations audit | [51240196071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196071) | success | 2026-12-23T03:43:37Z |
| ECC math validation and experiments | [51240185912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185912) | success | 2026-12-23T04:05:35Z |
| ECC affine segment distortion audit | [51240185963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185963) | success | 2026-12-23T03:44:07Z |
| ECC boundary discovery with spurious observations | [51240185959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185959) | success | 2026-12-23T03:44:15Z |
| ECC full-window consensus independent holdout | [51240185942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185942) | success | 2026-12-23T03:43:48Z |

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

- JSON parse run=51248781459 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51248781459 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51248781459 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51248781459 name=ecc-trajectory-scale-audit-51248781459
- JSON parse run=51248781459 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51248781459 name=ecc-source-seven-piece-visualization-51248781459
- JSON parse run=51248774925 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248774925 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248774925 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248774925 name=ecc-seven-piece-quantization-robustness-51248774925
- JSON parse run=51248774925 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51248774925 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51248774925 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51248774925 name=ecc-trajectory-scale-audit-51248774925
- JSON parse run=51248774925 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51248774925 name=ecc-source-seven-piece-visualization-51248774925
- JSON parse run=51248768135 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248768135 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248768135 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248768135 name=ecc-seven-piece-quantization-robustness-51248768135
- JSON parse run=51248768135 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51248768135 name=ecc-source-seven-piece-visualization-51248768135
- JSON parse run=51248768135 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51248768135 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51248768135 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51248768135 name=ecc-trajectory-scale-audit-51248768135
- JSON parse run=51248442463 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248442463 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248442463 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248442463 name=ecc-seven-piece-quantization-robustness-51248442463
