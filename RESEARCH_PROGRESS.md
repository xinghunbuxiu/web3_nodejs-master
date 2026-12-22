# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 15:09 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**219**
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
| ECC affine segment distortion audit | [51090253287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253287) | success | 2026-12-22T15:04:29Z |
| ECC boundary discovery with spurious observations | [51090253010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253010) | success | 2026-12-22T15:04:26Z |
| ECC missing boundary observations audit | [51090253041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253041) | success | 2026-12-22T15:04:53Z |
| ECC full-window consensus independent holdout | [51090253044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253044) | success | 2026-12-22T15:04:55Z |
| ECC full-window boundary consensus audit | [51090253098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253098) | success | 2026-12-22T15:05:04Z |
| ECC math validation and experiments | [51090252995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090252995) | in_progress | 2026-12-22T15:05:47Z |
| ECC boundary discovery with spurious observations | [51090226657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226657) | success | 2026-12-22T15:03:56Z |
| ECC affine segment distortion audit | [51090226507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226507) | success | 2026-12-22T15:04:09Z |
| ECC full-window consensus independent holdout | [51090226419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226419) | success | 2026-12-22T15:04:10Z |
| ECC full-window boundary consensus audit | [51090226681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226681) | success | 2026-12-22T15:04:36Z |
| ECC missing boundary observations audit | [51090226274](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226274) | success | 2026-12-22T15:04:32Z |
| ECC math validation and experiments | [51090226618](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226618) | in_progress | 2026-12-22T15:05:36Z |
| ECC math validation and experiments | [51090202257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090202257) | in_progress | 2026-12-22T15:05:11Z |
| ECC full-window consensus independent holdout | [51090200930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090200930) | success | 2026-12-22T15:03:55Z |
| ECC missing boundary observations audit | [51090201058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201058) | success | 2026-12-22T15:04:12Z |
| ECC boundary discovery with spurious observations | [51090201155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201155) | success | 2026-12-22T15:03:51Z |
| ECC affine segment distortion audit | [51090200898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090200898) | success | 2026-12-22T15:04:04Z |
| ECC full-window boundary consensus audit | [51090201129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201129) | success | 2026-12-22T15:04:40Z |
| ECC boundary discovery with spurious observations | [51089788900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788900) | success | 2026-12-22T15:01:59Z |
| ECC affine segment distortion audit | [51089788979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788979) | success | 2026-12-22T15:02:01Z |
| ECC full-window boundary consensus audit | [51089789262](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789262) | success | 2026-12-22T15:02:06Z |
| ECC full-window consensus independent holdout | [51089788940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788940) | success | 2026-12-22T15:02:29Z |
| ECC missing boundary observations audit | [51089789508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789508) | success | 2026-12-22T15:02:43Z |
| ECC math validation and experiments | [51089789232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789232) | in_progress | 2026-12-22T15:04:36Z |
| ECC math validation and experiments | [51088667593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667593) | in_progress | 2026-12-22T15:02:47Z |
| ECC full-window boundary consensus audit | [51088667550](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667550) | success | 2026-12-22T14:56:44Z |
| ECC affine segment distortion audit | [51088667559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667559) | success | 2026-12-22T14:56:45Z |
| ECC full-window consensus independent holdout | [51088667607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667607) | success | 2026-12-22T14:57:13Z |
| ECC boundary discovery with spurious observations | [51088667640](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667640) | success | 2026-12-22T14:57:07Z |
| ECC missing boundary observations audit | [51088667595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51088667595) | success | 2026-12-22T14:57:25Z |
| ECC missing boundary observations audit | [51087930037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930037) | success | 2026-12-22T14:54:40Z |
| ECC affine segment distortion audit | [51087930041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930041) | success | 2026-12-22T14:54:50Z |
| ECC boundary discovery with spurious observations | [51087930068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930068) | success | 2026-12-22T14:55:05Z |
| ECC full-window boundary consensus audit | [51087930042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930042) | success | 2026-12-22T14:55:06Z |
| ECC full-window consensus independent holdout | [51087930047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930047) | success | 2026-12-22T14:54:50Z |
| ECC math validation and experiments | [51087930018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087930018) | in_progress | 2026-12-22T15:01:46Z |
| ECC missing boundary observations audit | [51087904094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904094) | success | 2026-12-22T14:54:40Z |
| ECC affine segment distortion audit | [51087904340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904340) | success | 2026-12-22T14:54:47Z |
| ECC boundary discovery with spurious observations | [51087904288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904288) | success | 2026-12-22T14:54:57Z |
| ECC full-window boundary consensus audit | [51087904286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904286) | success | 2026-12-22T14:55:11Z |
| ECC full-window consensus independent holdout | [51087904418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904418) | success | 2026-12-22T14:54:39Z |
| ECC math validation and experiments | [51087904123](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087904123) | queued | 2026-12-22T15:07:49Z |
| ECC missing boundary observations audit | [51087880188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880188) | success | 2026-12-22T14:54:10Z |
| ECC full-window consensus independent holdout | [51087880289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880289) | success | 2026-12-22T14:54:11Z |
| ECC affine segment distortion audit | [51087880192](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880192) | success | 2026-12-22T14:54:42Z |
| ECC boundary discovery with spurious observations | [51087880261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880261) | success | 2026-12-22T14:54:54Z |
| ECC full-window boundary consensus audit | [51087880201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880201) | success | 2026-12-22T14:55:06Z |
| ECC math validation and experiments | [51087880197](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087880197) | in_progress | 2026-12-22T15:07:48Z |
| ECC full-window consensus independent holdout | [51087833927](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833927) | success | 2026-12-22T14:53:17Z |
| ECC missing boundary observations audit | [51087833985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833985) | success | 2026-12-22T14:53:44Z |
| ECC affine segment distortion audit | [51087833977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833977) | success | 2026-12-22T14:54:33Z |
| ECC full-window boundary consensus audit | [51087833938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833938) | success | 2026-12-22T14:55:07Z |
| ECC boundary discovery with spurious observations | [51087833890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833890) | success | 2026-12-22T14:54:52Z |
| ECC math validation and experiments | [51087833867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087833867) | in_progress | 2026-12-22T15:05:58Z |
| ECC boundary discovery with spurious observations | [51087824426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824426) | success | 2026-12-22T14:54:05Z |
| ECC full-window consensus independent holdout | [51087824590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824590) | success | 2026-12-22T14:53:10Z |
| ECC missing boundary observations audit | [51087824238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824238) | success | 2026-12-22T14:53:30Z |
| ECC affine segment distortion audit | [51087824352](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824352) | success | 2026-12-22T14:54:03Z |
| ECC full-window boundary consensus audit | [51087824328](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824328) | success | 2026-12-22T14:54:52Z |
| ECC math validation and experiments | [51087824296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51087824296) | in_progress | 2026-12-22T15:05:49Z |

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

- JSON parse run=51090252995 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51090252995 name=ecc-source-seven-piece-visualization-51090252995
- JSON parse run=51090226618 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51090226618 name=ecc-source-seven-piece-visualization-51090226618
- JSON parse run=51090202257 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51090202257 name=ecc-source-seven-piece-visualization-51090202257
- JSON parse run=51089789232 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51089789232 name=ecc-source-seven-piece-visualization-51089789232
- JSON parse run=51088667593 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51088667593 name=ecc-source-seven-piece-visualization-51088667593
- Download artifact run=51087930018 ecc-seven-piece-blind-boundary-noise-51087930018: error downloading ecc-seven-piece-blind-boundary-noise-51087930018: HTTP 404: Not Found (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/artifacts/17560961121/zip)
- JSON parse run=51087930018 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51087930018 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51087930018 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51087930018 name=ecc-trajectory-scale-audit-51087930018
- JSON parse run=51087930018 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51087930018 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51087930018 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51087930018 name=ecc-seven-piece-quantization-robustness-51087930018
- JSON parse run=51087930018 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51087930018 name=ecc-source-seven-piece-visualization-51087930018
- JSON parse run=51087904123 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51087904123 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51087904123 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51087904123 name=ecc-seven-piece-quantization-robustness-51087904123
- JSON parse run=51087904123 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51087904123 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51087904123 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51087904123 name=ecc-trajectory-scale-audit-51087904123
- JSON parse run=51087904123 summary.json: Extra data: line 113 column 2 (char 2069)
