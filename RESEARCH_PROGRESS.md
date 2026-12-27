# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 03:22 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**49**
- JSON 文件：**276**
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
| ECC full-window boundary consensus audit | [52049092308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092308) | success | 2026-12-27T03:13:39Z |
| ECC math validation and experiments | [52049092334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092334) | in_progress | 2026-12-27T03:14:17Z |
| ECC full-window consensus independent holdout | [52049092348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092348) | success | 2026-12-27T03:13:46Z |
| ECC affine segment distortion audit | [52049092278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092278) | success | 2026-12-27T03:13:43Z |
| ECC boundary discovery with spurious observations | [52049092274](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092274) | success | 2026-12-27T03:13:49Z |
| ECC missing boundary observations audit | [52049092304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049092304) | success | 2026-12-27T03:13:51Z |
| ECC math validation and experiments | [52049078582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078582) | in_progress | 2026-12-27T03:13:46Z |
| ECC full-window boundary consensus audit | [52049078498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078498) | success | 2026-12-27T03:13:20Z |
| ECC boundary discovery with spurious observations | [52049078530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078530) | success | 2026-12-27T03:13:23Z |
| ECC full-window consensus independent holdout | [52049078533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078533) | success | 2026-12-27T03:13:26Z |
| ECC missing boundary observations audit | [52049078509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078509) | success | 2026-12-27T03:13:25Z |
| ECC affine segment distortion audit | [52049078531](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52049078531) | success | 2026-12-27T03:13:28Z |
| ECC affine segment distortion audit | [52048749910](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749910) | success | 2026-12-27T03:10:28Z |
| ECC full-window consensus independent holdout | [52048749865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749865) | success | 2026-12-27T03:10:38Z |
| ECC boundary discovery with spurious observations | [52048749856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749856) | success | 2026-12-27T03:10:36Z |
| ECC full-window boundary consensus audit | [52048749842](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749842) | success | 2026-12-27T03:10:30Z |
| ECC missing boundary observations audit | [52048749843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749843) | success | 2026-12-27T03:10:34Z |
| ECC math validation and experiments | [52048749840](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048749840) | in_progress | 2026-12-27T03:21:06Z |
| ECC missing boundary observations audit | [52048742564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742564) | success | 2026-12-27T03:10:11Z |
| ECC affine segment distortion audit | [52048742559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742559) | success | 2026-12-27T03:10:10Z |
| ECC full-window boundary consensus audit | [52048742538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742538) | success | 2026-12-27T03:10:14Z |
| ECC full-window consensus independent holdout | [52048742658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742658) | success | 2026-12-27T03:10:16Z |
| ECC boundary discovery with spurious observations | [52048742535](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742535) | success | 2026-12-27T03:10:27Z |
| ECC math validation and experiments | [52048742583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048742583) | in_progress | 2026-12-27T03:20:29Z |
| ECC full-window consensus independent holdout | [52048551493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551493) | success | 2026-12-27T03:09:09Z |
| ECC missing boundary observations audit | [52048551460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551460) | success | 2026-12-27T03:09:14Z |
| ECC math validation and experiments | [52048551528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551528) | failure | 2026-12-27T03:19:32Z |
| ECC boundary discovery with spurious observations | [52048551453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551453) | success | 2026-12-27T03:08:35Z |
| ECC affine segment distortion audit | [52048551462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551462) | success | 2026-12-27T03:08:32Z |
| ECC full-window boundary consensus audit | [52048551445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048551445) | success | 2026-12-27T03:08:58Z |
| ECC boundary discovery with spurious observations | [52048542885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542885) | success | 2026-12-27T03:08:16Z |
| ECC math validation and experiments | [52048542869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542869) | in_progress | 2026-12-27T03:20:27Z |
| ECC affine segment distortion audit | [52048542941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542941) | success | 2026-12-27T03:08:24Z |
| ECC missing boundary observations audit | [52048542878](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542878) | success | 2026-12-27T03:08:39Z |
| ECC full-window consensus independent holdout | [52048542877](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542877) | success | 2026-12-27T03:08:54Z |
| ECC full-window boundary consensus audit | [52048542901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048542901) | success | 2026-12-27T03:08:57Z |
| ECC missing boundary observations audit | [52048524386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524386) | success | 2026-12-27T03:08:09Z |
| ECC boundary discovery with spurious observations | [52048524381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524381) | success | 2026-12-27T03:08:12Z |
| ECC full-window boundary consensus audit | [52048524402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524402) | success | 2026-12-27T03:08:21Z |
| ECC math validation and experiments | [52048524350](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524350) | in_progress | 2026-12-27T03:19:27Z |
| ECC affine segment distortion audit | [52048524389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524389) | success | 2026-12-27T03:08:23Z |
| ECC full-window consensus independent holdout | [52048524353](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048524353) | success | 2026-12-27T03:08:51Z |
| ECC full-window boundary consensus audit | [52048506075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506075) | success | 2026-12-27T03:07:58Z |
| ECC affine segment distortion audit | [52048506106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506106) | success | 2026-12-27T03:07:54Z |
| ECC boundary discovery with spurious observations | [52048506079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506079) | success | 2026-12-27T03:07:55Z |
| ECC missing boundary observations audit | [52048506105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506105) | success | 2026-12-27T03:08:10Z |
| ECC math validation and experiments | [52048506084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506084) | in_progress | 2026-12-27T03:19:02Z |
| ECC full-window consensus independent holdout | [52048506200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048506200) | success | 2026-12-27T03:08:31Z |
| ECC full-window consensus independent holdout | [52048494916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494916) | success | 2026-12-27T03:07:56Z |
| ECC missing boundary observations audit | [52048494875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494875) | success | 2026-12-27T03:07:43Z |
| ECC affine segment distortion audit | [52048494849](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494849) | success | 2026-12-27T03:07:47Z |
| ECC math validation and experiments | [52048494879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494879) | in_progress | 2026-12-27T03:07:33Z |
| ECC full-window boundary consensus audit | [52048494903](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494903) | success | 2026-12-27T03:07:49Z |
| ECC boundary discovery with spurious observations | [52048494890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52048494890) | success | 2026-12-27T03:07:46Z |
| ECC math validation and experiments | [52047891721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52047891721) | success | 2026-12-27T03:18:19Z |
| ECC full-window consensus independent holdout | [52047891692](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52047891692) | success | 2026-12-27T03:02:52Z |
| ECC missing boundary observations audit | [52047891784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52047891784) | success | 2026-12-27T03:02:44Z |
| ECC boundary discovery with spurious observations | [52047891741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52047891741) | success | 2026-12-27T03:02:42Z |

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

- JSON parse run=52049092334 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52049092334 name=ecc-source-seven-piece-visualization-52049092334
- JSON parse run=52049078582 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52049078582 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52049078582 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52049078582 name=ecc-trajectory-scale-audit-52049078582
- JSON parse run=52049078582 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52049078582 name=ecc-source-seven-piece-visualization-52049078582
- JSON parse run=52048749840 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52048749840 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52048749840 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52048749840 name=ecc-trajectory-scale-audit-52048749840
- JSON parse run=52048749840 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52048749840 name=ecc-source-seven-piece-visualization-52048749840
- JSON parse run=52048749840 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52048749840 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52048749840 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52048749840 name=ecc-seven-piece-quantization-robustness-52048749840
- JSON parse run=52048742583 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52048742583 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52048742583 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52048742583 name=ecc-trajectory-scale-audit-52048742583
- JSON parse run=52048742583 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52048742583 name=ecc-source-seven-piece-visualization-52048742583
- JSON parse run=52048742583 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52048742583 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52048742583 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52048742583 name=ecc-seven-piece-quantization-robustness-52048742583
- JSON parse run=52048551528 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52048551528 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
