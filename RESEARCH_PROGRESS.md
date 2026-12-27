# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 15:41 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**245**
- 原始记录：**37769**
- 有效记录：**7552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2020 | 70.9% | 1.00 |
| 4 | 2232 | 91.6% | 1.00 |
| 5 | 1852 | 97.1% | 1.00 |
| 6 | 1448 | 98.1% | 1.00 |

- 总体 Top-1：**88.7%**（6696/7552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（5263/5532）
- 错误排名中 score margin 为 0：**764/856**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**5000**
- 接受：**3565**；拒绝：**1435**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（3565/3565）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1240 | 805 | 100.0% |
| 4 | 1540 | 1210 | 100.0% |
| 5 | 1200 | 885 | 100.0% |
| 6 | 1020 | 665 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC boundary discovery with spurious observations | [52129393059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393059) | success | 2026-12-27T15:23:31Z |
| ECC affine segment distortion audit | [52129393087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393087) | success | 2026-12-27T15:23:29Z |
| ECC full-window consensus independent holdout | [52129393060](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393060) | success | 2026-12-27T15:23:54Z |
| ECC missing boundary observations audit | [52129393090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393090) | success | 2026-12-27T15:23:50Z |
| ECC full-window boundary consensus audit | [52129393190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393190) | success | 2026-12-27T15:24:26Z |
| ECC math validation and experiments | [52129393027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393027) | failure | 2026-12-27T15:36:32Z |
| ECC missing boundary observations audit | [52129383792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383792) | success | 2026-12-27T15:23:06Z |
| ECC affine segment distortion audit | [52129383824](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383824) | success | 2026-12-27T15:23:24Z |
| ECC full-window boundary consensus audit | [52129383749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383749) | success | 2026-12-27T15:23:46Z |
| ECC boundary discovery with spurious observations | [52129383763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383763) | success | 2026-12-27T15:23:45Z |
| ECC full-window consensus independent holdout | [52129383826](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383826) | success | 2026-12-27T15:23:42Z |
| ECC math validation and experiments | [52129383783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383783) | in_progress | 2026-12-27T15:39:39Z |
| ECC full-window boundary consensus audit | [52129374100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374100) | success | 2026-12-27T15:23:36Z |
| ECC boundary discovery with spurious observations | [52129374118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374118) | success | 2026-12-27T15:23:04Z |
| ECC full-window consensus independent holdout | [52129374163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374163) | success | 2026-12-27T15:23:33Z |
| ECC math validation and experiments | [52129374089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374089) | in_progress | 2026-12-27T15:25:52Z |
| ECC affine segment distortion audit | [52129374071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374071) | success | 2026-12-27T15:23:05Z |
| ECC missing boundary observations audit | [52129374081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374081) | success | 2026-12-27T15:23:08Z |
| ECC missing boundary observations audit | [52129368913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368913) | success | 2026-12-27T15:22:43Z |
| ECC boundary discovery with spurious observations | [52129368897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368897) | success | 2026-12-27T15:22:50Z |
| ECC affine segment distortion audit | [52129368895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368895) | success | 2026-12-27T15:22:50Z |
| ECC full-window boundary consensus audit | [52129368949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368949) | success | 2026-12-27T15:23:19Z |
| ECC full-window consensus independent holdout | [52129368958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368958) | success | 2026-12-27T15:23:33Z |
| ECC math validation and experiments | [52129369042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129369042) | failure | 2026-12-27T15:35:59Z |
| ECC affine segment distortion audit | [52129363519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363519) | success | 2026-12-27T15:22:00Z |
| ECC missing boundary observations audit | [52129363486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363486) | success | 2026-12-27T15:22:40Z |
| ECC full-window boundary consensus audit | [52129363555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363555) | success | 2026-12-27T15:22:31Z |
| ECC full-window consensus independent holdout | [52129363601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363601) | success | 2026-12-27T15:22:38Z |
| ECC boundary discovery with spurious observations | [52129363574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363574) | success | 2026-12-27T15:22:20Z |
| ECC math validation and experiments | [52129363421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363421) | failure | 2026-12-27T15:32:56Z |
| ECC boundary discovery with spurious observations | [52128467988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467988) | success | 2026-12-27T15:16:40Z |
| ECC affine segment distortion audit | [52128467990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467990) | success | 2026-12-27T15:16:41Z |
| ECC full-window boundary consensus audit | [52128467991](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467991) | success | 2026-12-27T15:16:59Z |
| ECC full-window consensus independent holdout | [52128467984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467984) | success | 2026-12-27T15:16:56Z |
| ECC missing boundary observations audit | [52128468019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468019) | success | 2026-12-27T15:16:51Z |
| ECC math validation and experiments | [52128468015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468015) | failure | 2026-12-27T15:36:25Z |
| ECC full-window boundary consensus audit | [52128462809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462809) | success | 2026-12-27T15:15:18Z |
| ECC affine segment distortion audit | [52128462768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462768) | success | 2026-12-27T15:15:53Z |
| ECC boundary discovery with spurious observations | [52128462718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462718) | success | 2026-12-27T15:15:29Z |
| ECC missing boundary observations audit | [52128462725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462725) | success | 2026-12-27T15:15:29Z |
| ECC full-window consensus independent holdout | [52128462740](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462740) | success | 2026-12-27T15:16:22Z |
| ECC math validation and experiments | [52128462654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462654) | failure | 2026-12-27T15:30:38Z |
| ECC missing boundary observations audit | [52128435151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435151) | success | 2026-12-27T15:14:25Z |
| ECC affine segment distortion audit | [52128435133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435133) | success | 2026-12-27T15:14:40Z |
| ECC full-window boundary consensus audit | [52128435206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435206) | success | 2026-12-27T15:14:41Z |
| ECC full-window consensus independent holdout | [52128435088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435088) | success | 2026-12-27T15:15:10Z |
| ECC boundary discovery with spurious observations | [52128435104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435104) | success | 2026-12-27T15:15:17Z |
| ECC math validation and experiments | [52128435090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435090) | failure | 2026-12-27T15:28:50Z |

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

- JSON parse run=52129393027 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52129393027 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52129393027 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52129393027 name=ecc-seven-piece-quantization-robustness-52129393027
- JSON parse run=52129393027 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52129393027 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52129393027 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52129393027 name=ecc-trajectory-scale-audit-52129393027
- JSON parse run=52129383783 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52129383783 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52129383783 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52129383783 name=ecc-trajectory-scale-audit-52129383783
- JSON parse run=52129383783 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52129383783 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52129383783 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52129383783 name=ecc-seven-piece-quantization-robustness-52129383783
- JSON parse run=52129383783 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129383783 name=ecc-source-seven-piece-visualization-52129383783
- JSON parse run=52129374089 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52129374089 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52129374089 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52129374089 name=ecc-seven-piece-quantization-robustness-52129374089
- JSON parse run=52129374089 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129374089 name=ecc-source-seven-piece-visualization-52129374089
- JSON parse run=52129369042 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52129369042 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52129369042 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52129369042 name=ecc-trajectory-scale-audit-52129369042
- JSON parse run=52129369042 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129369042 name=ecc-source-seven-piece-visualization-52129369042
