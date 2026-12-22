# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 14:32 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**52**
- JSON 文件：**263**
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
| ECC missing boundary observations audit | [51082414675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414675) | success | 2026-12-22T14:29:24Z |
| ECC math validation and experiments | [51082414562](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414562) | in_progress | 2026-12-22T14:29:27Z |
| ECC affine segment distortion audit | [51082414432](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414432) | success | 2026-12-22T14:28:45Z |
| ECC full-window boundary consensus audit | [51082414531](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414531) | success | 2026-12-22T14:29:06Z |
| ECC boundary discovery with spurious observations | [51082414464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414464) | success | 2026-12-22T14:28:55Z |
| ECC full-window consensus independent holdout | [51082414538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414538) | success | 2026-12-22T14:29:10Z |
| ECC boundary discovery with spurious observations | [51082403193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403193) | success | 2026-12-22T14:28:40Z |
| ECC affine segment distortion audit | [51082403115](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403115) | success | 2026-12-22T14:28:48Z |
| ECC full-window boundary consensus audit | [51082403073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403073) | success | 2026-12-22T14:29:04Z |
| ECC math validation and experiments | [51082403138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403138) | in_progress | 2026-12-22T14:29:07Z |
| ECC full-window consensus independent holdout | [51082403075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403075) | success | 2026-12-22T14:29:06Z |
| ECC missing boundary observations audit | [51082403224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403224) | success | 2026-12-22T14:29:05Z |
| ECC full-window boundary consensus audit | [51082355608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355608) | success | 2026-12-22T14:28:31Z |
| ECC boundary discovery with spurious observations | [51082355674](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355674) | success | 2026-12-22T14:28:32Z |
| ECC full-window consensus independent holdout | [51082355611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355611) | success | 2026-12-22T14:28:45Z |
| ECC missing boundary observations audit | [51082355670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355670) | success | 2026-12-22T14:28:30Z |
| ECC affine segment distortion audit | [51082355633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355633) | success | 2026-12-22T14:28:25Z |
| ECC math validation and experiments | [51082355609](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355609) | in_progress | 2026-12-22T14:28:19Z |
| ECC affine segment distortion audit | [51079575796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575796) | success | 2026-12-22T14:16:28Z |
| ECC missing boundary observations audit | [51079575822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575822) | success | 2026-12-22T14:16:26Z |
| ECC full-window boundary consensus audit | [51079575858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575858) | success | 2026-12-22T14:16:46Z |
| ECC full-window consensus independent holdout | [51079575937](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575937) | success | 2026-12-22T14:16:56Z |
| ECC boundary discovery with spurious observations | [51079575837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575837) | success | 2026-12-22T14:17:13Z |
| ECC math validation and experiments | [51079575906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575906) | in_progress | 2026-12-22T14:27:42Z |
| ECC full-window boundary consensus audit | [51079513710](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513710) | success | 2026-12-22T14:15:45Z |
| ECC affine segment distortion audit | [51079513709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513709) | success | 2026-12-22T14:16:10Z |
| ECC full-window consensus independent holdout | [51079513702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513702) | success | 2026-12-22T14:16:26Z |
| ECC missing boundary observations audit | [51079513780](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513780) | success | 2026-12-22T14:16:20Z |
| ECC boundary discovery with spurious observations | [51079513750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513750) | success | 2026-12-22T14:16:49Z |
| ECC math validation and experiments | [51079513926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079513926) | success | 2026-12-22T14:29:37Z |
| ECC missing boundary observations audit | [51079427700](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427700) | success | 2026-12-22T14:15:32Z |
| ECC full-window boundary consensus audit | [51079427489](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427489) | success | 2026-12-22T14:15:37Z |
| ECC affine segment distortion audit | [51079427414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427414) | success | 2026-12-22T14:15:59Z |
| ECC full-window consensus independent holdout | [51079427513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427513) | success | 2026-12-22T14:16:05Z |
| ECC boundary discovery with spurious observations | [51079427636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427636) | success | 2026-12-22T14:16:47Z |
| ECC math validation and experiments | [51079427504](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079427504) | in_progress | 2026-12-22T14:27:49Z |
| ECC missing boundary observations audit | [51079407530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407530) | success | 2026-12-22T14:15:28Z |
| ECC full-window boundary consensus audit | [51079407672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407672) | success | 2026-12-22T14:15:31Z |
| ECC affine segment distortion audit | [51079407534](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407534) | success | 2026-12-22T14:15:46Z |
| ECC full-window consensus independent holdout | [51079407610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407610) | success | 2026-12-22T14:15:49Z |
| ECC boundary discovery with spurious observations | [51079407580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407580) | success | 2026-12-22T14:15:57Z |
| ECC math validation and experiments | [51079407646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079407646) | success | 2026-12-22T14:26:25Z |
| ECC full-window boundary consensus audit | [51079396984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079396984) | success | 2026-12-22T14:15:16Z |
| ECC affine segment distortion audit | [51079397111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079397111) | success | 2026-12-22T14:15:25Z |
| ECC missing boundary observations audit | [51079397117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079397117) | success | 2026-12-22T14:15:17Z |
| ECC full-window consensus independent holdout | [51079397152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079397152) | success | 2026-12-22T14:15:28Z |
| ECC boundary discovery with spurious observations | [51079397104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079397104) | success | 2026-12-22T14:15:13Z |
| ECC math validation and experiments | [51079397049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079397049) | in_progress | 2026-12-22T14:29:48Z |
| ECC full-window boundary consensus audit | [51079282750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079282750) | success | 2026-12-22T14:14:42Z |
| ECC boundary discovery with spurious observations | [51079283001](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079283001) | success | 2026-12-22T14:14:53Z |
| ECC full-window consensus independent holdout | [51079282655](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079282655) | success | 2026-12-22T14:14:55Z |
| ECC missing boundary observations audit | [51079282825](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079282825) | success | 2026-12-22T14:14:46Z |
| ECC affine segment distortion audit | [51079282743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079282743) | success | 2026-12-22T14:14:44Z |
| ECC math validation and experiments | [51079282738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079282738) | failure | 2026-12-22T14:26:25Z |
| ECC boundary discovery with spurious observations | [51079220478](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220478) | success | 2026-12-22T14:14:26Z |
| ECC missing boundary observations audit | [51079220113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220113) | success | 2026-12-22T14:14:24Z |
| ECC affine segment distortion audit | [51079220154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220154) | success | 2026-12-22T14:14:24Z |
| ECC full-window boundary consensus audit | [51079220342](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220342) | success | 2026-12-22T14:14:29Z |
| ECC full-window consensus independent holdout | [51079220241](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220241) | success | 2026-12-22T14:14:37Z |
| ECC math validation and experiments | [51079220438](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079220438) | in_progress | 2026-12-22T14:29:16Z |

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

- JSON parse run=51082414562 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51082414562 name=ecc-source-seven-piece-visualization-51082414562
- JSON parse run=51082403138 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51082403138 name=ecc-source-seven-piece-visualization-51082403138
- JSON parse run=51082355609 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51082355609 name=ecc-source-seven-piece-visualization-51082355609
- JSON parse run=51079575906 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51079575906 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51079575906 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51079575906 name=ecc-trajectory-scale-audit-51079575906
- JSON parse run=51079575906 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51079575906 name=ecc-source-seven-piece-visualization-51079575906
- JSON parse run=51079575906 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51079575906 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51079575906 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51079575906 name=ecc-seven-piece-quantization-robustness-51079575906
- JSON parse run=51079513926 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51079513926 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51079513926 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51079513926 name=ecc-trajectory-scale-audit-51079513926
- JSON parse run=51079513926 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51079513926 name=ecc-source-seven-piece-visualization-51079513926
- JSON parse run=51079513926 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51079513926 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51079513926 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51079513926 name=ecc-seven-piece-quantization-robustness-51079513926
- JSON parse run=51079427504 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51079427504 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51079427504 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51079427504 name=ecc-seven-piece-quantization-robustness-51079427504
