# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 04:34 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**52**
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
| ECC math validation and experiments | [51724308080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308080) | in_progress | 2026-12-25T04:26:17Z |
| ECC missing boundary observations audit | [51724308067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308067) | success | 2026-12-25T04:26:29Z |
| ECC affine segment distortion audit | [51724308087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308087) | success | 2026-12-25T04:26:27Z |
| ECC full-window consensus independent holdout | [51724308058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308058) | success | 2026-12-25T04:26:35Z |
| ECC boundary discovery with spurious observations | [51724308094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308094) | success | 2026-12-25T04:26:36Z |
| ECC full-window boundary consensus audit | [51724308088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308088) | success | 2026-12-25T04:26:38Z |
| ECC full-window boundary consensus audit | [51723232990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232990) | success | 2026-12-25T04:17:47Z |
| ECC boundary discovery with spurious observations | [51723233031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723233031) | success | 2026-12-25T04:17:47Z |
| ECC affine segment distortion audit | [51723232961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232961) | success | 2026-12-25T04:17:43Z |
| ECC missing boundary observations audit | [51723232989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232989) | success | 2026-12-25T04:17:51Z |
| ECC full-window consensus independent holdout | [51723232987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232987) | success | 2026-12-25T04:17:51Z |
| ECC math validation and experiments | [51723232993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232993) | in_progress | 2026-12-25T04:32:21Z |
| ECC full-window consensus independent holdout | [51717979962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979962) | success | 2026-12-25T03:35:43Z |
| ECC missing boundary observations audit | [51717980116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717980116) | success | 2026-12-25T03:35:35Z |
| ECC full-window boundary consensus audit | [51717979961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979961) | success | 2026-12-25T03:35:37Z |
| ECC math validation and experiments | [51717979917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979917) | success | 2026-12-25T03:48:11Z |
| ECC affine segment distortion audit | [51717979874](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979874) | success | 2026-12-25T03:35:14Z |
| ECC boundary discovery with spurious observations | [51717979879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979879) | success | 2026-12-25T03:35:35Z |
| ECC affine segment distortion audit | [51717973031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973031) | success | 2026-12-25T03:35:14Z |
| ECC boundary discovery with spurious observations | [51717972989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972989) | success | 2026-12-25T03:35:15Z |
| ECC missing boundary observations audit | [51717972994](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972994) | success | 2026-12-25T03:35:15Z |
| ECC full-window boundary consensus audit | [51717973010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973010) | success | 2026-12-25T03:35:13Z |
| ECC full-window consensus independent holdout | [51717973086](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973086) | success | 2026-12-25T03:35:34Z |
| ECC math validation and experiments | [51717972986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972986) | success | 2026-12-25T03:46:40Z |
| ECC math validation and experiments | [51714183929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714183929) | failure | 2026-12-25T03:17:23Z |
| ECC affine segment distortion audit | [51714184081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184081) | success | 2026-12-25T03:05:51Z |
| ECC full-window consensus independent holdout | [51714184052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184052) | success | 2026-12-25T03:06:00Z |
| ECC boundary discovery with spurious observations | [51714184011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184011) | success | 2026-12-25T03:05:57Z |
| ECC missing boundary observations audit | [51714184024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184024) | success | 2026-12-25T03:05:54Z |
| ECC full-window boundary consensus audit | [51714184051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184051) | success | 2026-12-25T03:05:34Z |
| ECC math validation and experiments | [51714178730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178730) | success | 2026-12-25T03:17:16Z |
| ECC full-window boundary consensus audit | [51714178828](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178828) | success | 2026-12-25T03:05:40Z |
| ECC missing boundary observations audit | [51714178795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178795) | success | 2026-12-25T03:05:43Z |
| ECC boundary discovery with spurious observations | [51714178852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178852) | success | 2026-12-25T03:05:39Z |
| ECC full-window consensus independent holdout | [51714178846](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178846) | success | 2026-12-25T03:05:46Z |
| ECC affine segment distortion audit | [51714178797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178797) | success | 2026-12-25T03:05:37Z |
| ECC missing boundary observations audit | [51709183122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709183122) | success | 2026-12-25T02:26:00Z |
| ECC full-window boundary consensus audit | [51709182994](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709182994) | success | 2026-12-25T02:26:02Z |
| ECC affine segment distortion audit | [51709182957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709182957) | success | 2026-12-25T02:26:03Z |
| ECC boundary discovery with spurious observations | [51709182932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709182932) | success | 2026-12-25T02:26:09Z |
| ECC full-window consensus independent holdout | [51709182944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709182944) | success | 2026-12-25T02:26:19Z |
| ECC math validation and experiments | [51709182930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51709182930) | success | 2026-12-25T02:38:20Z |
| ECC math validation and experiments | [51705221129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221129) | success | 2026-12-25T02:08:44Z |
| ECC missing boundary observations audit | [51705221193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221193) | success | 2026-12-25T01:55:06Z |
| ECC full-window consensus independent holdout | [51705221142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221142) | success | 2026-12-25T01:55:17Z |
| ECC full-window boundary consensus audit | [51705221198](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221198) | success | 2026-12-25T01:55:18Z |
| ECC affine segment distortion audit | [51705221242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221242) | success | 2026-12-25T01:55:23Z |
| ECC boundary discovery with spurious observations | [51705221200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705221200) | success | 2026-12-25T01:55:19Z |
| ECC math validation and experiments | [51705217798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217798) | success | 2026-12-25T02:12:22Z |
| ECC full-window boundary consensus audit | [51705217914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217914) | success | 2026-12-25T01:55:03Z |
| ECC affine segment distortion audit | [51705217803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217803) | success | 2026-12-25T01:55:07Z |
| ECC missing boundary observations audit | [51705217821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217821) | success | 2026-12-25T01:55:04Z |
| ECC boundary discovery with spurious observations | [51705217967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217967) | success | 2026-12-25T01:55:09Z |
| ECC full-window consensus independent holdout | [51705217779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51705217779) | success | 2026-12-25T01:55:18Z |
| ECC boundary discovery with spurious observations | [51702946349](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51702946349) | success | 2026-12-25T01:37:01Z |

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

- JSON parse run=51724308080 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51724308080 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51724308080 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51724308080 name=ecc-trajectory-scale-audit-51724308080
- JSON parse run=51724308080 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51724308080 name=ecc-source-seven-piece-visualization-51724308080
- JSON parse run=51723232993 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51723232993 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51723232993 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51723232993 name=ecc-trajectory-scale-audit-51723232993
- JSON parse run=51723232993 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51723232993 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51723232993 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51723232993 name=ecc-seven-piece-quantization-robustness-51723232993
- JSON parse run=51723232993 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51723232993 name=ecc-source-seven-piece-visualization-51723232993
- JSON parse run=51717979917 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51717979917 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51717979917 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51717979917 name=ecc-seven-piece-quantization-robustness-51717979917
- JSON parse run=51717979917 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51717979917 name=ecc-source-seven-piece-visualization-51717979917
- JSON parse run=51717979917 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51717979917 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51717979917 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51717979917 name=ecc-trajectory-scale-audit-51717979917
- JSON parse run=51717972986 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51717972986 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51717972986 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51717972986 name=ecc-seven-piece-quantization-robustness-51717972986
