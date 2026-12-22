# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 11:43 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**54**
- JSON 文件：**301**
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
| ECC full-window consensus independent holdout | [51047882513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882513) | success | 2026-12-22T11:39:10Z |
| ECC boundary discovery with spurious observations | [51047882427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882427) | success | 2026-12-22T11:39:02Z |
| ECC missing boundary observations audit | [51047882410](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882410) | success | 2026-12-22T11:39:05Z |
| ECC math validation and experiments | [51047882419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882419) | in_progress | 2026-12-22T11:39:03Z |
| ECC full-window boundary consensus audit | [51047882409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882409) | success | 2026-12-22T11:38:59Z |
| ECC affine segment distortion audit | [51047882411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51047882411) | success | 2026-12-22T11:39:00Z |
| ECC missing boundary observations audit | [51046221447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221447) | success | 2026-12-22T11:30:29Z |
| ECC full-window boundary consensus audit | [51046221582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221582) | success | 2026-12-22T11:30:28Z |
| ECC boundary discovery with spurious observations | [51046221484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221484) | success | 2026-12-22T11:30:30Z |
| ECC full-window consensus independent holdout | [51046221532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221532) | success | 2026-12-22T11:30:42Z |
| ECC affine segment distortion audit | [51046221315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221315) | success | 2026-12-22T11:30:24Z |
| ECC math validation and experiments | [51046221291](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046221291) | in_progress | 2026-12-22T11:40:46Z |
| ECC full-window boundary consensus audit | [51046160981](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046160981) | success | 2026-12-22T11:30:07Z |
| ECC boundary discovery with spurious observations | [51046161029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046161029) | success | 2026-12-22T11:30:15Z |
| ECC full-window consensus independent holdout | [51046161124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046161124) | success | 2026-12-22T11:30:18Z |
| ECC affine segment distortion audit | [51046160992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046160992) | success | 2026-12-22T11:30:11Z |
| ECC missing boundary observations audit | [51046160914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046160914) | success | 2026-12-22T11:30:11Z |
| ECC math validation and experiments | [51046161071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51046161071) | in_progress | 2026-12-22T11:40:23Z |
| ECC full-window consensus independent holdout | [51045849206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849206) | success | 2026-12-22T11:28:49Z |
| ECC full-window boundary consensus audit | [51045849335](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849335) | success | 2026-12-22T11:28:25Z |
| ECC boundary discovery with spurious observations | [51045849178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849178) | success | 2026-12-22T11:28:26Z |
| ECC missing boundary observations audit | [51045849236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849236) | success | 2026-12-22T11:28:30Z |
| ECC affine segment distortion audit | [51045849172](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849172) | success | 2026-12-22T11:28:31Z |
| ECC math validation and experiments | [51045849304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045849304) | in_progress | 2026-12-22T11:38:35Z |
| ECC missing boundary observations audit | [51045225304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225304) | success | 2026-12-22T11:25:26Z |
| ECC boundary discovery with spurious observations | [51045225353](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225353) | success | 2026-12-22T11:25:14Z |
| ECC full-window consensus independent holdout | [51045225315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225315) | success | 2026-12-22T11:25:26Z |
| ECC full-window boundary consensus audit | [51045225187](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225187) | success | 2026-12-22T11:25:26Z |
| ECC affine segment distortion audit | [51045225203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225203) | success | 2026-12-22T11:25:13Z |
| ECC math validation and experiments | [51045225231](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51045225231) | success | 2026-12-22T11:37:34Z |
| ECC full-window boundary consensus audit | [51044698150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044698150) | success | 2026-12-22T11:22:27Z |
| ECC affine segment distortion audit | [51044698083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044698083) | success | 2026-12-22T11:22:24Z |
| ECC missing boundary observations audit | [51044698406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044698406) | success | 2026-12-22T11:22:27Z |
| ECC boundary discovery with spurious observations | [51044697996](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044697996) | success | 2026-12-22T11:22:29Z |
| ECC full-window consensus independent holdout | [51044697972](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044697972) | success | 2026-12-22T11:22:42Z |
| ECC math validation and experiments | [51044698027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044698027) | success | 2026-12-22T11:32:23Z |
| ECC boundary discovery with spurious observations | [51044612779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612779) | success | 2026-12-22T11:22:06Z |
| ECC full-window consensus independent holdout | [51044612821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612821) | success | 2026-12-22T11:22:14Z |
| ECC affine segment distortion audit | [51044612773](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612773) | success | 2026-12-22T11:22:03Z |
| ECC full-window boundary consensus audit | [51044612783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612783) | success | 2026-12-22T11:22:05Z |
| ECC missing boundary observations audit | [51044612811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612811) | success | 2026-12-22T11:22:05Z |
| ECC math validation and experiments | [51044612770](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51044612770) | failure | 2026-12-22T11:39:32Z |
| ECC boundary discovery with spurious observations | [51043918078](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918078) | success | 2026-12-22T11:18:26Z |
| ECC affine segment distortion audit | [51043918070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918070) | success | 2026-12-22T11:18:30Z |
| ECC full-window boundary consensus audit | [51043918137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918137) | success | 2026-12-22T11:18:32Z |
| ECC missing boundary observations audit | [51043918096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918096) | success | 2026-12-22T11:18:32Z |
| ECC full-window consensus independent holdout | [51043918095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918095) | success | 2026-12-22T11:18:55Z |
| ECC math validation and experiments | [51043918290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51043918290) | success | 2026-12-22T11:30:48Z |
| ECC full-window boundary consensus audit | [51041881574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881574) | success | 2026-12-22T11:08:12Z |
| ECC missing boundary observations audit | [51041881615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881615) | success | 2026-12-22T11:08:05Z |
| ECC affine segment distortion audit | [51041881558](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881558) | success | 2026-12-22T11:08:05Z |
| ECC full-window consensus independent holdout | [51041881592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881592) | success | 2026-12-22T11:08:33Z |
| ECC boundary discovery with spurious observations | [51041881585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881585) | success | 2026-12-22T11:08:08Z |
| ECC math validation and experiments | [51041881686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51041881686) | success | 2026-12-22T11:20:37Z |
| ECC missing boundary observations audit | [51013172860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172860) | success | 2026-12-22T08:42:50Z |
| ECC math validation and experiments | [51013172802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172802) | failure | 2026-12-22T08:52:58Z |
| ECC full-window boundary consensus audit | [51013172819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172819) | success | 2026-12-22T08:42:25Z |
| ECC full-window consensus independent holdout | [51013172854](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172854) | success | 2026-12-22T08:42:34Z |
| ECC affine segment distortion audit | [51013173006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013173006) | success | 2026-12-22T08:42:04Z |
| ECC boundary discovery with spurious observations | [51013172869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172869) | success | 2026-12-22T08:41:43Z |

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

- JSON parse run=51047882419 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51047882419 name=ecc-source-seven-piece-visualization-51047882419
- JSON parse run=51046221291 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51046221291 name=ecc-source-seven-piece-visualization-51046221291
- JSON parse run=51046221291 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51046221291 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51046221291 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51046221291 name=ecc-seven-piece-quantization-robustness-51046221291
- JSON parse run=51046221291 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51046221291 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51046221291 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51046221291 name=ecc-trajectory-scale-audit-51046221291
- JSON parse run=51046161071 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51046161071 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51046161071 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51046161071 name=ecc-seven-piece-quantization-robustness-51046161071
- JSON parse run=51046161071 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51046161071 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51046161071 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51046161071 name=ecc-trajectory-scale-audit-51046161071
- JSON parse run=51046161071 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51046161071 name=ecc-source-seven-piece-visualization-51046161071
- JSON parse run=51045849304 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51045849304 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51045849304 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51045849304 name=ecc-seven-piece-quantization-robustness-51045849304
- JSON parse run=51045849304 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51045849304 name=ecc-source-seven-piece-visualization-51045849304
- JSON parse run=51045849304 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51045849304 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
