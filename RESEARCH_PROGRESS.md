# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 06:03 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**50**
- JSON 文件：**270**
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
| ECC missing boundary observations audit | [50984320622](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320622) | success | 2026-12-22T05:49:14Z |
| ECC full-window boundary consensus audit | [50984320565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320565) | success | 2026-12-22T05:49:22Z |
| ECC boundary discovery with spurious observations | [50984320548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320548) | success | 2026-12-22T05:49:25Z |
| ECC full-window consensus independent holdout | [50984320572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320572) | success | 2026-12-22T05:49:33Z |
| ECC affine segment distortion audit | [50984320653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320653) | success | 2026-12-22T05:49:06Z |
| ECC math validation and experiments | [50984320811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320811) | in_progress | 2026-12-22T06:00:44Z |
| ECC math validation and experiments | [50984309873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309873) | in_progress | 2026-12-22T05:49:16Z |
| ECC full-window boundary consensus audit | [50984309804](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309804) | success | 2026-12-22T05:48:58Z |
| ECC boundary discovery with spurious observations | [50984309931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309931) | success | 2026-12-22T05:49:25Z |
| ECC full-window consensus independent holdout | [50984309902](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309902) | success | 2026-12-22T05:49:07Z |
| ECC affine segment distortion audit | [50984309946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309946) | success | 2026-12-22T05:49:08Z |
| ECC missing boundary observations audit | [50984309868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309868) | success | 2026-12-22T05:49:04Z |
| ECC full-window consensus independent holdout | [50984248158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248158) | success | 2026-12-22T05:48:41Z |
| ECC full-window boundary consensus audit | [50984248209](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248209) | success | 2026-12-22T05:48:48Z |
| ECC missing boundary observations audit | [50984248258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248258) | success | 2026-12-22T05:48:55Z |
| ECC affine segment distortion audit | [50984248185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248185) | success | 2026-12-22T05:48:36Z |
| ECC boundary discovery with spurious observations | [50984248134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248134) | success | 2026-12-22T05:48:38Z |
| ECC math validation and experiments | [50984248104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984248104) | success | 2026-12-22T06:00:32Z |
| ECC affine segment distortion audit | [50984230908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230908) | success | 2026-12-22T05:48:22Z |
| ECC boundary discovery with spurious observations | [50984230895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230895) | success | 2026-12-22T05:48:25Z |
| ECC full-window consensus independent holdout | [50984230894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230894) | success | 2026-12-22T05:48:26Z |
| ECC full-window boundary consensus audit | [50984230901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230901) | success | 2026-12-22T05:48:28Z |
| ECC missing boundary observations audit | [50984230989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230989) | success | 2026-12-22T05:48:25Z |
| ECC math validation and experiments | [50984230857](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230857) | in_progress | 2026-12-22T05:58:28Z |
| ECC affine segment distortion audit | [50979684491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684491) | success | 2026-12-22T05:18:25Z |
| ECC missing boundary observations audit | [50979684571](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684571) | success | 2026-12-22T05:18:37Z |
| ECC full-window boundary consensus audit | [50979684431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684431) | success | 2026-12-22T05:18:39Z |
| ECC boundary discovery with spurious observations | [50979684601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684601) | success | 2026-12-22T05:18:40Z |
| ECC full-window consensus independent holdout | [50979684612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684612) | success | 2026-12-22T05:18:59Z |
| ECC math validation and experiments | [50979684520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979684520) | success | 2026-12-22T05:30:36Z |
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
| ECC math validation and experiments | [50979288636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979288636) | success | 2026-12-22T05:34:49Z |
| ECC full-window boundary consensus audit | [50979278823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278823) | success | 2026-12-22T05:15:56Z |
| ECC affine segment distortion audit | [50979278844](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278844) | success | 2026-12-22T05:16:31Z |
| ECC missing boundary observations audit | [50979278968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278968) | success | 2026-12-22T05:16:22Z |
| ECC full-window consensus independent holdout | [50979278933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278933) | success | 2026-12-22T05:16:21Z |
| ECC boundary discovery with spurious observations | [50979278784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278784) | success | 2026-12-22T05:16:25Z |
| ECC math validation and experiments | [50979278890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979278890) | failure | 2026-12-22T05:32:13Z |
| ECC full-window boundary consensus audit | [50979261548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261548) | success | 2026-12-22T05:15:46Z |
| ECC affine segment distortion audit | [50979261520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261520) | success | 2026-12-22T05:15:59Z |
| ECC full-window consensus independent holdout | [50979261913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261913) | success | 2026-12-22T05:16:09Z |
| ECC boundary discovery with spurious observations | [50979261506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261506) | success | 2026-12-22T05:15:50Z |
| ECC missing boundary observations audit | [50979261485](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261485) | success | 2026-12-22T05:16:02Z |
| ECC math validation and experiments | [50979261479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50979261479) | success | 2026-12-22T05:25:13Z |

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

- JSON parse run=50984320811 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50984320811 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50984320811 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50984320811 name=ecc-trajectory-scale-audit-50984320811
- JSON parse run=50984320811 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50984320811 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50984320811 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50984320811 name=ecc-seven-piece-quantization-robustness-50984320811
- JSON parse run=50984320811 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50984320811 name=ecc-source-seven-piece-visualization-50984320811
- JSON parse run=50984309873 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50984309873 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50984309873 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50984309873 name=ecc-trajectory-scale-audit-50984309873
- JSON parse run=50984309873 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50984309873 name=ecc-source-seven-piece-visualization-50984309873
- JSON parse run=50984248104 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50984248104 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50984248104 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50984248104 name=ecc-trajectory-scale-audit-50984248104
- JSON parse run=50984248104 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50984248104 name=ecc-source-seven-piece-visualization-50984248104
- JSON parse run=50984248104 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50984248104 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50984248104 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50984248104 name=ecc-seven-piece-quantization-robustness-50984248104
- JSON parse run=50984230857 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50984230857 name=ecc-source-seven-piece-visualization-50984230857
- JSON parse run=50984230857 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50984230857 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
