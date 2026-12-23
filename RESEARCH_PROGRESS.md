# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 14:57 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**49**
- JSON 文件：**236**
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
| ECC full-window consensus independent holdout | [51359445594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445594) | success | 2026-12-23T14:45:07Z |
| ECC boundary discovery with spurious observations | [51359445601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445601) | success | 2026-12-23T14:44:44Z |
| ECC affine segment distortion audit | [51359445617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445617) | success | 2026-12-23T14:44:59Z |
| ECC missing boundary observations audit | [51359445551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445551) | success | 2026-12-23T14:44:59Z |
| ECC full-window boundary consensus audit | [51359445797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445797) | success | 2026-12-23T14:44:32Z |
| ECC math validation and experiments | [51359445688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445688) | in_progress | 2026-12-23T14:49:45Z |
| ECC full-window boundary consensus audit | [51359414477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414477) | success | 2026-12-23T14:44:39Z |
| ECC affine segment distortion audit | [51359414539](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414539) | success | 2026-12-23T14:44:52Z |
| ECC missing boundary observations audit | [51359414658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414658) | success | 2026-12-23T14:44:50Z |
| ECC full-window consensus independent holdout | [51359414525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414525) | success | 2026-12-23T14:45:03Z |
| ECC boundary discovery with spurious observations | [51359414482](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414482) | success | 2026-12-23T14:44:09Z |
| ECC math validation and experiments | [51359414505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414505) | in_progress | 2026-12-23T14:48:40Z |
| ECC affine segment distortion audit | [51359367015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367015) | success | 2026-12-23T14:44:40Z |
| ECC boundary discovery with spurious observations | [51359367106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367106) | success | 2026-12-23T14:44:08Z |
| ECC full-window boundary consensus audit | [51359367292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367292) | success | 2026-12-23T14:44:09Z |
| ECC full-window consensus independent holdout | [51359367120](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367120) | success | 2026-12-23T14:44:33Z |
| ECC missing boundary observations audit | [51359367022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367022) | success | 2026-12-23T14:44:19Z |
| ECC math validation and experiments | [51359367069](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359367069) | in_progress | 2026-12-23T14:48:12Z |
| ECC math validation and experiments | [51359359006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359006) | in_progress | 2026-12-23T14:47:38Z |
| ECC full-window boundary consensus audit | [51359359108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359108) | success | 2026-12-23T14:43:56Z |
| ECC missing boundary observations audit | [51359359365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359365) | success | 2026-12-23T14:43:57Z |
| ECC boundary discovery with spurious observations | [51359359052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359052) | success | 2026-12-23T14:44:03Z |
| ECC full-window consensus independent holdout | [51359359127](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359127) | success | 2026-12-23T14:44:26Z |
| ECC affine segment distortion audit | [51359359257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359359257) | success | 2026-12-23T14:44:32Z |
| ECC affine segment distortion audit | [51359051815](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051815) | success | 2026-12-23T14:43:16Z |
| ECC full-window boundary consensus audit | [51359051784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051784) | success | 2026-12-23T14:43:24Z |
| ECC full-window consensus independent holdout | [51359051803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051803) | success | 2026-12-23T14:43:45Z |
| ECC math validation and experiments | [51359051694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051694) | in_progress | 2026-12-23T14:46:52Z |
| ECC boundary discovery with spurious observations | [51359051670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051670) | success | 2026-12-23T14:43:41Z |
| ECC missing boundary observations audit | [51359051771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359051771) | success | 2026-12-23T14:43:35Z |
| ECC affine segment distortion audit | [51359040436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040436) | success | 2026-12-23T14:43:04Z |
| ECC missing boundary observations audit | [51359040466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040466) | success | 2026-12-23T14:42:58Z |
| ECC full-window boundary consensus audit | [51359040406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040406) | success | 2026-12-23T14:43:18Z |
| ECC boundary discovery with spurious observations | [51359040461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040461) | success | 2026-12-23T14:43:40Z |
| ECC full-window consensus independent holdout | [51359040567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040567) | success | 2026-12-23T14:43:33Z |
| ECC math validation and experiments | [51359040475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359040475) | failure | 2026-12-23T14:56:07Z |
| ECC affine segment distortion audit | [51359032286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359032286) | success | 2026-12-23T14:42:57Z |
| ECC boundary discovery with spurious observations | [51359032013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359032013) | success | 2026-12-23T14:43:14Z |
| ECC full-window boundary consensus audit | [51359032070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359032070) | success | 2026-12-23T14:43:20Z |
| ECC missing boundary observations audit | [51359032064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359032064) | success | 2026-12-23T14:42:46Z |
| ECC full-window consensus independent holdout | [51359031718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359031718) | success | 2026-12-23T14:43:34Z |
| ECC math validation and experiments | [51359031811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359031811) | in_progress | 2026-12-23T14:56:21Z |
| ECC full-window boundary consensus audit | [51359019916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019916) | success | 2026-12-23T14:43:14Z |
| ECC boundary discovery with spurious observations | [51359019858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019858) | success | 2026-12-23T14:43:11Z |
| ECC math validation and experiments | [51359019716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019716) | in_progress | 2026-12-23T14:45:47Z |
| ECC affine segment distortion audit | [51359019799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019799) | success | 2026-12-23T14:42:20Z |
| ECC missing boundary observations audit | [51359019777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019777) | success | 2026-12-23T14:42:15Z |
| ECC full-window consensus independent holdout | [51359019660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359019660) | success | 2026-12-23T14:43:39Z |
| ECC math validation and experiments | [51358880034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880034) | in_progress | 2026-12-23T14:45:26Z |
| ECC full-window boundary consensus audit | [51358880295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880295) | success | 2026-12-23T14:43:15Z |
| ECC full-window consensus independent holdout | [51358880140](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880140) | success | 2026-12-23T14:43:24Z |
| ECC affine segment distortion audit | [51358880149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880149) | success | 2026-12-23T14:41:56Z |
| ECC missing boundary observations audit | [51358880121](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880121) | success | 2026-12-23T14:41:57Z |
| ECC boundary discovery with spurious observations | [51358880197](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358880197) | success | 2026-12-23T14:42:43Z |
| ECC full-window boundary consensus audit | [51358854501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358854501) | success | 2026-12-23T14:42:08Z |
| ECC full-window consensus independent holdout | [51358850632](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358850632) | success | 2026-12-23T14:43:05Z |
| ECC affine segment distortion audit | [51358850561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358850561) | success | 2026-12-23T14:41:37Z |
| ECC missing boundary observations audit | [51358850455](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51358850455) | success | 2026-12-23T14:41:37Z |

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

- JSON parse run=51359445688 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51359445688 name=ecc-source-seven-piece-visualization-51359445688
- JSON parse run=51359414505 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51359414505 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51359414505 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51359414505 name=ecc-seven-piece-quantization-robustness-51359414505
- JSON parse run=51359414505 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51359414505 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51359414505 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51359414505 name=ecc-trajectory-scale-audit-51359414505
- JSON parse run=51359414505 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51359414505 name=ecc-source-seven-piece-visualization-51359414505
- JSON parse run=51359367069 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51359367069 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51359367069 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51359367069 name=ecc-trajectory-scale-audit-51359367069
- JSON parse run=51359367069 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51359367069 name=ecc-source-seven-piece-visualization-51359367069
- JSON parse run=51359359006 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51359359006 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51359359006 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51359359006 name=ecc-seven-piece-quantization-robustness-51359359006
- JSON parse run=51359359006 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51359359006 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51359359006 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51359359006 name=ecc-trajectory-scale-audit-51359359006
- JSON parse run=51359359006 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51359359006 name=ecc-source-seven-piece-visualization-51359359006
- JSON parse run=51359051694 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51359051694 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
