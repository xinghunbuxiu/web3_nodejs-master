# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 11:39 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**48**
- JSON 文件：**124**
- 原始记录：**26521**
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
| ECC math validation and experiments | [51322169437](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169437) | queued | 2026-12-23T11:34:42Z |
| ECC full-window boundary consensus audit | [51322169506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169506) | success | 2026-12-23T11:35:28Z |
| ECC boundary discovery with spurious observations | [51322169444](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169444) | success | 2026-12-23T11:35:33Z |
| ECC missing boundary observations audit | [51322169402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169402) | success | 2026-12-23T11:36:22Z |
| ECC affine segment distortion audit | [51322169428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169428) | success | 2026-12-23T11:36:04Z |
| ECC full-window consensus independent holdout | [51322169351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322169351) | success | 2026-12-23T11:36:33Z |
| ECC boundary discovery with spurious observations | [51322137385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137385) | success | 2026-12-23T11:35:08Z |
| ECC missing boundary observations audit | [51322137384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137384) | success | 2026-12-23T11:36:08Z |
| ECC math validation and experiments | [51322137374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137374) | queued | 2026-12-23T11:34:31Z |
| ECC full-window boundary consensus audit | [51322137428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137428) | success | 2026-12-23T11:35:35Z |
| ECC affine segment distortion audit | [51322137426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137426) | success | 2026-12-23T11:36:01Z |
| ECC full-window consensus independent holdout | [51322137688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322137688) | success | 2026-12-23T11:36:34Z |
| ECC full-window boundary consensus audit | [51322100635](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100635) | success | 2026-12-23T11:34:53Z |
| ECC boundary discovery with spurious observations | [51322100576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100576) | success | 2026-12-23T11:34:49Z |
| ECC missing boundary observations audit | [51322100557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100557) | success | 2026-12-23T11:35:03Z |
| ECC affine segment distortion audit | [51322100524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100524) | success | 2026-12-23T11:35:21Z |
| ECC math validation and experiments | [51322100575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100575) | queued | 2026-12-23T11:34:19Z |
| ECC full-window consensus independent holdout | [51322100673](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51322100673) | success | 2026-12-23T11:36:01Z |
| ECC full-window consensus independent holdout | [51321911267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911267) | success | 2026-12-23T11:34:16Z |
| ECC boundary discovery with spurious observations | [51321911251](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911251) | success | 2026-12-23T11:34:25Z |
| ECC missing boundary observations audit | [51321911302](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911302) | success | 2026-12-23T11:34:27Z |
| ECC full-window boundary consensus audit | [51321911311](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911311) | success | 2026-12-23T11:34:32Z |
| ECC math validation and experiments | [51321911285](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911285) | in_progress | 2026-12-23T11:38:28Z |
| ECC affine segment distortion audit | [51321911240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321911240) | success | 2026-12-23T11:34:10Z |
| ECC missing boundary observations audit | [51321867441](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867441) | success | 2026-12-23T11:34:36Z |
| ECC full-window boundary consensus audit | [51321867229](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867229) | success | 2026-12-23T11:33:53Z |
| ECC affine segment distortion audit | [51321867439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867439) | success | 2026-12-23T11:34:09Z |
| ECC full-window consensus independent holdout | [51321867304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867304) | success | 2026-12-23T11:34:27Z |
| ECC boundary discovery with spurious observations | [51321867333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867333) | success | 2026-12-23T11:34:24Z |
| ECC math validation and experiments | [51321867306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321867306) | in_progress | 2026-12-23T11:37:14Z |
| ECC full-window boundary consensus audit | [51321859499](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859499) | success | 2026-12-23T11:33:31Z |
| ECC affine segment distortion audit | [51321859557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859557) | success | 2026-12-23T11:34:00Z |
| ECC boundary discovery with spurious observations | [51321859724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859724) | success | 2026-12-23T11:34:09Z |
| ECC full-window consensus independent holdout | [51321859501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859501) | success | 2026-12-23T11:34:01Z |
| ECC missing boundary observations audit | [51321859746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859746) | success | 2026-12-23T11:33:48Z |
| ECC math validation and experiments | [51321859525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321859525) | in_progress | 2026-12-23T11:36:27Z |
| ECC affine segment distortion audit | [51321852051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321852051) | success | 2026-12-23T11:33:54Z |
| ECC boundary discovery with spurious observations | [51321851926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321851926) | success | 2026-12-23T11:33:25Z |
| ECC math validation and experiments | [51321851906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321851906) | in_progress | 2026-12-23T11:35:52Z |
| ECC full-window boundary consensus audit | [51321851919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321851919) | success | 2026-12-23T11:33:34Z |
| ECC full-window consensus independent holdout | [51321851925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321851925) | success | 2026-12-23T11:33:55Z |
| ECC missing boundary observations audit | [51321852108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321852108) | success | 2026-12-23T11:33:39Z |
| ECC full-window boundary consensus audit | [51321844168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844168) | success | 2026-12-23T11:33:17Z |
| ECC full-window consensus independent holdout | [51321844208](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844208) | success | 2026-12-23T11:33:30Z |
| ECC boundary discovery with spurious observations | [51321844206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844206) | success | 2026-12-23T11:33:20Z |
| ECC missing boundary observations audit | [51321844148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844148) | success | 2026-12-23T11:33:19Z |
| ECC affine segment distortion audit | [51321844171](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844171) | success | 2026-12-23T11:33:16Z |
| ECC math validation and experiments | [51321844170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321844170) | in_progress | 2026-12-23T11:35:08Z |
| ECC math validation and experiments | [51321688010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321688010) | in_progress | 2026-12-23T11:32:30Z |
| ECC full-window consensus independent holdout | [51321687776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321687776) | success | 2026-12-23T11:32:41Z |
| ECC full-window boundary consensus audit | [51321687674](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321687674) | success | 2026-12-23T11:32:47Z |
| ECC boundary discovery with spurious observations | [51321687624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321687624) | success | 2026-12-23T11:32:43Z |
| ECC affine segment distortion audit | [51321687644](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321687644) | success | 2026-12-23T11:32:30Z |
| ECC missing boundary observations audit | [51321687723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51321687723) | success | 2026-12-23T11:32:27Z |
| ECC full-window consensus independent holdout | [51320934233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51320934233) | success | 2026-12-23T11:29:42Z |
| ECC math validation and experiments | [51320934304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51320934304) | in_progress | 2026-12-23T11:29:42Z |
| ECC full-window boundary consensus audit | [51320934243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51320934243) | success | 2026-12-23T11:28:38Z |
| ECC missing boundary observations audit | [51320934256](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51320934256) | success | 2026-12-23T11:29:17Z |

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

- JSON parse run=51321911285 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321911285 name=ecc-source-seven-piece-visualization-51321911285
- JSON parse run=51321867306 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321867306 name=ecc-source-seven-piece-visualization-51321867306
- JSON parse run=51321859525 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321859525 name=ecc-source-seven-piece-visualization-51321859525
- JSON parse run=51321851906 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321851906 name=ecc-source-seven-piece-visualization-51321851906
- JSON parse run=51321844170 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321844170 name=ecc-source-seven-piece-visualization-51321844170
- JSON parse run=51321688010 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51321688010 name=ecc-source-seven-piece-visualization-51321688010
- JSON parse run=51320934304 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51320934304 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51320934304 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51320934304 name=ecc-trajectory-scale-audit-51320934304
- JSON parse run=51320934304 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51320934304 name=ecc-source-seven-piece-visualization-51320934304
