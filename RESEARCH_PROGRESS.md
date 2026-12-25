# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 06:45 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**39**
- JSON 文件：**174**
- 原始记录：**39769**
- 有效记录：**9552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2516 | 71.3% | 1.00 |
| 4 | 2848 | 91.7% | 1.00 |
| 5 | 2332 | 97.0% | 1.00 |
| 6 | 1856 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（8484/9552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（6691/7036）
- 错误排名中 score margin 为 0：**954/1068**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**7000**
- 接受：**4991**；拒绝：**2009**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4991/4991）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1736 | 1127 | 100.0% |
| 4 | 2156 | 1694 | 100.0% |
| 5 | 1680 | 1239 | 100.0% |
| 6 | 1428 | 931 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC boundary discovery with spurious observations | [51741652548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652548) | queued | 2026-12-25T06:43:24Z |
| ECC full-window boundary consensus audit | [51741652545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652545) | queued | 2026-12-25T06:43:24Z |
| ECC full-window consensus independent holdout | [51741652629](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652629) | queued | 2026-12-25T06:43:24Z |
| ECC math validation and experiments | [51741652594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652594) | queued | 2026-12-25T06:43:24Z |
| ECC missing boundary observations audit | [51741652532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652532) | queued | 2026-12-25T06:43:24Z |
| ECC affine segment distortion audit | [51741652600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652600) | queued | 2026-12-25T06:43:24Z |
| ECC full-window consensus independent holdout | [51741648362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648362) | in_progress | 2026-12-25T06:43:30Z |
| ECC affine segment distortion audit | [51741648364](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648364) | in_progress | 2026-12-25T06:43:32Z |
| ECC missing boundary observations audit | [51741648402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648402) | in_progress | 2026-12-25T06:43:30Z |
| ECC boundary discovery with spurious observations | [51741648303](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648303) | in_progress | 2026-12-25T06:43:29Z |
| ECC math validation and experiments | [51741648281](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648281) | queued | 2026-12-25T06:43:22Z |
| ECC full-window boundary consensus audit | [51741648326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648326) | in_progress | 2026-12-25T06:43:29Z |
| ECC full-window consensus independent holdout | [51741012524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012524) | success | 2026-12-25T06:39:22Z |
| ECC math validation and experiments | [51741012544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012544) | in_progress | 2026-12-25T06:39:36Z |
| ECC affine segment distortion audit | [51741012571](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012571) | success | 2026-12-25T06:39:07Z |
| ECC full-window boundary consensus audit | [51741012553](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012553) | success | 2026-12-25T06:39:09Z |
| ECC missing boundary observations audit | [51741012453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012453) | success | 2026-12-25T06:39:12Z |
| ECC boundary discovery with spurious observations | [51741012457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012457) | success | 2026-12-25T06:39:31Z |
| ECC math validation and experiments | [51741008225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008225) | in_progress | 2026-12-25T06:38:54Z |
| ECC missing boundary observations audit | [51741008245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008245) | success | 2026-12-25T06:38:51Z |
| ECC full-window boundary consensus audit | [51741008240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008240) | success | 2026-12-25T06:38:48Z |
| ECC boundary discovery with spurious observations | [51741008188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008188) | success | 2026-12-25T06:38:48Z |
| ECC affine segment distortion audit | [51741008238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008238) | success | 2026-12-25T06:38:47Z |
| ECC full-window consensus independent holdout | [51741008383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008383) | success | 2026-12-25T06:39:18Z |
| ECC full-window consensus independent holdout | [51740460309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460309) | success | 2026-12-25T06:35:23Z |
| ECC missing boundary observations audit | [51740460220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460220) | success | 2026-12-25T06:35:26Z |
| ECC math validation and experiments | [51740460294](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460294) | in_progress | 2026-12-25T06:35:40Z |
| ECC full-window boundary consensus audit | [51740460242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460242) | success | 2026-12-25T06:35:17Z |
| ECC boundary discovery with spurious observations | [51740460226](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460226) | success | 2026-12-25T06:34:53Z |
| ECC affine segment distortion audit | [51740460205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460205) | success | 2026-12-25T06:34:55Z |
| ECC affine segment distortion audit | [51740455356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455356) | success | 2026-12-25T06:34:51Z |
| ECC math validation and experiments | [51740455185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455185) | in_progress | 2026-12-25T06:34:20Z |
| ECC boundary discovery with spurious observations | [51740455287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455287) | success | 2026-12-25T06:34:55Z |
| ECC full-window boundary consensus audit | [51740455378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455378) | success | 2026-12-25T06:34:55Z |
| ECC missing boundary observations audit | [51740455241](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455241) | success | 2026-12-25T06:34:59Z |
| ECC full-window consensus independent holdout | [51740455330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455330) | success | 2026-12-25T06:35:18Z |
| ECC boundary discovery with spurious observations | [51739958330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958330) | success | 2026-12-25T06:31:05Z |
| ECC affine segment distortion audit | [51739958323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958323) | success | 2026-12-25T06:31:06Z |
| ECC missing boundary observations audit | [51739958290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958290) | success | 2026-12-25T06:31:09Z |
| ECC full-window consensus independent holdout | [51739958307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958307) | success | 2026-12-25T06:31:25Z |
| ECC full-window boundary consensus audit | [51739958466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958466) | success | 2026-12-25T06:31:27Z |
| EXP-139 Ordered trajectory test | [51739958423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958423) | success | 2026-12-25T06:31:38Z |
| ECC math validation and experiments | [51739958461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958461) | success | 2026-12-25T06:40:56Z |
| ECC full-window consensus independent holdout | [51739952865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952865) | success | 2026-12-25T06:31:01Z |
| ECC boundary discovery with spurious observations | [51739952721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952721) | success | 2026-12-25T06:30:49Z |
| ECC full-window boundary consensus audit | [51739952818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952818) | success | 2026-12-25T06:30:51Z |
| ECC affine segment distortion audit | [51739952741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952741) | success | 2026-12-25T06:30:51Z |
| ECC missing boundary observations audit | [51739952723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952723) | success | 2026-12-25T06:30:49Z |
| ECC math validation and experiments | [51739952946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952946) | in_progress | 2026-12-25T06:43:33Z |
| ECC missing boundary observations audit | [51739625560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625560) | success | 2026-12-25T06:28:26Z |
| ECC affine segment distortion audit | [51739625589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625589) | success | 2026-12-25T06:28:28Z |
| ECC boundary discovery with spurious observations | [51739625548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625548) | success | 2026-12-25T06:28:51Z |
| ECC full-window boundary consensus audit | [51739625575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625575) | success | 2026-12-25T06:28:45Z |
| ECC full-window consensus independent holdout | [51739625538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625538) | success | 2026-12-25T06:28:35Z |
| ECC math validation and experiments | [51739625563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625563) | failure | 2026-12-25T06:41:43Z |
| ECC missing boundary observations audit | [51739604348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739604348) | success | 2026-12-25T06:28:10Z |
| ECC full-window boundary consensus audit | [51739603909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603909) | success | 2026-12-25T06:28:09Z |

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

- JSON parse run=51741648281 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51741648281 name=ecc-source-seven-piece-visualization-51741648281
- JSON parse run=51741012544 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51741012544 name=ecc-source-seven-piece-visualization-51741012544
- JSON parse run=51741008225 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51741008225 name=ecc-source-seven-piece-visualization-51741008225
- JSON parse run=51740460294 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51740460294 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51740460294 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51740460294 name=ecc-trajectory-scale-audit-51740460294
- JSON parse run=51740460294 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51740460294 name=ecc-source-seven-piece-visualization-51740460294
- JSON parse run=51740455185 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51740455185 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51740455185 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51740455185 name=ecc-trajectory-scale-audit-51740455185
- JSON parse run=51740455185 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51740455185 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51740455185 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51740455185 name=ecc-seven-piece-quantization-robustness-51740455185
- JSON parse run=51740455185 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51740455185 name=ecc-source-seven-piece-visualization-51740455185
- JSON parse run=51739958461 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51739958461 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51739958461 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51739958461 name=ecc-trajectory-scale-audit-51739958461
- JSON parse run=51739958461 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51739958461 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51739958461 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51739958461 name=ecc-seven-piece-quantization-robustness-51739958461
