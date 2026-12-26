# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 15:56 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**49**
- JSON 文件：**231**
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
| ECC math validation and experiments | [51970717376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717376) | in_progress | 2026-12-26T15:50:13Z |
| ECC boundary discovery with spurious observations | [51970717373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717373) | success | 2026-12-26T15:50:02Z |
| ECC affine segment distortion audit | [51970717366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717366) | success | 2026-12-26T15:50:05Z |
| ECC missing boundary observations audit | [51970717386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717386) | success | 2026-12-26T15:50:22Z |
| ECC full-window consensus independent holdout | [51970717369](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717369) | success | 2026-12-26T15:50:33Z |
| ECC full-window boundary consensus audit | [51970717382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717382) | success | 2026-12-26T15:50:19Z |
| ECC missing boundary observations audit | [51970699528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699528) | success | 2026-12-26T15:49:50Z |
| ECC affine segment distortion audit | [51970699612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699612) | success | 2026-12-26T15:49:53Z |
| ECC boundary discovery with spurious observations | [51970699563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699563) | success | 2026-12-26T15:49:49Z |
| ECC math validation and experiments | [51970699577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699577) | in_progress | 2026-12-26T15:49:55Z |
| ECC full-window boundary consensus audit | [51970699580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699580) | success | 2026-12-26T15:49:45Z |
| ECC full-window consensus independent holdout | [51970699540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699540) | success | 2026-12-26T15:50:06Z |
| ECC boundary discovery with spurious observations | [51970669247](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669247) | success | 2026-12-26T15:49:35Z |
| ECC affine segment distortion audit | [51970669288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669288) | success | 2026-12-26T15:49:35Z |
| ECC full-window boundary consensus audit | [51970669235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669235) | success | 2026-12-26T15:49:32Z |
| ECC math validation and experiments | [51970669357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669357) | in_progress | 2026-12-26T15:49:28Z |
| ECC full-window consensus independent holdout | [51970669253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669253) | success | 2026-12-26T15:49:44Z |
| ECC missing boundary observations audit | [51970669218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669218) | success | 2026-12-26T15:49:37Z |
| ECC boundary discovery with spurious observations | [51969478491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478491) | success | 2026-12-26T15:39:33Z |
| ECC missing boundary observations audit | [51969478566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478566) | success | 2026-12-26T15:39:40Z |
| ECC full-window consensus independent holdout | [51969478565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478565) | success | 2026-12-26T15:39:27Z |
| ECC affine segment distortion audit | [51969478493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478493) | success | 2026-12-26T15:39:32Z |
| ECC full-window boundary consensus audit | [51969478498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478498) | success | 2026-12-26T15:39:23Z |
| ECC math validation and experiments | [51969478592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478592) | in_progress | 2026-12-26T15:54:09Z |
| ECC full-window boundary consensus audit | [51968375105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375105) | success | 2026-12-26T15:30:03Z |
| ECC boundary discovery with spurious observations | [51968375072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375072) | success | 2026-12-26T15:30:08Z |
| ECC affine segment distortion audit | [51968375110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375110) | success | 2026-12-26T15:30:07Z |
| ECC missing boundary observations audit | [51968375093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375093) | success | 2026-12-26T15:30:04Z |
| ECC full-window consensus independent holdout | [51968375079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375079) | success | 2026-12-26T15:30:15Z |
| ECC math validation and experiments | [51968375134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51968375134) | success | 2026-12-26T15:41:59Z |
| ECC math validation and experiments | [51966163081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163081) | success | 2026-12-26T15:23:40Z |
| ECC affine segment distortion audit | [51966163117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163117) | success | 2026-12-26T15:11:16Z |
| ECC full-window consensus independent holdout | [51966163139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163139) | success | 2026-12-26T15:11:28Z |
| ECC full-window boundary consensus audit | [51966163105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163105) | success | 2026-12-26T15:11:27Z |
| ECC boundary discovery with spurious observations | [51966163165](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163165) | success | 2026-12-26T15:11:22Z |
| ECC missing boundary observations audit | [51966163112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51966163112) | success | 2026-12-26T15:11:21Z |
| ECC full-window boundary consensus audit | [51964235683](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235683) | success | 2026-12-26T14:55:02Z |
| ECC missing boundary observations audit | [51964235737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235737) | success | 2026-12-26T14:55:02Z |
| ECC boundary discovery with spurious observations | [51964235680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235680) | success | 2026-12-26T14:55:02Z |
| ECC full-window consensus independent holdout | [51964235765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235765) | success | 2026-12-26T14:55:13Z |
| ECC affine segment distortion audit | [51964235742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235742) | success | 2026-12-26T14:55:08Z |
| ECC math validation and experiments | [51964235675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235675) | success | 2026-12-26T15:04:49Z |
| ECC math validation and experiments | [51963754944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754944) | failure | 2026-12-26T15:02:38Z |
| ECC full-window boundary consensus audit | [51963754942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754942) | success | 2026-12-26T14:50:46Z |
| ECC missing boundary observations audit | [51963754956](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754956) | success | 2026-12-26T14:50:49Z |
| ECC boundary discovery with spurious observations | [51963755222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963755222) | success | 2026-12-26T14:50:46Z |
| ECC full-window consensus independent holdout | [51963754969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754969) | success | 2026-12-26T14:50:57Z |
| ECC affine segment distortion audit | [51963754951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754951) | success | 2026-12-26T14:50:54Z |
| ECC math validation and experiments | [51963382370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382370) | success | 2026-12-26T14:59:25Z |
| ECC missing boundary observations audit | [51963382361](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382361) | success | 2026-12-26T14:47:27Z |
| ECC affine segment distortion audit | [51963382306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382306) | success | 2026-12-26T14:47:30Z |
| ECC boundary discovery with spurious observations | [51963382258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382258) | success | 2026-12-26T14:47:27Z |
| ECC full-window boundary consensus audit | [51963382319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382319) | success | 2026-12-26T14:47:34Z |
| ECC full-window consensus independent holdout | [51963382287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382287) | success | 2026-12-26T14:47:50Z |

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

- JSON parse run=51970717376 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51970717376 name=ecc-source-seven-piece-visualization-51970717376
- JSON parse run=51970699577 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51970699577 name=ecc-source-seven-piece-visualization-51970699577
- JSON parse run=51970669357 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51970669357 name=ecc-source-seven-piece-visualization-51970669357
- JSON parse run=51969478592 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51969478592 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51969478592 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51969478592 name=ecc-trajectory-scale-audit-51969478592
- JSON parse run=51969478592 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51969478592 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51969478592 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51969478592 name=ecc-seven-piece-quantization-robustness-51969478592
- JSON parse run=51969478592 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51969478592 name=ecc-source-seven-piece-visualization-51969478592
- JSON parse run=51968375134 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51968375134 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51968375134 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51968375134 name=ecc-seven-piece-quantization-robustness-51968375134
- JSON parse run=51968375134 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51968375134 name=ecc-source-seven-piece-visualization-51968375134
- JSON parse run=51968375134 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51968375134 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51968375134 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51968375134 name=ecc-trajectory-scale-audit-51968375134
- JSON parse run=51966163081 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51966163081 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51966163081 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51966163081 name=ecc-seven-piece-quantization-robustness-51966163081
