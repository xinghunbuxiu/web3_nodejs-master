# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 01:43 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**50**
- JSON 文件：**249**
- 原始记录：**40769**
- 有效记录：**10552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2764 | 71.4% | 1.00 |
| 4 | 3156 | 91.7% | 1.00 |
| 5 | 2572 | 97.0% | 1.00 |
| 6 | 2060 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（9378/10552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（7405/7788）
- 错误排名中 score margin 为 0：**1049/1174**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**8000**
- 接受：**5704**；拒绝：**2296**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（5704/5704）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1984 | 1288 | 100.0% |
| 4 | 2464 | 1936 | 100.0% |
| 5 | 1920 | 1416 | 100.0% |
| 6 | 1632 | 1064 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [52038927077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927077) | success | 2026-12-27T01:36:26Z |
| ECC full-window boundary consensus audit | [52038927106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927106) | success | 2026-12-27T01:36:30Z |
| ECC math validation and experiments | [52038927177](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927177) | in_progress | 2026-12-27T01:36:24Z |
| ECC full-window consensus independent holdout | [52038927109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927109) | success | 2026-12-27T01:36:40Z |
| ECC boundary discovery with spurious observations | [52038927098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927098) | success | 2026-12-27T01:36:34Z |
| ECC affine segment distortion audit | [52038927096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038927096) | success | 2026-12-27T01:36:27Z |
| ECC full-window boundary consensus audit | [52038258970](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038258970) | success | 2026-12-27T01:30:17Z |
| ECC missing boundary observations audit | [52038258987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038258987) | success | 2026-12-27T01:30:18Z |
| ECC boundary discovery with spurious observations | [52038259038](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038259038) | success | 2026-12-27T01:30:20Z |
| ECC affine segment distortion audit | [52038258977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038258977) | success | 2026-12-27T01:30:25Z |
| ECC full-window consensus independent holdout | [52038258975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038258975) | success | 2026-12-27T01:30:28Z |
| ECC math validation and experiments | [52038259007](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038259007) | in_progress | 2026-12-27T01:41:02Z |
| ECC affine segment distortion audit | [52038032102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032102) | success | 2026-12-27T01:27:58Z |
| ECC missing boundary observations audit | [52038032111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032111) | success | 2026-12-27T01:27:59Z |
| ECC boundary discovery with spurious observations | [52038032135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032135) | success | 2026-12-27T01:27:59Z |
| ECC full-window boundary consensus audit | [52038032143](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032143) | success | 2026-12-27T01:28:04Z |
| ECC full-window consensus independent holdout | [52038032117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032117) | success | 2026-12-27T01:28:15Z |
| ECC math validation and experiments | [52038032151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52038032151) | success | 2026-12-27T01:37:32Z |
| ECC missing boundary observations audit | [51972761627](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761627) | success | 2026-12-26T16:07:14Z |
| ECC full-window boundary consensus audit | [51972761519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761519) | success | 2026-12-26T16:07:14Z |
| ECC boundary discovery with spurious observations | [51972761506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761506) | success | 2026-12-26T16:07:27Z |
| ECC affine segment distortion audit | [51972761528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761528) | success | 2026-12-26T16:07:28Z |
| ECC full-window consensus independent holdout | [51972761544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761544) | success | 2026-12-26T16:07:15Z |
| ECC math validation and experiments | [51972761580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972761580) | success | 2026-12-26T16:17:16Z |
| ECC missing boundary observations audit | [51972022009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972022009) | success | 2026-12-26T16:01:09Z |
| ECC boundary discovery with spurious observations | [51972022040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972022040) | success | 2026-12-26T16:01:12Z |
| ECC full-window boundary consensus audit | [51972021978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972021978) | success | 2026-12-26T16:01:07Z |
| ECC affine segment distortion audit | [51972022000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972022000) | success | 2026-12-26T16:01:16Z |
| ECC full-window consensus independent holdout | [51972022028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972022028) | success | 2026-12-26T16:01:29Z |
| ECC math validation and experiments | [51972022019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51972022019) | success | 2026-12-26T16:12:41Z |
| ECC math validation and experiments | [51970717376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717376) | success | 2026-12-26T16:04:14Z |
| ECC boundary discovery with spurious observations | [51970717373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717373) | success | 2026-12-26T15:50:02Z |
| ECC affine segment distortion audit | [51970717366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717366) | success | 2026-12-26T15:50:05Z |
| ECC missing boundary observations audit | [51970717386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717386) | success | 2026-12-26T15:50:22Z |
| ECC full-window consensus independent holdout | [51970717369](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717369) | success | 2026-12-26T15:50:33Z |
| ECC full-window boundary consensus audit | [51970717382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970717382) | success | 2026-12-26T15:50:19Z |
| ECC math validation and experiments | [51970699577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699577) | success | 2026-12-26T16:00:43Z |
| ECC missing boundary observations audit | [51970699528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699528) | success | 2026-12-26T15:49:50Z |
| ECC affine segment distortion audit | [51970699612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699612) | success | 2026-12-26T15:49:53Z |
| ECC boundary discovery with spurious observations | [51970699563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699563) | success | 2026-12-26T15:49:49Z |
| ECC full-window boundary consensus audit | [51970699580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699580) | success | 2026-12-26T15:49:45Z |
| ECC full-window consensus independent holdout | [51970699540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970699540) | success | 2026-12-26T15:50:06Z |
| ECC math validation and experiments | [51970669357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669357) | failure | 2026-12-26T16:04:50Z |
| ECC boundary discovery with spurious observations | [51970669247](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669247) | success | 2026-12-26T15:49:35Z |
| ECC affine segment distortion audit | [51970669288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669288) | success | 2026-12-26T15:49:35Z |
| ECC full-window boundary consensus audit | [51970669235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669235) | success | 2026-12-26T15:49:32Z |
| ECC full-window consensus independent holdout | [51970669253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669253) | success | 2026-12-26T15:49:44Z |
| ECC missing boundary observations audit | [51970669218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51970669218) | success | 2026-12-26T15:49:37Z |
| ECC boundary discovery with spurious observations | [51969478491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478491) | success | 2026-12-26T15:39:33Z |
| ECC missing boundary observations audit | [51969478566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478566) | success | 2026-12-26T15:39:40Z |
| ECC full-window consensus independent holdout | [51969478565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478565) | success | 2026-12-26T15:39:27Z |
| ECC affine segment distortion audit | [51969478493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478493) | success | 2026-12-26T15:39:32Z |
| ECC full-window boundary consensus audit | [51969478498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51969478498) | success | 2026-12-26T15:39:23Z |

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

- JSON parse run=52038927177 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52038927177 name=ecc-source-seven-piece-visualization-52038927177
- JSON parse run=52038259007 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52038259007 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52038259007 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52038259007 name=ecc-seven-piece-quantization-robustness-52038259007
- JSON parse run=52038259007 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52038259007 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52038259007 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52038259007 name=ecc-trajectory-scale-audit-52038259007
- JSON parse run=52038259007 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52038259007 name=ecc-source-seven-piece-visualization-52038259007
- JSON parse run=52038032151 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52038032151 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52038032151 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52038032151 name=ecc-trajectory-scale-audit-52038032151
- JSON parse run=52038032151 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52038032151 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52038032151 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52038032151 name=ecc-seven-piece-quantization-robustness-52038032151
- JSON parse run=52038032151 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52038032151 name=ecc-source-seven-piece-visualization-52038032151
- JSON parse run=51972761580 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51972761580 name=ecc-source-seven-piece-visualization-51972761580
- JSON parse run=51972761580 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51972761580 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51972761580 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51972761580 name=ecc-seven-piece-quantization-robustness-51972761580
- JSON parse run=51972761580 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51972761580 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
