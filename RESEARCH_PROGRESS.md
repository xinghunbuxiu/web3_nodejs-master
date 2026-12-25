# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 08:54 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**49**
- JSON 文件：**218**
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
| ECC missing boundary observations audit | [51758340282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340282) | success | 2026-12-25T08:52:14Z |
| ECC boundary discovery with spurious observations | [51758340293](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340293) | success | 2026-12-25T08:52:10Z |
| ECC affine segment distortion audit | [51758340338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340338) | success | 2026-12-25T08:52:15Z |
| ECC full-window consensus independent holdout | [51758340334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340334) | success | 2026-12-25T08:52:27Z |
| ECC math validation and experiments | [51758340332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340332) | in_progress | 2026-12-25T08:52:18Z |
| ECC full-window boundary consensus audit | [51758340287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340287) | success | 2026-12-25T08:52:17Z |
| ECC boundary discovery with spurious observations | [51757977936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977936) | success | 2026-12-25T08:49:39Z |
| ECC missing boundary observations audit | [51757977964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977964) | success | 2026-12-25T08:49:57Z |
| ECC full-window boundary consensus audit | [51757977969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977969) | success | 2026-12-25T08:50:06Z |
| ECC affine segment distortion audit | [51757977961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977961) | success | 2026-12-25T08:50:14Z |
| ECC math validation and experiments | [51757977935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977935) | in_progress | 2026-12-25T08:50:16Z |
| ECC full-window consensus independent holdout | [51757977938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977938) | success | 2026-12-25T08:50:26Z |
| ECC affine segment distortion audit | [51757970106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970106) | success | 2026-12-25T08:49:16Z |
| ECC full-window boundary consensus audit | [51757970055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970055) | success | 2026-12-25T08:49:34Z |
| ECC boundary discovery with spurious observations | [51757970109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970109) | success | 2026-12-25T08:49:31Z |
| ECC missing boundary observations audit | [51757970227](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970227) | success | 2026-12-25T08:49:57Z |
| ECC full-window consensus independent holdout | [51757970097](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970097) | success | 2026-12-25T08:49:59Z |
| ECC math validation and experiments | [51757970108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970108) | in_progress | 2026-12-25T08:49:54Z |
| ECC math validation and experiments | [51757965853](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965853) | in_progress | 2026-12-25T08:49:02Z |
| ECC boundary discovery with spurious observations | [51757965847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965847) | success | 2026-12-25T08:49:14Z |
| ECC missing boundary observations audit | [51757965903](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965903) | success | 2026-12-25T08:49:12Z |
| ECC full-window boundary consensus audit | [51757965973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965973) | success | 2026-12-25T08:49:40Z |
| ECC full-window consensus independent holdout | [51757965929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965929) | success | 2026-12-25T08:49:27Z |
| ECC affine segment distortion audit | [51757965863](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757965863) | success | 2026-12-25T08:49:27Z |
| ECC affine segment distortion audit | [51756757704](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757704) | success | 2026-12-25T08:40:30Z |
| ECC math validation and experiments | [51756757728](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757728) | in_progress | 2026-12-25T08:40:36Z |
| ECC missing boundary observations audit | [51756757758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757758) | success | 2026-12-25T08:40:18Z |
| ECC full-window boundary consensus audit | [51756757750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757750) | success | 2026-12-25T08:40:14Z |
| ECC full-window consensus independent holdout | [51756757729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757729) | success | 2026-12-25T08:40:45Z |
| ECC boundary discovery with spurious observations | [51756757702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756757702) | success | 2026-12-25T08:40:02Z |
| ECC missing boundary observations audit | [51756751397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751397) | success | 2026-12-25T08:40:00Z |
| ECC full-window boundary consensus audit | [51756751390](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751390) | success | 2026-12-25T08:40:00Z |
| ECC math validation and experiments | [51756751388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751388) | in_progress | 2026-12-25T08:40:34Z |
| ECC affine segment distortion audit | [51756751411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751411) | success | 2026-12-25T08:40:14Z |
| ECC full-window consensus independent holdout | [51756751373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751373) | success | 2026-12-25T08:40:14Z |
| ECC boundary discovery with spurious observations | [51756751351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756751351) | success | 2026-12-25T08:39:58Z |
| ECC affine segment distortion audit | [51756747090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747090) | success | 2026-12-25T08:39:33Z |
| ECC boundary discovery with spurious observations | [51756747071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747071) | success | 2026-12-25T08:39:39Z |
| ECC missing boundary observations audit | [51756747356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747356) | success | 2026-12-25T08:39:38Z |
| ECC full-window boundary consensus audit | [51756747141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747141) | success | 2026-12-25T08:39:40Z |
| ECC full-window consensus independent holdout | [51756747120](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747120) | success | 2026-12-25T08:39:49Z |
| ECC math validation and experiments | [51756747279](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756747279) | in_progress | 2026-12-25T08:53:21Z |
| ECC full-window consensus independent holdout | [51756645793](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645793) | success | 2026-12-25T08:39:06Z |
| ECC missing boundary observations audit | [51756645722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645722) | success | 2026-12-25T08:38:50Z |
| ECC full-window boundary consensus audit | [51756645703](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645703) | success | 2026-12-25T08:38:49Z |
| ECC affine segment distortion audit | [51756645714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645714) | success | 2026-12-25T08:38:48Z |
| ECC math validation and experiments | [51756645727](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645727) | in_progress | 2026-12-25T08:53:24Z |
| ECC boundary discovery with spurious observations | [51756645698](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756645698) | success | 2026-12-25T08:38:51Z |
| ECC full-window boundary consensus audit | [51756612512](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756612512) | success | 2026-12-25T08:38:34Z |
| ECC full-window consensus independent holdout | [51756612458](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756612458) | success | 2026-12-25T08:38:42Z |
| ECC missing boundary observations audit | [51756612373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756612373) | success | 2026-12-25T08:38:35Z |
| ECC affine segment distortion audit | [51756612524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756612524) | success | 2026-12-25T08:38:33Z |
| ECC boundary discovery with spurious observations | [51756612342](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756612342) | success | 2026-12-25T08:38:34Z |
| ECC boundary discovery with spurious observations | [51756539802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756539802) | success | 2026-12-25T08:38:00Z |
| ECC missing boundary observations audit | [51756539758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756539758) | success | 2026-12-25T08:37:56Z |
| ECC full-window consensus independent holdout | [51756539765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756539765) | success | 2026-12-25T08:38:17Z |
| ECC math validation and experiments | [51756539806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51756539806) | success | 2026-12-25T08:51:13Z |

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

- JSON parse run=51758340332 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51758340332 name=ecc-source-seven-piece-visualization-51758340332
- JSON parse run=51757977935 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51757977935 name=ecc-source-seven-piece-visualization-51757977935
- JSON parse run=51757970108 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51757970108 name=ecc-source-seven-piece-visualization-51757970108
- JSON parse run=51757965853 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51757965853 name=ecc-source-seven-piece-visualization-51757965853
- JSON parse run=51756757728 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51756757728 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51756757728 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51756757728 name=ecc-seven-piece-quantization-robustness-51756757728
- JSON parse run=51756757728 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51756757728 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51756757728 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51756757728 name=ecc-trajectory-scale-audit-51756757728
- JSON parse run=51756757728 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51756757728 name=ecc-source-seven-piece-visualization-51756757728
- JSON parse run=51756751388 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51756751388 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51756751388 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51756751388 name=ecc-trajectory-scale-audit-51756751388
- JSON parse run=51756751388 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51756751388 name=ecc-source-seven-piece-visualization-51756751388
- JSON parse run=51756751388 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51756751388 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51756751388 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51756751388 name=ecc-seven-piece-quantization-robustness-51756751388
- JSON parse run=51756747279 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51756747279 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
