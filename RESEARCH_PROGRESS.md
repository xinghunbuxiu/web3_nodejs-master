# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 05:30 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**50**
- JSON 文件：**293**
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
| ECC affine segment distortion audit | [50979684491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684491) | success | 2026-12-22T05:18:25Z |
| ECC missing boundary observations audit | [50979684571](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684571) | success | 2026-12-22T05:18:37Z |
| ECC full-window boundary consensus audit | [50979684431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684431) | success | 2026-12-22T05:18:39Z |
| ECC boundary discovery with spurious observations | [50979684601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684601) | success | 2026-12-22T05:18:40Z |
| ECC full-window consensus independent holdout | [50979684612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684612) | success | 2026-12-22T05:18:59Z |
| ECC math validation and experiments | [50979684520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684520) | in_progress | 2026-12-22T05:28:42Z |
| ECC full-window consensus independent holdout | [50979307103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979307103) | success | 2026-12-22T05:16:14Z |
| ECC affine segment distortion audit | [50979307029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979307029) | success | 2026-12-22T05:16:37Z |
| ECC full-window boundary consensus audit | [50979307184](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979307184) | success | 2026-12-22T05:16:33Z |
| ECC boundary discovery with spurious observations | [50979307323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979307323) | success | 2026-12-22T05:16:54Z |
| ECC missing boundary observations audit | [50979306967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979306967) | success | 2026-12-22T05:16:57Z |
| ECC math validation and experiments | [50979307423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979307423) | success | 2026-12-22T05:27:51Z |
| ECC full-window consensus independent holdout | [50979288729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288729) | success | 2026-12-22T05:16:04Z |
| ECC full-window boundary consensus audit | [50979288848](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288848) | success | 2026-12-22T05:16:04Z |
| ECC missing boundary observations audit | [50979288771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288771) | success | 2026-12-22T05:16:20Z |
| ECC affine segment distortion audit | [50979289015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979289015) | success | 2026-12-22T05:16:40Z |
| ECC boundary discovery with spurious observations | [50979288616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288616) | success | 2026-12-22T05:16:26Z |
| ECC math validation and experiments | [50979288636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288636) | in_progress | 2026-12-22T05:17:06Z |
| ECC full-window boundary consensus audit | [50979278823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278823) | success | 2026-12-22T05:15:56Z |
| ECC affine segment distortion audit | [50979278844](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278844) | success | 2026-12-22T05:16:31Z |
| ECC missing boundary observations audit | [50979278968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278968) | success | 2026-12-22T05:16:22Z |
| ECC full-window consensus independent holdout | [50979278933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278933) | success | 2026-12-22T05:16:21Z |
| ECC boundary discovery with spurious observations | [50979278784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278784) | success | 2026-12-22T05:16:25Z |
| ECC math validation and experiments | [50979278890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278890) | in_progress | 2026-12-22T05:16:50Z |
| ECC full-window boundary consensus audit | [50979261548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261548) | success | 2026-12-22T05:15:46Z |
| ECC affine segment distortion audit | [50979261520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261520) | success | 2026-12-22T05:15:59Z |
| ECC full-window consensus independent holdout | [50979261913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261913) | success | 2026-12-22T05:16:09Z |
| ECC boundary discovery with spurious observations | [50979261506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261506) | success | 2026-12-22T05:15:50Z |
| ECC missing boundary observations audit | [50979261485](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261485) | success | 2026-12-22T05:16:02Z |
| ECC math validation and experiments | [50979261479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261479) | success | 2026-12-22T05:25:13Z |
| ECC boundary discovery with spurious observations | [50979249052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979249052) | success | 2026-12-22T05:15:42Z |
| ECC math validation and experiments | [50979245133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979245133) | failure | 2026-12-22T05:28:22Z |
| ECC full-window boundary consensus audit | [50979244593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979244593) | success | 2026-12-22T05:15:39Z |
| ECC missing boundary observations audit | [50979244642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979244642) | success | 2026-12-22T05:15:39Z |
| ECC affine segment distortion audit | [50979244706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979244706) | success | 2026-12-22T05:15:41Z |
| ECC full-window consensus independent holdout | [50979244613](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979244613) | success | 2026-12-22T05:15:59Z |
| ECC math validation and experiments | [50977678868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977678868) | failure | 2026-12-22T05:16:22Z |
| ECC full-window consensus independent holdout | [50977678927](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977678927) | success | 2026-12-22T05:05:38Z |
| ECC boundary discovery with spurious observations | [50977678963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977678963) | success | 2026-12-22T05:05:34Z |
| ECC full-window boundary consensus audit | [50977678924](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977678924) | success | 2026-12-22T05:05:25Z |
| ECC missing boundary observations audit | [50977679033](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977679033) | success | 2026-12-22T05:05:28Z |
| ECC affine segment distortion audit | [50977678949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977678949) | success | 2026-12-22T05:05:37Z |
| ECC math validation and experiments | [50977372235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372235) | success | 2026-12-22T05:14:27Z |
| ECC full-window boundary consensus audit | [50977372227](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372227) | success | 2026-12-22T05:03:33Z |
| ECC full-window consensus independent holdout | [50977372196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372196) | success | 2026-12-22T05:03:59Z |
| ECC affine segment distortion audit | [50977372199](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372199) | success | 2026-12-22T05:03:43Z |
| ECC boundary discovery with spurious observations | [50977372215](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372215) | success | 2026-12-22T05:03:46Z |
| ECC missing boundary observations audit | [50977372191](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977372191) | success | 2026-12-22T05:03:43Z |
| ECC math validation and experiments | [50977290212](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290212) | failure | 2026-12-22T05:14:59Z |
| ECC missing boundary observations audit | [50977290233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290233) | success | 2026-12-22T05:03:04Z |
| ECC full-window boundary consensus audit | [50977290207](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290207) | success | 2026-12-22T05:03:03Z |
| ECC full-window consensus independent holdout | [50977290109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290109) | success | 2026-12-22T05:03:14Z |
| ECC affine segment distortion audit | [50977290111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290111) | success | 2026-12-22T05:02:42Z |
| ECC boundary discovery with spurious observations | [50977290124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977290124) | success | 2026-12-22T05:02:56Z |
| ECC full-window boundary consensus audit | [50977285206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977285206) | success | 2026-12-22T05:02:48Z |
| ECC math validation and experiments | [50977285156](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50977285156) | success | 2026-12-22T05:19:36Z |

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

- JSON parse run=50979684520 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50979684520 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50979684520 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50979684520 name=ecc-trajectory-scale-audit-50979684520
- JSON parse run=50979684520 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50979684520 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50979684520 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50979684520 name=ecc-seven-piece-quantization-robustness-50979684520
- JSON parse run=50979684520 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50979684520 name=ecc-source-seven-piece-visualization-50979684520
- JSON parse run=50979307423 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50979307423 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50979307423 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50979307423 name=ecc-seven-piece-quantization-robustness-50979307423
- JSON parse run=50979307423 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50979307423 name=ecc-source-seven-piece-visualization-50979307423
- JSON parse run=50979307423 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50979307423 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50979307423 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50979307423 name=ecc-trajectory-scale-audit-50979307423
- JSON parse run=50979288636 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50979288636 name=ecc-source-seven-piece-visualization-50979288636
- JSON parse run=50979288636 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50979288636 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50979288636 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50979288636 name=ecc-trajectory-scale-audit-50979288636
- JSON parse run=50979278890 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50979278890 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50979278890 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50979278890 name=ecc-seven-piece-quantization-robustness-50979278890
