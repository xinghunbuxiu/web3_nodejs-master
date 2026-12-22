# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 14:50 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**52**
- JSON 文件：**263**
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
| ECC affine segment distortion audit | [51085940560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085940560) | success | 2026-12-22T14:44:43Z |
| ECC math validation and experiments | [51085941327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085941327) | in_progress | 2026-12-22T14:45:32Z |
| ECC full-window consensus independent holdout | [51085940464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085940464) | success | 2026-12-22T14:45:06Z |
| ECC full-window boundary consensus audit | [51085940587](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085940587) | success | 2026-12-22T14:44:53Z |
| ECC missing boundary observations audit | [51085940614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085940614) | success | 2026-12-22T14:45:01Z |
| ECC boundary discovery with spurious observations | [51085940718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085940718) | success | 2026-12-22T14:45:19Z |
| ECC full-window consensus independent holdout | [51085926467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926467) | success | 2026-12-22T14:45:04Z |
| ECC full-window boundary consensus audit | [51085926225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926225) | success | 2026-12-22T14:44:36Z |
| ECC missing boundary observations audit | [51085926317](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926317) | success | 2026-12-22T14:44:38Z |
| ECC affine segment distortion audit | [51085926248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926248) | success | 2026-12-22T14:44:43Z |
| ECC boundary discovery with spurious observations | [51085926330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926330) | success | 2026-12-22T14:44:56Z |
| ECC math validation and experiments | [51085926256](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085926256) | in_progress | 2026-12-22T14:45:19Z |
| ECC missing boundary observations audit | [51085875420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875420) | success | 2026-12-22T14:44:18Z |
| ECC full-window boundary consensus audit | [51085875526](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875526) | success | 2026-12-22T14:44:19Z |
| ECC math validation and experiments | [51085875451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875451) | in_progress | 2026-12-22T14:44:17Z |
| ECC full-window consensus independent holdout | [51085875432](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875432) | success | 2026-12-22T14:44:36Z |
| ECC affine segment distortion audit | [51085875436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875436) | success | 2026-12-22T14:44:25Z |
| ECC boundary discovery with spurious observations | [51085875562](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51085875562) | success | 2026-12-22T14:44:29Z |
| ECC missing boundary observations audit | [51083416644](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416644) | success | 2026-12-22T14:33:45Z |
| ECC affine segment distortion audit | [51083416779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416779) | success | 2026-12-22T14:33:16Z |
| ECC boundary discovery with spurious observations | [51083416716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416716) | success | 2026-12-22T14:33:37Z |
| ECC full-window boundary consensus audit | [51083416711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416711) | success | 2026-12-22T14:33:23Z |
| ECC full-window consensus independent holdout | [51083416731](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416731) | success | 2026-12-22T14:33:26Z |
| ECC math validation and experiments | [51083416694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083416694) | in_progress | 2026-12-22T14:48:15Z |
| ECC full-window boundary consensus audit | [51083406628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406628) | success | 2026-12-22T14:33:16Z |
| ECC affine segment distortion audit | [51083406473](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406473) | success | 2026-12-22T14:33:11Z |
| ECC full-window consensus independent holdout | [51083406437](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406437) | success | 2026-12-22T14:33:19Z |
| ECC missing boundary observations audit | [51083406578](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406578) | success | 2026-12-22T14:33:16Z |
| ECC boundary discovery with spurious observations | [51083406468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406468) | success | 2026-12-22T14:33:30Z |
| ECC math validation and experiments | [51083406431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083406431) | success | 2026-12-22T14:46:25Z |
| ECC full-window boundary consensus audit | [51083348635](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348635) | success | 2026-12-22T14:32:53Z |
| ECC missing boundary observations audit | [51083348763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348763) | success | 2026-12-22T14:32:56Z |
| ECC affine segment distortion audit | [51083348593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348593) | success | 2026-12-22T14:32:54Z |
| ECC boundary discovery with spurious observations | [51083348579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348579) | success | 2026-12-22T14:32:55Z |
| ECC full-window consensus independent holdout | [51083348507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348507) | success | 2026-12-22T14:33:21Z |
| ECC math validation and experiments | [51083348992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51083348992) | success | 2026-12-22T14:43:29Z |
| ECC missing boundary observations audit | [51082414675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414675) | success | 2026-12-22T14:29:24Z |
| ECC affine segment distortion audit | [51082414432](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414432) | success | 2026-12-22T14:28:45Z |
| ECC full-window boundary consensus audit | [51082414531](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414531) | success | 2026-12-22T14:29:06Z |
| ECC boundary discovery with spurious observations | [51082414464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414464) | success | 2026-12-22T14:28:55Z |
| ECC full-window consensus independent holdout | [51082414538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414538) | success | 2026-12-22T14:29:10Z |
| ECC math validation and experiments | [51082414562](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082414562) | failure | 2026-12-22T14:46:25Z |
| ECC boundary discovery with spurious observations | [51082403193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403193) | success | 2026-12-22T14:28:40Z |
| ECC affine segment distortion audit | [51082403115](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403115) | success | 2026-12-22T14:28:48Z |
| ECC full-window boundary consensus audit | [51082403073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403073) | success | 2026-12-22T14:29:04Z |
| ECC full-window consensus independent holdout | [51082403075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403075) | success | 2026-12-22T14:29:06Z |
| ECC missing boundary observations audit | [51082403224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403224) | success | 2026-12-22T14:29:05Z |
| ECC math validation and experiments | [51082403138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082403138) | failure | 2026-12-22T14:46:26Z |
| ECC full-window boundary consensus audit | [51082355608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355608) | success | 2026-12-22T14:28:31Z |
| ECC boundary discovery with spurious observations | [51082355674](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355674) | success | 2026-12-22T14:28:32Z |
| ECC full-window consensus independent holdout | [51082355611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355611) | success | 2026-12-22T14:28:45Z |
| ECC missing boundary observations audit | [51082355670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355670) | success | 2026-12-22T14:28:30Z |
| ECC affine segment distortion audit | [51082355633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355633) | success | 2026-12-22T14:28:25Z |
| ECC math validation and experiments | [51082355609](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51082355609) | failure | 2026-12-22T14:44:08Z |
| ECC affine segment distortion audit | [51079575796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575796) | success | 2026-12-22T14:16:28Z |
| ECC missing boundary observations audit | [51079575822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575822) | success | 2026-12-22T14:16:26Z |
| ECC full-window boundary consensus audit | [51079575858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575858) | success | 2026-12-22T14:16:46Z |
| ECC full-window consensus independent holdout | [51079575937](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575937) | success | 2026-12-22T14:16:56Z |
| ECC boundary discovery with spurious observations | [51079575837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575837) | success | 2026-12-22T14:17:13Z |
| ECC math validation and experiments | [51079575906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51079575906) | failure | 2026-12-22T14:30:50Z |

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

- JSON parse run=51085941327 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51085941327 name=ecc-source-seven-piece-visualization-51085941327
- JSON parse run=51085926256 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51085926256 name=ecc-source-seven-piece-visualization-51085926256
- JSON parse run=51085875451 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51085875451 name=ecc-source-seven-piece-visualization-51085875451
- JSON parse run=51083416694 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51083416694 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51083416694 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51083416694 name=ecc-seven-piece-quantization-robustness-51083416694
- JSON parse run=51083416694 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51083416694 name=ecc-source-seven-piece-visualization-51083416694
- JSON parse run=51083416694 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51083416694 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51083416694 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51083416694 name=ecc-trajectory-scale-audit-51083416694
- JSON parse run=51083406431 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51083406431 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51083406431 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51083406431 name=ecc-trajectory-scale-audit-51083406431
- JSON parse run=51083406431 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51083406431 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51083406431 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51083406431 name=ecc-seven-piece-quantization-robustness-51083406431
- JSON parse run=51083406431 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51083406431 name=ecc-source-seven-piece-visualization-51083406431
- JSON parse run=51083348992 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51083348992 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51083348992 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51083348992 name=ecc-trajectory-scale-audit-51083348992
