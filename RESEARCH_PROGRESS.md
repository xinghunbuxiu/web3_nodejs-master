# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 05:31 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**46**
- JSON 文件：**178**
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
| ECC full-window boundary consensus audit | [51517097977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097977) | success | 2026-12-24T05:22:56Z |
| ECC boundary discovery with spurious observations | [51517097989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097989) | success | 2026-12-24T05:23:37Z |
| ECC full-window consensus independent holdout | [51517097957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097957) | success | 2026-12-24T05:24:09Z |
| ECC affine segment distortion audit | [51517097953](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097953) | success | 2026-12-24T05:23:22Z |
| ECC missing boundary observations audit | [51517097884](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097884) | success | 2026-12-24T05:24:14Z |
| ECC math validation and experiments | [51517097932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097932) | in_progress | 2026-12-24T05:26:41Z |
| ECC full-window boundary consensus audit | [51517092481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092481) | success | 2026-12-24T05:22:57Z |
| ECC missing boundary observations audit | [51517092490](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092490) | success | 2026-12-24T05:23:07Z |
| ECC affine segment distortion audit | [51517092484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092484) | success | 2026-12-24T05:23:11Z |
| ECC boundary discovery with spurious observations | [51517092607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092607) | success | 2026-12-24T05:23:03Z |
| ECC full-window consensus independent holdout | [51517092479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092479) | success | 2026-12-24T05:24:13Z |
| ECC math validation and experiments | [51517092468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092468) | in_progress | 2026-12-24T05:26:14Z |
| ECC full-window consensus independent holdout | [51516618926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618926) | success | 2026-12-24T05:22:20Z |
| ECC math validation and experiments | [51516618967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618967) | in_progress | 2026-12-24T05:25:33Z |
| ECC boundary discovery with spurious observations | [51516618952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618952) | success | 2026-12-24T05:20:36Z |
| ECC full-window boundary consensus audit | [51516618914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618914) | success | 2026-12-24T05:21:41Z |
| ECC missing boundary observations audit | [51516618936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618936) | success | 2026-12-24T05:21:28Z |
| ECC affine segment distortion audit | [51516619057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516619057) | success | 2026-12-24T05:22:14Z |
| ECC boundary discovery with spurious observations | [51516614327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614327) | success | 2026-12-24T05:20:32Z |
| ECC full-window boundary consensus audit | [51516614301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614301) | success | 2026-12-24T05:21:05Z |
| ECC affine segment distortion audit | [51516614345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614345) | success | 2026-12-24T05:22:03Z |
| ECC missing boundary observations audit | [51516614316](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614316) | success | 2026-12-24T05:21:40Z |
| ECC full-window consensus independent holdout | [51516614273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614273) | success | 2026-12-24T05:21:39Z |
| ECC math validation and experiments | [51516614333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614333) | in_progress | 2026-12-24T05:24:48Z |
| ECC full-window boundary consensus audit | [51516586862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586862) | success | 2026-12-24T05:20:04Z |
| ECC boundary discovery with spurious observations | [51516587190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516587190) | success | 2026-12-24T05:20:25Z |
| ECC missing boundary observations audit | [51516586954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586954) | success | 2026-12-24T05:20:44Z |
| ECC full-window consensus independent holdout | [51516586829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586829) | success | 2026-12-24T05:21:09Z |
| ECC math validation and experiments | [51516586906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586906) | in_progress | 2026-12-24T05:22:47Z |
| ECC affine segment distortion audit | [51516586911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586911) | success | 2026-12-24T05:21:48Z |
| ECC full-window boundary consensus audit | [51516582188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582188) | success | 2026-12-24T05:19:36Z |
| ECC full-window consensus independent holdout | [51516582164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582164) | success | 2026-12-24T05:20:12Z |
| ECC missing boundary observations audit | [51516582190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582190) | success | 2026-12-24T05:20:30Z |
| ECC boundary discovery with spurious observations | [51516582174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582174) | success | 2026-12-24T05:20:17Z |
| ECC affine segment distortion audit | [51516582253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582253) | success | 2026-12-24T05:21:34Z |
| ECC math validation and experiments | [51516582191](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582191) | in_progress | 2026-12-24T05:30:03Z |
| ECC missing boundary observations audit | [51516277628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277628) | success | 2026-12-24T05:17:31Z |
| ECC full-window consensus independent holdout | [51516277675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277675) | success | 2026-12-24T05:17:42Z |
| ECC full-window boundary consensus audit | [51516277601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277601) | success | 2026-12-24T05:18:34Z |
| ECC boundary discovery with spurious observations | [51516277602](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277602) | success | 2026-12-24T05:17:46Z |
| ECC affine segment distortion audit | [51516277598](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277598) | success | 2026-12-24T05:17:55Z |
| ECC math validation and experiments | [51516277777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516277777) | in_progress | 2026-12-24T05:19:54Z |
| ECC full-window consensus independent holdout | [51516273278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273278) | success | 2026-12-24T05:17:24Z |
| ECC boundary discovery with spurious observations | [51516273319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273319) | success | 2026-12-24T05:17:30Z |
| ECC missing boundary observations audit | [51516273222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273222) | success | 2026-12-24T05:17:22Z |
| ECC affine segment distortion audit | [51516273351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273351) | success | 2026-12-24T05:17:18Z |
| ECC math validation and experiments | [51516273236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273236) | in_progress | 2026-12-24T05:17:52Z |
| ECC full-window boundary consensus audit | [51516273223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516273223) | success | 2026-12-24T05:17:26Z |
| ECC missing boundary observations audit | [51515894367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894367) | success | 2026-12-24T05:14:43Z |
| ECC affine segment distortion audit | [51515894359](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894359) | success | 2026-12-24T05:14:53Z |
| ECC full-window boundary consensus audit | [51515894411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894411) | success | 2026-12-24T05:14:42Z |
| ECC full-window consensus independent holdout | [51515894397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894397) | success | 2026-12-24T05:14:52Z |
| ECC boundary discovery with spurious observations | [51515894337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894337) | success | 2026-12-24T05:14:56Z |
| ECC math validation and experiments | [51515894324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515894324) | failure | 2026-12-24T05:28:28Z |
| ECC missing boundary observations audit | [51515335894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51515335894) | success | 2026-12-24T05:10:56Z |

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

- JSON parse run=51517097932 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51517097932 name=ecc-source-seven-piece-visualization-51517097932
- JSON parse run=51517092468 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51517092468 name=ecc-source-seven-piece-visualization-51517092468
- JSON parse run=51516618967 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51516618967 name=ecc-source-seven-piece-visualization-51516618967
- JSON parse run=51516614333 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51516614333 name=ecc-source-seven-piece-visualization-51516614333
- JSON parse run=51516586906 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51516586906 name=ecc-source-seven-piece-visualization-51516586906
- JSON parse run=51516582191 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51516582191 name=ecc-source-seven-piece-visualization-51516582191
- JSON parse run=51516582191 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51516582191 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51516582191 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51516582191 name=ecc-trajectory-scale-audit-51516582191
- JSON parse run=51516582191 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51516582191 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51516582191 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51516582191 name=ecc-seven-piece-quantization-robustness-51516582191
- JSON parse run=51516277777 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51516277777 name=ecc-source-seven-piece-visualization-51516277777
- JSON parse run=51516277777 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51516277777 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51516277777 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51516277777 name=ecc-trajectory-scale-audit-51516277777
- JSON parse run=51516273236 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51516273236 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51516273236 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51516273236 name=ecc-seven-piece-quantization-robustness-51516273236
