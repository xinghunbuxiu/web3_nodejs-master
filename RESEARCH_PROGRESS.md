# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:20 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**46**
- JSON 文件：**251**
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
| ECC missing boundary observations audit | [51489768557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768557) | success | 2026-12-24T02:16:07Z |
| ECC full-window consensus independent holdout | [51489768581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768581) | success | 2026-12-24T02:16:07Z |
| ECC boundary discovery with spurious observations | [51489768572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768572) | success | 2026-12-24T02:15:54Z |
| ECC full-window boundary consensus audit | [51489768552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768552) | success | 2026-12-24T02:15:51Z |
| ECC affine segment distortion audit | [51489768559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768559) | success | 2026-12-24T02:15:52Z |
| ECC math validation and experiments | [51489768653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768653) | in_progress | 2026-12-24T02:15:56Z |
| ECC affine segment distortion audit | [51488737663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737663) | success | 2026-12-24T02:08:59Z |
| ECC full-window consensus independent holdout | [51488737643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737643) | success | 2026-12-24T02:09:13Z |
| ECC boundary discovery with spurious observations | [51488737742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737742) | success | 2026-12-24T02:09:08Z |
| ECC full-window boundary consensus audit | [51488737713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737713) | success | 2026-12-24T02:09:10Z |
| ECC missing boundary observations audit | [51488737747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737747) | success | 2026-12-24T02:09:08Z |
| ECC math validation and experiments | [51488737695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737695) | in_progress | 2026-12-24T02:09:23Z |
| ECC boundary discovery with spurious observations | [51488695103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695103) | success | 2026-12-24T02:08:48Z |
| ECC affine segment distortion audit | [51488695134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695134) | success | 2026-12-24T02:08:47Z |
| ECC full-window boundary consensus audit | [51488695146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695146) | success | 2026-12-24T02:08:52Z |
| ECC missing boundary observations audit | [51488695235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695235) | success | 2026-12-24T02:08:54Z |
| ECC full-window consensus independent holdout | [51488695198](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695198) | success | 2026-12-24T02:09:11Z |
| ECC math validation and experiments | [51488695107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695107) | success | 2026-12-24T02:18:34Z |
| ECC missing boundary observations audit | [51488638382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638382) | success | 2026-12-24T02:08:35Z |
| ECC full-window boundary consensus audit | [51488638346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638346) | success | 2026-12-24T02:08:53Z |
| ECC boundary discovery with spurious observations | [51488638491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638491) | success | 2026-12-24T02:08:47Z |
| ECC full-window consensus independent holdout | [51488638357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638357) | success | 2026-12-24T02:08:43Z |
| ECC math validation and experiments | [51488638290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638290) | in_progress | 2026-12-24T02:09:11Z |
| ECC affine segment distortion audit | [51488638440](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638440) | success | 2026-12-24T02:08:34Z |
| ECC affine segment distortion audit | [51488628139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628139) | success | 2026-12-24T02:08:18Z |
| ECC full-window boundary consensus audit | [51488628253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628253) | success | 2026-12-24T02:08:28Z |
| ECC missing boundary observations audit | [51488628116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628116) | success | 2026-12-24T02:08:25Z |
| ECC full-window consensus independent holdout | [51488628124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628124) | success | 2026-12-24T02:08:32Z |
| ECC boundary discovery with spurious observations | [51488628202](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628202) | success | 2026-12-24T02:08:34Z |
| ECC math validation and experiments | [51488628188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628188) | in_progress | 2026-12-24T02:19:17Z |
| ECC missing boundary observations audit | [51488570893](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570893) | success | 2026-12-24T02:08:13Z |
| ECC affine segment distortion audit | [51488570809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570809) | success | 2026-12-24T02:08:06Z |
| ECC full-window consensus independent holdout | [51488570771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570771) | success | 2026-12-24T02:08:03Z |
| ECC full-window boundary consensus audit | [51488570834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570834) | success | 2026-12-24T02:08:08Z |
| ECC boundary discovery with spurious observations | [51488570890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570890) | success | 2026-12-24T02:08:09Z |
| ECC math validation and experiments | [51488570784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488570784) | in_progress | 2026-12-24T02:18:42Z |
| ECC affine segment distortion audit | [51488558725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558725) | success | 2026-12-24T02:07:48Z |
| ECC full-window consensus independent holdout | [51488558751](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558751) | success | 2026-12-24T02:07:59Z |
| ECC boundary discovery with spurious observations | [51488558856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558856) | success | 2026-12-24T02:07:50Z |
| ECC full-window boundary consensus audit | [51488558756](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558756) | success | 2026-12-24T02:08:03Z |
| ECC missing boundary observations audit | [51488558703](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558703) | success | 2026-12-24T02:07:52Z |
| ECC math validation and experiments | [51488558612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488558612) | in_progress | 2026-12-24T02:18:21Z |
| ECC full-window consensus independent holdout | [51359445594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445594) | success | 2026-12-23T14:45:07Z |
| ECC boundary discovery with spurious observations | [51359445601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445601) | success | 2026-12-23T14:44:44Z |
| ECC affine segment distortion audit | [51359445617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445617) | success | 2026-12-23T14:44:59Z |
| ECC missing boundary observations audit | [51359445551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445551) | success | 2026-12-23T14:44:59Z |
| ECC full-window boundary consensus audit | [51359445797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445797) | success | 2026-12-23T14:44:32Z |
| ECC math validation and experiments | [51359445688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359445688) | failure | 2026-12-23T15:03:55Z |
| ECC full-window boundary consensus audit | [51359414477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414477) | success | 2026-12-23T14:44:39Z |
| ECC affine segment distortion audit | [51359414539](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414539) | success | 2026-12-23T14:44:52Z |
| ECC missing boundary observations audit | [51359414658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414658) | success | 2026-12-23T14:44:50Z |
| ECC full-window consensus independent holdout | [51359414525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414525) | success | 2026-12-23T14:45:03Z |
| ECC boundary discovery with spurious observations | [51359414482](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414482) | success | 2026-12-23T14:44:09Z |
| ECC math validation and experiments | [51359414505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51359414505) | failure | 2026-12-23T15:00:05Z |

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

- JSON parse run=51489768653 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51489768653 name=ecc-source-seven-piece-visualization-51489768653
- JSON parse run=51488737695 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51488737695 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51488737695 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51488737695 name=ecc-trajectory-scale-audit-51488737695
- JSON parse run=51488737695 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51488737695 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51488737695 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51488737695 name=ecc-seven-piece-quantization-robustness-51488737695
- JSON parse run=51488737695 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51488737695 name=ecc-source-seven-piece-visualization-51488737695
- JSON parse run=51488695107 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51488695107 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51488695107 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51488695107 name=ecc-seven-piece-quantization-robustness-51488695107
- JSON parse run=51488695107 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51488695107 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51488695107 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51488695107 name=ecc-trajectory-scale-audit-51488695107
- JSON parse run=51488695107 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51488695107 name=ecc-source-seven-piece-visualization-51488695107
- JSON parse run=51488638290 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51488638290 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51488638290 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51488638290 name=ecc-trajectory-scale-audit-51488638290
- JSON parse run=51488638290 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51488638290 name=ecc-source-seven-piece-visualization-51488638290
- JSON parse run=51488628188 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51488628188 name=ecc-source-seven-piece-visualization-51488628188
