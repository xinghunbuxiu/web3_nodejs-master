# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 09:17 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**282**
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
| ECC full-window boundary consensus audit | [52085239510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239510) | success | 2026-12-27T09:03:26Z |
| ECC full-window consensus independent holdout | [52085239503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239503) | success | 2026-12-27T09:04:18Z |
| ECC affine segment distortion audit | [52085239600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239600) | success | 2026-12-27T09:04:20Z |
| ECC missing boundary observations audit | [52085239464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239464) | success | 2026-12-27T09:04:39Z |
| ECC boundary discovery with spurious observations | [52085239495](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239495) | success | 2026-12-27T09:05:11Z |
| ECC math validation and experiments | [52085239675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239675) | in_progress | 2026-12-27T09:15:41Z |
| ECC full-window boundary consensus audit | [52085227399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227399) | success | 2026-12-27T09:03:23Z |
| ECC missing boundary observations audit | [52085227420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227420) | success | 2026-12-27T09:04:21Z |
| ECC full-window consensus independent holdout | [52085227484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227484) | success | 2026-12-27T09:04:17Z |
| ECC affine segment distortion audit | [52085227468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227468) | success | 2026-12-27T09:03:47Z |
| ECC boundary discovery with spurious observations | [52085227524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227524) | success | 2026-12-27T09:05:01Z |
| ECC math validation and experiments | [52085227494](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227494) | in_progress | 2026-12-27T09:07:14Z |
| ECC full-window boundary consensus audit | [52085216406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216406) | success | 2026-12-27T09:03:24Z |
| ECC missing boundary observations audit | [52085216451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216451) | success | 2026-12-27T09:04:06Z |
| ECC boundary discovery with spurious observations | [52085216439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216439) | success | 2026-12-27T09:04:25Z |
| ECC full-window consensus independent holdout | [52085216389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216389) | success | 2026-12-27T09:04:22Z |
| ECC affine segment distortion audit | [52085216458](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216458) | success | 2026-12-27T09:03:15Z |
| ECC math validation and experiments | [52085216517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216517) | in_progress | 2026-12-27T09:06:26Z |
| ECC affine segment distortion audit | [52085197186](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197186) | success | 2026-12-27T09:03:09Z |
| ECC full-window consensus independent holdout | [52085197041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197041) | success | 2026-12-27T09:03:25Z |
| ECC boundary discovery with spurious observations | [52085197072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197072) | success | 2026-12-27T09:04:05Z |
| ECC full-window boundary consensus audit | [52085197065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197065) | success | 2026-12-27T09:03:06Z |
| ECC missing boundary observations audit | [52085197142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197142) | success | 2026-12-27T09:03:47Z |
| ECC math validation and experiments | [52085197124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197124) | in_progress | 2026-12-27T09:15:37Z |
| ECC boundary discovery with spurious observations | [52085194048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194048) | success | 2026-12-27T09:03:28Z |
| ECC full-window consensus independent holdout | [52085194009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194009) | success | 2026-12-27T09:03:20Z |
| ECC full-window boundary consensus audit | [52085194044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194044) | success | 2026-12-27T09:02:54Z |
| ECC affine segment distortion audit | [52085194040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194040) | success | 2026-12-27T09:02:49Z |
| ECC missing boundary observations audit | [52085194070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194070) | success | 2026-12-27T09:03:45Z |
| ECC math validation and experiments | [52085194062](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194062) | failure | 2026-12-27T09:15:04Z |
| ECC affine segment distortion audit | [52085110558](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110558) | success | 2026-12-27T09:02:18Z |
| ECC missing boundary observations audit | [52085110521](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110521) | success | 2026-12-27T09:03:08Z |
| ECC full-window boundary consensus audit | [52085110537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110537) | success | 2026-12-27T09:02:18Z |
| ECC full-window consensus independent holdout | [52085110488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110488) | success | 2026-12-27T09:02:41Z |
| ECC boundary discovery with spurious observations | [52085110606](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110606) | success | 2026-12-27T09:02:35Z |
| ECC math validation and experiments | [52085110538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110538) | in_progress | 2026-12-27T09:15:46Z |
| ECC missing boundary observations audit | [52085099329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099329) | success | 2026-12-27T09:01:59Z |
| ECC affine segment distortion audit | [52085099300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099300) | success | 2026-12-27T09:02:10Z |
| ECC full-window consensus independent holdout | [52085099323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099323) | success | 2026-12-27T09:02:11Z |
| ECC full-window boundary consensus audit | [52085099308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099308) | success | 2026-12-27T09:02:15Z |
| ECC boundary discovery with spurious observations | [52085099306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099306) | success | 2026-12-27T09:02:01Z |
| ECC math validation and experiments | [52085099341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085099341) | in_progress | 2026-12-27T09:04:06Z |
| ECC missing boundary observations audit | [52084348425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348425) | success | 2026-12-27T08:55:40Z |
| ECC affine segment distortion audit | [52084348416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348416) | success | 2026-12-27T08:55:42Z |
| ECC full-window boundary consensus audit | [52084348427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348427) | success | 2026-12-27T08:56:05Z |
| ECC boundary discovery with spurious observations | [52084348406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348406) | success | 2026-12-27T08:56:10Z |
| ECC full-window consensus independent holdout | [52084348413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348413) | success | 2026-12-27T08:56:35Z |
| ECC math validation and experiments | [52084348476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348476) | failure | 2026-12-27T09:09:29Z |
| ECC affine segment distortion audit | [52084308843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308843) | success | 2026-12-27T08:55:19Z |
| ECC missing boundary observations audit | [52084308833](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308833) | success | 2026-12-27T08:55:21Z |
| ECC full-window boundary consensus audit | [52084308881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308881) | success | 2026-12-27T08:55:25Z |
| ECC boundary discovery with spurious observations | [52084308788](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308788) | success | 2026-12-27T08:55:51Z |
| ECC full-window consensus independent holdout | [52084308804](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308804) | success | 2026-12-27T08:56:33Z |
| ECC math validation and experiments | [52084308806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308806) | failure | 2026-12-27T09:09:36Z |
| ECC full-window boundary consensus audit | [52084303461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303461) | success | 2026-12-27T08:54:53Z |
| ECC boundary discovery with spurious observations | [52084303486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303486) | success | 2026-12-27T08:55:18Z |
| ECC affine segment distortion audit | [52084303471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303471) | success | 2026-12-27T08:55:09Z |
| ECC missing boundary observations audit | [52084303464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303464) | success | 2026-12-27T08:55:09Z |
| ECC full-window consensus independent holdout | [52084303452](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303452) | success | 2026-12-27T08:55:26Z |
| ECC math validation and experiments | [52084303442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303442) | failure | 2026-12-27T09:09:34Z |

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

- JSON parse run=52085239675 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52085239675 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52085239675 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52085239675 name=ecc-seven-piece-quantization-robustness-52085239675
- JSON parse run=52085239675 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52085239675 name=ecc-source-seven-piece-visualization-52085239675
- JSON parse run=52085239675 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52085239675 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52085239675 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52085239675 name=ecc-trajectory-scale-audit-52085239675
- JSON parse run=52085227494 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52085227494 name=ecc-source-seven-piece-visualization-52085227494
- JSON parse run=52085216517 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52085216517 name=ecc-source-seven-piece-visualization-52085216517
- JSON parse run=52085197124 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52085197124 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52085197124 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52085197124 name=ecc-trajectory-scale-audit-52085197124
- JSON parse run=52085197124 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52085197124 name=ecc-source-seven-piece-visualization-52085197124
- JSON parse run=52085197124 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52085197124 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52085197124 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52085197124 name=ecc-seven-piece-quantization-robustness-52085197124
- JSON parse run=52085194062 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52085194062 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52085194062 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52085194062 name=ecc-trajectory-scale-audit-52085194062
- JSON parse run=52085194062 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52085194062 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
