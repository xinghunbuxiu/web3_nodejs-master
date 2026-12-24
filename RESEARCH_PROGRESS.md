# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 05:18 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**47**
- JSON 文件：**195**
- 原始记录：**41769**
- 有效记录：**11552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3012 | 71.5% | 1.00 |
| 4 | 3464 | 91.7% | 1.00 |
| 5 | 2812 | 96.9% | 1.00 |
| 6 | 2264 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（10272/11552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8119/8540）
- 错误排名中 score margin 为 0：**1144/1280**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**9000**
- 接受：**6417**；拒绝：**2583**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（6417/6417）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2232 | 1449 | 100.0% |
| 4 | 2772 | 2178 | 100.0% |
| 5 | 2160 | 1593 | 100.0% |
| 6 | 1836 | 1197 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [51515894367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894367) | success | 2026-12-24T05:14:43Z |
| ECC affine segment distortion audit | [51515894359](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894359) | success | 2026-12-24T05:14:53Z |
| ECC full-window boundary consensus audit | [51515894411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894411) | success | 2026-12-24T05:14:42Z |
| ECC full-window consensus independent holdout | [51515894397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894397) | success | 2026-12-24T05:14:52Z |
| ECC math validation and experiments | [51515894324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894324) | in_progress | 2026-12-24T05:14:59Z |
| ECC boundary discovery with spurious observations | [51515894337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894337) | success | 2026-12-24T05:14:56Z |
| ECC math validation and experiments | [51515336035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515336035) | in_progress | 2026-12-24T05:11:24Z |
| ECC missing boundary observations audit | [51515335894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515335894) | success | 2026-12-24T05:10:56Z |
| ECC full-window boundary consensus audit | [51515335952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515335952) | success | 2026-12-24T05:10:54Z |
| ECC full-window consensus independent holdout | [51515335986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515335986) | success | 2026-12-24T05:11:08Z |
| ECC affine segment distortion audit | [51515335984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515335984) | success | 2026-12-24T05:11:07Z |
| ECC boundary discovery with spurious observations | [51515336075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515336075) | success | 2026-12-24T05:11:04Z |
| ECC affine segment distortion audit | [51515092087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515092087) | success | 2026-12-24T05:09:35Z |
| ECC math validation and experiments | [51515091992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515091992) | in_progress | 2026-12-24T05:09:42Z |
| ECC boundary discovery with spurious observations | [51515092071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515092071) | success | 2026-12-24T05:09:36Z |
| ECC missing boundary observations audit | [51515091995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515091995) | success | 2026-12-24T05:09:18Z |
| ECC full-window consensus independent holdout | [51515091966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515091966) | success | 2026-12-24T05:09:44Z |
| ECC full-window boundary consensus audit | [51515092152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515092152) | success | 2026-12-24T05:10:08Z |
| ECC full-window boundary consensus audit | [51515086603](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086603) | success | 2026-12-24T05:09:16Z |
| ECC math validation and experiments | [51515086554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086554) | in_progress | 2026-12-24T05:09:19Z |
| ECC missing boundary observations audit | [51515086552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086552) | success | 2026-12-24T05:09:21Z |
| ECC full-window consensus independent holdout | [51515086541](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086541) | success | 2026-12-24T05:09:32Z |
| ECC boundary discovery with spurious observations | [51515086567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086567) | success | 2026-12-24T05:09:35Z |
| ECC affine segment distortion audit | [51515086531](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515086531) | success | 2026-12-24T05:09:16Z |
| ECC boundary discovery with spurious observations | [51514936875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514936875) | success | 2026-12-24T05:08:16Z |
| ECC affine segment distortion audit | [51514936928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514936928) | success | 2026-12-24T05:08:16Z |
| ECC full-window boundary consensus audit | [51514936962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514936962) | success | 2026-12-24T05:08:16Z |
| ECC full-window consensus independent holdout | [51514937045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514937045) | success | 2026-12-24T05:08:27Z |
| ECC math validation and experiments | [51514937039](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514937039) | in_progress | 2026-12-24T05:08:09Z |
| ECC missing boundary observations audit | [51514936855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514936855) | success | 2026-12-24T05:08:33Z |
| ECC full-window boundary consensus audit | [51514771180](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771180) | success | 2026-12-24T05:07:22Z |
| ECC missing boundary observations audit | [51514771150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771150) | success | 2026-12-24T05:07:20Z |
| ECC full-window consensus independent holdout | [51514771209](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771209) | success | 2026-12-24T05:07:20Z |
| ECC affine segment distortion audit | [51514771221](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771221) | success | 2026-12-24T05:07:17Z |
| ECC boundary discovery with spurious observations | [51514771263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771263) | success | 2026-12-24T05:07:30Z |
| ECC math validation and experiments | [51514771251](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514771251) | in_progress | 2026-12-24T05:16:52Z |
| ECC boundary discovery with spurious observations | [51514765990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514765990) | success | 2026-12-24T05:07:19Z |
| ECC math validation and experiments | [51514765975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514765975) | in_progress | 2026-12-24T05:06:54Z |
| ECC missing boundary observations audit | [51514765968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514765968) | success | 2026-12-24T05:07:04Z |
| ECC affine segment distortion audit | [51514765970](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514765970) | success | 2026-12-24T05:07:05Z |
| ECC full-window boundary consensus audit | [51514766001](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514766001) | success | 2026-12-24T05:07:07Z |
| ECC full-window consensus independent holdout | [51514766112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51514766112) | success | 2026-12-24T05:07:16Z |
| ECC boundary discovery with spurious observations | [51510915149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915149) | success | 2026-12-24T04:41:02Z |
| ECC missing boundary observations audit | [51510915089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915089) | success | 2026-12-24T04:41:48Z |
| ECC affine segment distortion audit | [51510915074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915074) | success | 2026-12-24T04:42:24Z |
| ECC full-window consensus independent holdout | [51510915174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915174) | success | 2026-12-24T04:42:35Z |
| ECC full-window boundary consensus audit | [51510915131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915131) | success | 2026-12-24T04:40:51Z |
| ECC math validation and experiments | [51510915151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915151) | success | 2026-12-24T04:58:30Z |
| ECC boundary discovery with spurious observations | [51510792172](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792172) | success | 2026-12-24T04:39:52Z |
| ECC full-window boundary consensus audit | [51510792156](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792156) | success | 2026-12-24T04:40:51Z |
| ECC affine segment distortion audit | [51510792150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792150) | success | 2026-12-24T04:40:55Z |
| ECC missing boundary observations audit | [51510792118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792118) | success | 2026-12-24T04:41:05Z |
| ECC full-window consensus independent holdout | [51510792132](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792132) | success | 2026-12-24T04:41:36Z |
| ECC math validation and experiments | [51510792124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792124) | success | 2026-12-24T04:58:03Z |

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

- JSON parse run=51515894324 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51515894324 name=ecc-source-seven-piece-visualization-51515894324
- JSON parse run=51515336035 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51515336035 name=ecc-source-seven-piece-visualization-51515336035
- JSON parse run=51515091992 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51515091992 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51515091992 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51515091992 name=ecc-trajectory-scale-audit-51515091992
- JSON parse run=51515091992 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51515091992 name=ecc-source-seven-piece-visualization-51515091992
- JSON parse run=51515086554 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51515086554 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51515086554 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51515086554 name=ecc-trajectory-scale-audit-51515086554
- JSON parse run=51515086554 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51515086554 name=ecc-source-seven-piece-visualization-51515086554
- JSON parse run=51514937039 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51514937039 name=ecc-source-seven-piece-visualization-51514937039
- JSON parse run=51514771251 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51514771251 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51514771251 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51514771251 name=ecc-seven-piece-quantization-robustness-51514771251
- JSON parse run=51514771251 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51514771251 name=ecc-source-seven-piece-visualization-51514771251
- JSON parse run=51514771251 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51514771251 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51514771251 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51514771251 name=ecc-trajectory-scale-audit-51514771251
- JSON parse run=51514765975 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51514765975 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
