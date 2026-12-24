# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 06:51 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**42**
- JSON 文件：**129**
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
| ECC missing boundary observations audit | [51529998864](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998864) | queued | 2026-12-24T06:49:03Z |
| ECC math validation and experiments | [51529998961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998961) | queued | 2026-12-24T06:49:03Z |
| ECC affine segment distortion audit | [51529998875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998875) | queued | 2026-12-24T06:49:03Z |
| ECC full-window boundary consensus audit | [51529998876](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998876) | success | 2026-12-24T06:50:05Z |
| ECC full-window consensus independent holdout | [51529998813](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998813) | in_progress | 2026-12-24T06:50:11Z |
| ECC boundary discovery with spurious observations | [51529998891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998891) | in_progress | 2026-12-24T06:50:14Z |
| ECC affine segment distortion audit | [51529985676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985676) | success | 2026-12-24T06:49:22Z |
| ECC math validation and experiments | [51529985680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985680) | queued | 2026-12-24T06:48:57Z |
| ECC boundary discovery with spurious observations | [51529985620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985620) | queued | 2026-12-24T06:48:57Z |
| ECC full-window boundary consensus audit | [51529985619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985619) | success | 2026-12-24T06:50:05Z |
| ECC missing boundary observations audit | [51529985657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985657) | success | 2026-12-24T06:50:05Z |
| ECC full-window consensus independent holdout | [51529985904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985904) | success | 2026-12-24T06:50:14Z |
| ECC missing boundary observations audit | [51529765527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765527) | success | 2026-12-24T06:48:19Z |
| ECC full-window boundary consensus audit | [51529765448](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765448) | success | 2026-12-24T06:48:10Z |
| ECC affine segment distortion audit | [51529765421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765421) | success | 2026-12-24T06:47:48Z |
| ECC full-window consensus independent holdout | [51529765576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765576) | success | 2026-12-24T06:48:01Z |
| ECC boundary discovery with spurious observations | [51529765540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765540) | success | 2026-12-24T06:47:58Z |
| ECC math validation and experiments | [51529765504](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765504) | in_progress | 2026-12-24T06:49:57Z |
| ECC missing boundary observations audit | [51529548195](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548195) | success | 2026-12-24T06:46:40Z |
| ECC affine segment distortion audit | [51529548296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548296) | success | 2026-12-24T06:46:40Z |
| ECC full-window consensus independent holdout | [51529548098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548098) | success | 2026-12-24T06:46:34Z |
| ECC boundary discovery with spurious observations | [51529548028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548028) | success | 2026-12-24T06:46:29Z |
| ECC full-window boundary consensus audit | [51529548130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548130) | success | 2026-12-24T06:46:52Z |
| ECC math validation and experiments | [51529548175](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548175) | in_progress | 2026-12-24T06:47:04Z |
| ECC full-window boundary consensus audit | [51529349754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349754) | success | 2026-12-24T06:45:08Z |
| ECC full-window consensus independent holdout | [51529349779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349779) | success | 2026-12-24T06:45:55Z |
| ECC boundary discovery with spurious observations | [51529349807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349807) | success | 2026-12-24T06:45:19Z |
| ECC missing boundary observations audit | [51529349723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349723) | success | 2026-12-24T06:45:33Z |
| ECC affine segment distortion audit | [51529349717](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349717) | success | 2026-12-24T06:46:01Z |
| ECC math validation and experiments | [51529349744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349744) | in_progress | 2026-12-24T06:46:40Z |
| ECC full-window consensus independent holdout | [51529343533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343533) | success | 2026-12-24T06:45:07Z |
| ECC affine segment distortion audit | [51529343537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343537) | success | 2026-12-24T06:45:07Z |
| ECC missing boundary observations audit | [51529343524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343524) | success | 2026-12-24T06:45:08Z |
| ECC boundary discovery with spurious observations | [51529343547](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343547) | success | 2026-12-24T06:45:06Z |
| ECC full-window boundary consensus audit | [51529343543](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343543) | success | 2026-12-24T06:45:04Z |
| ECC math validation and experiments | [51529343628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343628) | in_progress | 2026-12-24T06:45:42Z |
| ECC math validation and experiments | [51529000312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000312) | in_progress | 2026-12-24T06:43:35Z |
| ECC missing boundary observations audit | [51529000330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000330) | success | 2026-12-24T06:43:17Z |
| ECC affine segment distortion audit | [51529000383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000383) | success | 2026-12-24T06:43:24Z |
| ECC boundary discovery with spurious observations | [51529000315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000315) | success | 2026-12-24T06:43:15Z |
| ECC full-window consensus independent holdout | [51529000308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000308) | success | 2026-12-24T06:43:43Z |
| ECC full-window boundary consensus audit | [51529000371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000371) | success | 2026-12-24T06:43:39Z |
| ECC affine segment distortion audit | [51528996260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996260) | success | 2026-12-24T06:43:00Z |
| ECC full-window consensus independent holdout | [51528996088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996088) | success | 2026-12-24T06:42:57Z |
| ECC full-window boundary consensus audit | [51528996189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996189) | success | 2026-12-24T06:43:19Z |
| ECC math validation and experiments | [51528996102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996102) | in_progress | 2026-12-24T06:43:21Z |
| ECC boundary discovery with spurious observations | [51528996141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996141) | success | 2026-12-24T06:43:24Z |
| ECC missing boundary observations audit | [51528996211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996211) | success | 2026-12-24T06:43:17Z |
| ECC full-window consensus independent holdout | [51527694233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694233) | success | 2026-12-24T06:34:48Z |
| ECC full-window boundary consensus audit | [51527694301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694301) | success | 2026-12-24T06:34:39Z |
| ECC boundary discovery with spurious observations | [51527694275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694275) | success | 2026-12-24T06:35:01Z |
| ECC missing boundary observations audit | [51527694283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694283) | success | 2026-12-24T06:34:52Z |
| ECC affine segment distortion audit | [51527694234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694234) | success | 2026-12-24T06:34:43Z |
| ECC math validation and experiments | [51527694260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694260) | success | 2026-12-24T06:45:29Z |
| ECC full-window boundary consensus audit | [51527688660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688660) | success | 2026-12-24T06:34:19Z |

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

- JSON parse run=51529765504 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529765504 name=ecc-source-seven-piece-visualization-51529765504
- JSON parse run=51529548175 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529548175 name=ecc-source-seven-piece-visualization-51529548175
- JSON parse run=51529349744 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529349744 name=ecc-source-seven-piece-visualization-51529349744
- JSON parse run=51529343628 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529343628 name=ecc-source-seven-piece-visualization-51529343628
- JSON parse run=51529000312 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51529000312 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51529000312 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51529000312 name=ecc-trajectory-scale-audit-51529000312
- JSON parse run=51529000312 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529000312 name=ecc-source-seven-piece-visualization-51529000312
- JSON parse run=51528996102 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51528996102 name=ecc-source-seven-piece-visualization-51528996102
- JSON parse run=51527694260 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51527694260 name=ecc-source-seven-piece-visualization-51527694260
- JSON parse run=51527694260 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51527694260 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51527694260 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51527694260 name=ecc-seven-piece-quantization-robustness-51527694260
- JSON parse run=51527694260 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51527694260 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51527694260 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51527694260 name=ecc-trajectory-scale-audit-51527694260
