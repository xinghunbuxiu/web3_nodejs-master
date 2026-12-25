# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 02:08 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**51**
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
| ECC missing boundary observations audit | [51705221193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221193) | success | 2026-12-25T01:55:06Z |
| ECC full-window consensus independent holdout | [51705221142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221142) | success | 2026-12-25T01:55:17Z |
| ECC full-window boundary consensus audit | [51705221198](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221198) | success | 2026-12-25T01:55:18Z |
| ECC affine segment distortion audit | [51705221242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221242) | success | 2026-12-25T01:55:23Z |
| ECC boundary discovery with spurious observations | [51705221200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221200) | success | 2026-12-25T01:55:19Z |
| ECC math validation and experiments | [51705221129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221129) | in_progress | 2026-12-25T02:06:47Z |
| ECC math validation and experiments | [51705217798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217798) | in_progress | 2026-12-25T01:54:58Z |
| ECC full-window boundary consensus audit | [51705217914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217914) | success | 2026-12-25T01:55:03Z |
| ECC affine segment distortion audit | [51705217803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217803) | success | 2026-12-25T01:55:07Z |
| ECC missing boundary observations audit | [51705217821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217821) | success | 2026-12-25T01:55:04Z |
| ECC boundary discovery with spurious observations | [51705217967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217967) | success | 2026-12-25T01:55:09Z |
| ECC full-window consensus independent holdout | [51705217779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217779) | success | 2026-12-25T01:55:18Z |
| ECC boundary discovery with spurious observations | [51702946349](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946349) | success | 2026-12-25T01:37:01Z |
| ECC affine segment distortion audit | [51702946403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946403) | success | 2026-12-25T01:37:05Z |
| ECC missing boundary observations audit | [51702946303](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946303) | success | 2026-12-25T01:37:06Z |
| ECC full-window boundary consensus audit | [51702946325](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946325) | success | 2026-12-25T01:37:04Z |
| ECC full-window consensus independent holdout | [51702946344](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946344) | success | 2026-12-25T01:37:13Z |
| ECC math validation and experiments | [51702946329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946329) | success | 2026-12-25T01:51:45Z |
| ECC missing boundary observations audit | [51702332696](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332696) | success | 2026-12-25T01:32:11Z |
| ECC full-window boundary consensus audit | [51702332779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332779) | success | 2026-12-25T01:32:21Z |
| ECC boundary discovery with spurious observations | [51702332752](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332752) | success | 2026-12-25T01:32:21Z |
| ECC affine segment distortion audit | [51702332790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332790) | success | 2026-12-25T01:32:26Z |
| ECC full-window consensus independent holdout | [51702332729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332729) | success | 2026-12-25T01:32:27Z |
| ECC math validation and experiments | [51702332694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702332694) | success | 2026-12-25T01:42:45Z |
| ECC affine segment distortion audit | [51620927069](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927069) | success | 2026-12-24T16:05:01Z |
| ECC full-window boundary consensus audit | [51620927097](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927097) | success | 2026-12-24T16:05:02Z |
| ECC missing boundary observations audit | [51620927010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927010) | success | 2026-12-24T16:05:01Z |
| ECC full-window consensus independent holdout | [51620927070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927070) | success | 2026-12-24T16:05:08Z |
| ECC boundary discovery with spurious observations | [51620927063](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927063) | success | 2026-12-24T16:05:17Z |
| ECC math validation and experiments | [51620927240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927240) | failure | 2026-12-24T16:16:17Z |
| ECC full-window consensus independent holdout | [51620574624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574624) | success | 2026-12-24T16:03:15Z |
| ECC affine segment distortion audit | [51620574726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574726) | success | 2026-12-24T16:02:55Z |
| ECC full-window boundary consensus audit | [51620574761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574761) | success | 2026-12-24T16:02:57Z |
| ECC missing boundary observations audit | [51620574654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574654) | success | 2026-12-24T16:02:57Z |
| ECC boundary discovery with spurious observations | [51620574636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574636) | success | 2026-12-24T16:03:12Z |
| ECC math validation and experiments | [51620574622](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574622) | success | 2026-12-24T16:20:15Z |
| ECC missing boundary observations audit | [51620235101](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235101) | success | 2026-12-24T16:00:58Z |
| ECC boundary discovery with spurious observations | [51620235031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235031) | success | 2026-12-24T16:01:03Z |
| ECC full-window consensus independent holdout | [51620234972](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234972) | success | 2026-12-24T16:01:03Z |
| ECC affine segment distortion audit | [51620234936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234936) | success | 2026-12-24T16:01:04Z |
| ECC full-window boundary consensus audit | [51620235044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235044) | success | 2026-12-24T16:00:58Z |
| ECC math validation and experiments | [51620234949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234949) | success | 2026-12-24T16:14:23Z |
| ECC boundary discovery with spurious observations | [51620019244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019244) | success | 2026-12-24T15:59:43Z |
| ECC full-window consensus independent holdout | [51620019287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019287) | success | 2026-12-24T15:59:48Z |
| ECC full-window boundary consensus audit | [51620019304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019304) | success | 2026-12-24T15:59:46Z |
| ECC missing boundary observations audit | [51620019243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019243) | success | 2026-12-24T15:59:39Z |
| ECC affine segment distortion audit | [51620019186](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019186) | success | 2026-12-24T15:59:39Z |
| ECC math validation and experiments | [51620019223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019223) | success | 2026-12-24T16:16:20Z |
| ECC affine segment distortion audit | [51618984782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984782) | success | 2026-12-24T15:53:21Z |
| ECC boundary discovery with spurious observations | [51618984726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984726) | success | 2026-12-24T15:53:21Z |
| ECC full-window boundary consensus audit | [51618984823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984823) | success | 2026-12-24T15:53:15Z |
| ECC missing boundary observations audit | [51618984763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984763) | success | 2026-12-24T15:53:18Z |
| ECC full-window consensus independent holdout | [51618984743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984743) | success | 2026-12-24T15:53:27Z |
| ECC math validation and experiments | [51618984737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984737) | success | 2026-12-24T16:08:58Z |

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

- JSON parse run=51705221129 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51705221129 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51705221129 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51705221129 name=ecc-trajectory-scale-audit-51705221129
- JSON parse run=51705221129 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51705221129 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51705221129 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51705221129 name=ecc-seven-piece-quantization-robustness-51705221129
- JSON parse run=51705221129 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51705221129 name=ecc-source-seven-piece-visualization-51705221129
- JSON parse run=51705217798 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51705217798 name=ecc-source-seven-piece-visualization-51705217798
- JSON parse run=51705217798 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51705217798 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51705217798 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51705217798 name=ecc-trajectory-scale-audit-51705217798
- JSON parse run=51702946329 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51702946329 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51702946329 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51702946329 name=ecc-seven-piece-quantization-robustness-51702946329
- JSON parse run=51702946329 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51702946329 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51702946329 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51702946329 name=ecc-trajectory-scale-audit-51702946329
- JSON parse run=51702946329 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51702946329 name=ecc-source-seven-piece-visualization-51702946329
- JSON parse run=51702332694 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51702332694 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51702332694 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51702332694 name=ecc-seven-piece-quantization-robustness-51702332694
