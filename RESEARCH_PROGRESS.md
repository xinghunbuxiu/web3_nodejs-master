# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 07:23 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**118**
- 原始记录：**28521**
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
| ECC missing boundary observations audit | [51914874413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874413) | success | 2026-12-26T07:22:11Z |
| ECC full-window boundary consensus audit | [51914874402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874402) | success | 2026-12-26T07:22:12Z |
| ECC full-window consensus independent holdout | [51914874483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874483) | success | 2026-12-26T07:22:21Z |
| ECC affine segment distortion audit | [51914874454](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874454) | success | 2026-12-26T07:22:41Z |
| ECC boundary discovery with spurious observations | [51914874508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874508) | success | 2026-12-26T07:22:41Z |
| ECC math validation and experiments | [51914874419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874419) | in_progress | 2026-12-26T07:22:37Z |
| ECC full-window consensus independent holdout | [51914827798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827798) | success | 2026-12-26T07:22:00Z |
| ECC boundary discovery with spurious observations | [51914827640](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827640) | success | 2026-12-26T07:21:36Z |
| ECC affine segment distortion audit | [51914827576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827576) | success | 2026-12-26T07:21:36Z |
| ECC missing boundary observations audit | [51914827579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827579) | success | 2026-12-26T07:21:37Z |
| ECC math validation and experiments | [51914827626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827626) | in_progress | 2026-12-26T07:21:45Z |
| ECC full-window boundary consensus audit | [51914827670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827670) | success | 2026-12-26T07:21:40Z |
| ECC affine segment distortion audit | [51914549073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549073) | success | 2026-12-26T07:19:04Z |
| ECC missing boundary observations audit | [51914549067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549067) | success | 2026-12-26T07:19:07Z |
| ECC math validation and experiments | [51914549084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549084) | in_progress | 2026-12-26T07:19:29Z |
| ECC full-window consensus independent holdout | [51914549029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549029) | success | 2026-12-26T07:19:24Z |
| ECC full-window boundary consensus audit | [51914549044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549044) | success | 2026-12-26T07:19:10Z |
| ECC boundary discovery with spurious observations | [51914549041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549041) | success | 2026-12-26T07:19:36Z |
| ECC affine segment distortion audit | [51914512645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512645) | success | 2026-12-26T07:18:40Z |
| ECC missing boundary observations audit | [51914512639](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512639) | success | 2026-12-26T07:18:38Z |
| ECC boundary discovery with spurious observations | [51914512667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512667) | success | 2026-12-26T07:18:43Z |
| ECC math validation and experiments | [51914512643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512643) | in_progress | 2026-12-26T07:18:46Z |
| ECC full-window consensus independent holdout | [51914512685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512685) | success | 2026-12-26T07:18:52Z |
| ECC full-window boundary consensus audit | [51914512720](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914512720) | success | 2026-12-26T07:18:50Z |
| ECC boundary discovery with spurious observations | [51914434972](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434972) | success | 2026-12-26T07:17:56Z |
| ECC math validation and experiments | [51914434923](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434923) | in_progress | 2026-12-26T07:18:04Z |
| ECC full-window consensus independent holdout | [51914434897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434897) | success | 2026-12-26T07:18:04Z |
| ECC full-window boundary consensus audit | [51914434917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434917) | success | 2026-12-26T07:17:59Z |
| ECC affine segment distortion audit | [51914434879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434879) | success | 2026-12-26T07:18:00Z |
| ECC missing boundary observations audit | [51914434925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914434925) | success | 2026-12-26T07:18:00Z |
| ECC boundary discovery with spurious observations | [51914333888](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914333888) | success | 2026-12-26T07:17:03Z |
| ECC affine segment distortion audit | [51914333901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914333901) | success | 2026-12-26T07:17:03Z |
| ECC full-window boundary consensus audit | [51914333883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914333883) | success | 2026-12-26T07:17:03Z |
| ECC math validation and experiments | [51914333989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914333989) | in_progress | 2026-12-26T07:17:08Z |
| ECC missing boundary observations audit | [51914333962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914333962) | success | 2026-12-26T07:17:24Z |
| ECC full-window consensus independent holdout | [51914334170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914334170) | success | 2026-12-26T07:17:34Z |
| ECC missing boundary observations audit | [51914254590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254590) | success | 2026-12-26T07:16:18Z |
| ECC affine segment distortion audit | [51914254593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254593) | success | 2026-12-26T07:16:17Z |
| ECC full-window consensus independent holdout | [51914254595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254595) | success | 2026-12-26T07:16:30Z |
| ECC boundary discovery with spurious observations | [51914254586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254586) | success | 2026-12-26T07:16:18Z |
| ECC full-window boundary consensus audit | [51914254568](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254568) | success | 2026-12-26T07:16:27Z |
| ECC math validation and experiments | [51914254623](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914254623) | in_progress | 2026-12-26T07:17:14Z |
| ECC boundary discovery with spurious observations | [51914223547](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223547) | success | 2026-12-26T07:15:57Z |
| ECC math validation and experiments | [51914223560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223560) | in_progress | 2026-12-26T07:16:00Z |
| ECC missing boundary observations audit | [51914223486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223486) | success | 2026-12-26T07:16:04Z |
| ECC affine segment distortion audit | [51914223470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223470) | success | 2026-12-26T07:16:02Z |
| ECC full-window consensus independent holdout | [51914223521](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223521) | success | 2026-12-26T07:16:10Z |
| ECC full-window boundary consensus audit | [51914223474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914223474) | success | 2026-12-26T07:16:14Z |
| ECC missing boundary observations audit | [51914137501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137501) | success | 2026-12-26T07:15:15Z |
| ECC full-window boundary consensus audit | [51914137549](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137549) | success | 2026-12-26T07:15:19Z |
| ECC boundary discovery with spurious observations | [51914137485](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137485) | success | 2026-12-26T07:15:20Z |
| ECC full-window consensus independent holdout | [51914137439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137439) | success | 2026-12-26T07:15:31Z |
| ECC affine segment distortion audit | [51914137477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137477) | success | 2026-12-26T07:15:23Z |
| ECC math validation and experiments | [51914137467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914137467) | in_progress | 2026-12-26T07:15:10Z |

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

- JSON parse run=51914874419 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914874419 name=ecc-source-seven-piece-visualization-51914874419
- JSON parse run=51914827626 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914827626 name=ecc-source-seven-piece-visualization-51914827626
- JSON parse run=51914549084 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914549084 name=ecc-source-seven-piece-visualization-51914549084
- JSON parse run=51914512643 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914512643 name=ecc-source-seven-piece-visualization-51914512643
- JSON parse run=51914434923 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914434923 name=ecc-source-seven-piece-visualization-51914434923
- JSON parse run=51914333989 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914333989 name=ecc-source-seven-piece-visualization-51914333989
- JSON parse run=51914254623 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914254623 name=ecc-source-seven-piece-visualization-51914254623
- JSON parse run=51914254623 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51914254623 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51914254623 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51914254623 name=ecc-trajectory-scale-audit-51914254623
- JSON parse run=51914223560 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51914223560 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51914223560 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51914223560 name=ecc-trajectory-scale-audit-51914223560
- JSON parse run=51914223560 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914223560 name=ecc-source-seven-piece-visualization-51914223560
- JSON parse run=51914137467 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51914137467 name=ecc-source-seven-piece-visualization-51914137467
