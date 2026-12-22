# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 07:21 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**47**
- JSON 文件：**220**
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
| ECC missing boundary observations audit | [50997876055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876055) | success | 2026-12-22T07:13:34Z |
| ECC boundary discovery with spurious observations | [50997876235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876235) | success | 2026-12-22T07:13:41Z |
| ECC full-window consensus independent holdout | [50997876234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876234) | success | 2026-12-22T07:13:56Z |
| ECC math validation and experiments | [50997876232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876232) | in_progress | 2026-12-22T07:14:01Z |
| ECC affine segment distortion audit | [50997876082](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876082) | success | 2026-12-22T07:13:43Z |
| ECC full-window boundary consensus audit | [50997876059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876059) | success | 2026-12-22T07:13:43Z |
| ECC full-window boundary consensus audit | [50997865981](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997865981) | success | 2026-12-22T07:13:21Z |
| ECC missing boundary observations audit | [50997866100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866100) | success | 2026-12-22T07:13:25Z |
| ECC affine segment distortion audit | [50997866174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866174) | success | 2026-12-22T07:13:23Z |
| ECC full-window consensus independent holdout | [50997866019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866019) | success | 2026-12-22T07:13:32Z |
| ECC boundary discovery with spurious observations | [50997865963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997865963) | success | 2026-12-22T07:13:41Z |
| ECC math validation and experiments | [50997866163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866163) | in_progress | 2026-12-22T07:13:19Z |
| ECC missing boundary observations audit | [50997307737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307737) | success | 2026-12-22T07:10:12Z |
| ECC full-window boundary consensus audit | [50997307718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307718) | success | 2026-12-22T07:10:30Z |
| ECC boundary discovery with spurious observations | [50997307662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307662) | success | 2026-12-22T07:10:20Z |
| ECC affine segment distortion audit | [50997307616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307616) | success | 2026-12-22T07:10:19Z |
| ECC math validation and experiments | [50997307648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307648) | in_progress | 2026-12-22T07:10:24Z |
| ECC full-window consensus independent holdout | [50997307687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307687) | success | 2026-12-22T07:10:15Z |
| ECC missing boundary observations audit | [50997279181](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279181) | success | 2026-12-22T07:09:54Z |
| ECC boundary discovery with spurious observations | [50997279243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279243) | success | 2026-12-22T07:10:00Z |
| ECC full-window boundary consensus audit | [50997279315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279315) | success | 2026-12-22T07:09:58Z |
| ECC affine segment distortion audit | [50997279654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279654) | success | 2026-12-22T07:09:58Z |
| ECC full-window consensus independent holdout | [50997279214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279214) | success | 2026-12-22T07:10:16Z |
| ECC math validation and experiments | [50997279210](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997279210) | in_progress | 2026-12-22T07:20:02Z |
| ECC math validation and experiments | [50996821483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821483) | in_progress | 2026-12-22T07:07:05Z |
| ECC missing boundary observations audit | [50996821752](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821752) | success | 2026-12-22T07:07:14Z |
| ECC boundary discovery with spurious observations | [50996821491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821491) | success | 2026-12-22T07:07:16Z |
| ECC affine segment distortion audit | [50996821476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821476) | success | 2026-12-22T07:07:19Z |
| ECC full-window consensus independent holdout | [50996821508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821508) | success | 2026-12-22T07:07:19Z |
| ECC full-window boundary consensus audit | [50996821469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50996821469) | success | 2026-12-22T07:07:26Z |
| ECC missing boundary observations audit | [50984320622](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320622) | success | 2026-12-22T05:49:14Z |
| ECC full-window boundary consensus audit | [50984320565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320565) | success | 2026-12-22T05:49:22Z |
| ECC boundary discovery with spurious observations | [50984320548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320548) | success | 2026-12-22T05:49:25Z |
| ECC full-window consensus independent holdout | [50984320572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320572) | success | 2026-12-22T05:49:33Z |
| ECC affine segment distortion audit | [50984320653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320653) | success | 2026-12-22T05:49:06Z |
| ECC math validation and experiments | [50984320811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984320811) | success | 2026-12-22T06:03:08Z |
| ECC full-window boundary consensus audit | [50984309804](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309804) | success | 2026-12-22T05:48:58Z |
| ECC boundary discovery with spurious observations | [50984309931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309931) | success | 2026-12-22T05:49:25Z |
| ECC full-window consensus independent holdout | [50984309902](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309902) | success | 2026-12-22T05:49:07Z |
| ECC affine segment distortion audit | [50984309946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309946) | success | 2026-12-22T05:49:08Z |
| ECC missing boundary observations audit | [50984309868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309868) | success | 2026-12-22T05:49:04Z |
| ECC math validation and experiments | [50984309873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984309873) | failure | 2026-12-22T06:05:20Z |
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
| ECC math validation and experiments | [50984230857](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50984230857) | failure | 2026-12-22T06:00:57Z |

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

- JSON parse run=50997876232 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50997876232 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50997876232 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50997876232 name=ecc-trajectory-scale-audit-50997876232
- JSON parse run=50997876232 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50997876232 name=ecc-source-seven-piece-visualization-50997876232
- JSON parse run=50997866163 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50997866163 name=ecc-source-seven-piece-visualization-50997866163
- JSON parse run=50997866163 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50997866163 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50997866163 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50997866163 name=ecc-trajectory-scale-audit-50997866163
- JSON parse run=50997307648 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50997307648 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50997307648 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50997307648 name=ecc-trajectory-scale-audit-50997307648
- JSON parse run=50997307648 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50997307648 name=ecc-source-seven-piece-visualization-50997307648
- JSON parse run=50997279210 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50997279210 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50997279210 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50997279210 name=ecc-seven-piece-quantization-robustness-50997279210
- JSON parse run=50997279210 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50997279210 name=ecc-source-seven-piece-visualization-50997279210
- JSON parse run=50997279210 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50997279210 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50997279210 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50997279210 name=ecc-trajectory-scale-audit-50997279210
- JSON parse run=50996821483 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50996821483 name=ecc-source-seven-piece-visualization-50996821483
