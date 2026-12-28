# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 04:20 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**41**
- 成功运行：**35**
- JSON 文件：**190**
- 原始记录：**35769**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [52221348213](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348213) | in_progress | 2026-12-28T04:05:42Z |
| ECC missing boundary observations audit | [52221348358](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348358) | success | 2026-12-28T04:04:23Z |
| ECC full-window consensus independent holdout | [52221348209](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348209) | success | 2026-12-28T04:04:44Z |
| ECC full-window boundary consensus audit | [52221348247](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348247) | success | 2026-12-28T04:04:31Z |
| ECC affine segment distortion audit | [52221348215](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348215) | success | 2026-12-28T04:04:24Z |
| ECC boundary discovery with spurious observations | [52221348383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221348383) | success | 2026-12-28T04:04:28Z |
| ECC full-window consensus independent holdout | [52221333384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333384) | success | 2026-12-28T04:04:09Z |
| ECC missing boundary observations audit | [52221333385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333385) | success | 2026-12-28T04:04:09Z |
| ECC affine segment distortion audit | [52221333420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333420) | success | 2026-12-28T04:04:09Z |
| ECC boundary discovery with spurious observations | [52221333417](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333417) | success | 2026-12-28T04:04:08Z |
| ECC full-window boundary consensus audit | [52221333481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333481) | success | 2026-12-28T04:04:15Z |
| ECC math validation and experiments | [52221333387](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52221333387) | in_progress | 2026-12-28T04:19:28Z |
| ECC full-window boundary consensus audit | [52219834740](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834740) | success | 2026-12-28T03:52:00Z |
| ECC affine segment distortion audit | [52219834664](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834664) | success | 2026-12-28T03:51:51Z |
| ECC missing boundary observations audit | [52219834729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834729) | success | 2026-12-28T03:51:50Z |
| ECC full-window consensus independent holdout | [52219834694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834694) | success | 2026-12-28T03:52:06Z |
| ECC boundary discovery with spurious observations | [52219834685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834685) | success | 2026-12-28T03:52:11Z |
| ECC math validation and experiments | [52219834768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219834768) | failure | 2026-12-28T04:06:50Z |
| ECC affine segment distortion audit | [52219817067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219817067) | success | 2026-12-28T03:51:25Z |
| ECC boundary discovery with spurious observations | [52219816985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219816985) | success | 2026-12-28T03:51:57Z |
| ECC missing boundary observations audit | [52219817049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219817049) | success | 2026-12-28T03:51:36Z |
| ECC full-window boundary consensus audit | [52219817034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219817034) | success | 2026-12-28T03:51:25Z |
| ECC full-window consensus independent holdout | [52219817043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219817043) | success | 2026-12-28T03:51:39Z |
| ECC math validation and experiments | [52219817068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219817068) | failure | 2026-12-28T04:09:57Z |
| ECC boundary discovery with spurious observations | [52219812220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812220) | success | 2026-12-28T03:51:24Z |
| ECC full-window boundary consensus audit | [52219812203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812203) | success | 2026-12-28T03:51:23Z |
| ECC full-window consensus independent holdout | [52219812206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812206) | success | 2026-12-28T03:51:29Z |
| ECC missing boundary observations audit | [52219812194](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812194) | success | 2026-12-28T03:51:43Z |
| ECC affine segment distortion audit | [52219812216](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812216) | success | 2026-12-28T03:51:40Z |
| ECC math validation and experiments | [52219812214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219812214) | failure | 2026-12-28T04:04:04Z |
| ECC full-window boundary consensus audit | [52219808112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808112) | success | 2026-12-28T03:51:02Z |
| ECC missing boundary observations audit | [52219808135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808135) | success | 2026-12-28T03:51:06Z |
| ECC affine segment distortion audit | [52219808139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808139) | success | 2026-12-28T03:51:08Z |
| ECC boundary discovery with spurious observations | [52219808168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808168) | success | 2026-12-28T03:51:10Z |
| ECC full-window consensus independent holdout | [52219808146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808146) | success | 2026-12-28T03:51:18Z |
| ECC math validation and experiments | [52219808225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52219808225) | failure | 2026-12-28T04:07:09Z |
| ECC boundary discovery with spurious observations | [52216955128](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216955128) | success | 2026-12-28T03:27:48Z |
| ECC missing boundary observations audit | [52216955065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216955065) | success | 2026-12-28T03:27:35Z |
| ECC full-window boundary consensus audit | [52216954984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216954984) | success | 2026-12-28T03:28:00Z |
| ECC full-window consensus independent holdout | [52216954978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216954978) | success | 2026-12-28T03:28:03Z |
| ECC affine segment distortion audit | [52216955046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216955046) | success | 2026-12-28T03:28:07Z |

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

- JSON parse run=52221348213 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52221348213 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52221348213 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52221348213 name=ecc-trajectory-scale-audit-52221348213
- JSON parse run=52221348213 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52221348213 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52221348213 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52221348213 name=ecc-seven-piece-quantization-robustness-52221348213
- JSON parse run=52221333387 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52221333387 name=ecc-source-seven-piece-visualization-52221333387
- JSON parse run=52221333387 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52221333387 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52221333387 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52221333387 name=ecc-seven-piece-quantization-robustness-52221333387
- JSON parse run=52221333387 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52221333387 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52221333387 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52221333387 name=ecc-trajectory-scale-audit-52221333387
- JSON parse run=52219834768 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52219834768 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52219834768 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52219834768 name=ecc-trajectory-scale-audit-52219834768
- JSON parse run=52219834768 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52219834768 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52219834768 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52219834768 name=ecc-seven-piece-quantization-robustness-52219834768
- JSON parse run=52219817068 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52219817068 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52219817068 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52219817068 name=ecc-seven-piece-quantization-robustness-52219817068
