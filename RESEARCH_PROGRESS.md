# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 09:15 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**50**
- JSON 文件：**252**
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
| ECC boundary discovery with spurious observations | [51759889919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889919) | success | 2026-12-25T09:04:36Z |
| ECC affine segment distortion audit | [51759889914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889914) | success | 2026-12-25T09:04:41Z |
| ECC math validation and experiments | [51759889830](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889830) | in_progress | 2026-12-25T09:05:30Z |
| ECC full-window consensus independent holdout | [51759889941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889941) | success | 2026-12-25T09:05:30Z |
| ECC missing boundary observations audit | [51759889931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889931) | success | 2026-12-25T09:05:18Z |
| ECC full-window boundary consensus audit | [51759889869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889869) | success | 2026-12-25T09:05:20Z |
| ECC affine segment distortion audit | [51759863963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863963) | success | 2026-12-25T09:04:33Z |
| ECC full-window boundary consensus audit | [51759863858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863858) | success | 2026-12-25T09:04:33Z |
| ECC boundary discovery with spurious observations | [51759863938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863938) | success | 2026-12-25T09:04:35Z |
| ECC missing boundary observations audit | [51759863845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863845) | success | 2026-12-25T09:04:48Z |
| ECC full-window consensus independent holdout | [51759863824](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863824) | success | 2026-12-25T09:05:07Z |
| ECC math validation and experiments | [51759863804](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759863804) | in_progress | 2026-12-25T09:13:14Z |
| ECC math validation and experiments | [51759859261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859261) | in_progress | 2026-12-25T09:04:58Z |
| ECC full-window consensus independent holdout | [51759859368](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859368) | success | 2026-12-25T09:04:23Z |
| ECC boundary discovery with spurious observations | [51759859353](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859353) | success | 2026-12-25T09:04:15Z |
| ECC missing boundary observations audit | [51759859344](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859344) | success | 2026-12-25T09:04:16Z |
| ECC full-window boundary consensus audit | [51759859296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859296) | success | 2026-12-25T09:04:11Z |
| ECC affine segment distortion audit | [51759859363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759859363) | success | 2026-12-25T09:04:11Z |
| ECC missing boundary observations audit | [51759662583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662583) | success | 2026-12-25T09:02:46Z |
| ECC full-window consensus independent holdout | [51759662643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662643) | success | 2026-12-25T09:03:02Z |
| ECC full-window boundary consensus audit | [51759662533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662533) | success | 2026-12-25T09:02:49Z |
| ECC affine segment distortion audit | [51759662595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662595) | success | 2026-12-25T09:02:50Z |
| ECC boundary discovery with spurious observations | [51759662594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662594) | success | 2026-12-25T09:02:50Z |
| ECC math validation and experiments | [51759662633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759662633) | success | 2026-12-25T09:12:55Z |
| ECC affine segment distortion audit | [51759640345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640345) | success | 2026-12-25T09:02:25Z |
| ECC boundary discovery with spurious observations | [51759640324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640324) | success | 2026-12-25T09:02:29Z |
| ECC full-window boundary consensus audit | [51759640403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640403) | success | 2026-12-25T09:02:47Z |
| ECC missing boundary observations audit | [51759640449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640449) | success | 2026-12-25T09:02:48Z |
| ECC math validation and experiments | [51759640366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640366) | in_progress | 2026-12-25T09:03:05Z |
| ECC full-window consensus independent holdout | [51759640337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759640337) | success | 2026-12-25T09:02:50Z |
| ECC affine segment distortion audit | [51759635440](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635440) | success | 2026-12-25T09:02:23Z |
| ECC math validation and experiments | [51759635586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635586) | in_progress | 2026-12-25T09:02:21Z |
| ECC boundary discovery with spurious observations | [51759635527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635527) | success | 2026-12-25T09:02:28Z |
| ECC missing boundary observations audit | [51759635581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635581) | success | 2026-12-25T09:02:29Z |
| ECC full-window boundary consensus audit | [51759635533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635533) | success | 2026-12-25T09:02:27Z |
| ECC full-window consensus independent holdout | [51759635511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759635511) | success | 2026-12-25T09:02:40Z |
| ECC full-window boundary consensus audit | [51758925045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758925045) | success | 2026-12-25T08:56:48Z |
| ECC full-window consensus independent holdout | [51758925032](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758925032) | success | 2026-12-25T08:57:10Z |
| ECC missing boundary observations audit | [51758925021](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758925021) | success | 2026-12-25T08:56:54Z |
| ECC affine segment distortion audit | [51758925096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758925096) | success | 2026-12-25T08:56:53Z |
| ECC boundary discovery with spurious observations | [51758925052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758925052) | success | 2026-12-25T08:56:54Z |
| ECC math validation and experiments | [51758924961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758924961) | failure | 2026-12-25T09:08:43Z |
| ECC missing boundary observations audit | [51758340282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340282) | success | 2026-12-25T08:52:14Z |
| ECC boundary discovery with spurious observations | [51758340293](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340293) | success | 2026-12-25T08:52:10Z |
| ECC affine segment distortion audit | [51758340338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340338) | success | 2026-12-25T08:52:15Z |
| ECC full-window consensus independent holdout | [51758340334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340334) | success | 2026-12-25T08:52:27Z |
| ECC full-window boundary consensus audit | [51758340287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340287) | success | 2026-12-25T08:52:17Z |
| ECC math validation and experiments | [51758340332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51758340332) | success | 2026-12-25T09:08:12Z |
| ECC boundary discovery with spurious observations | [51757977936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977936) | success | 2026-12-25T08:49:39Z |
| ECC missing boundary observations audit | [51757977964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977964) | success | 2026-12-25T08:49:57Z |
| ECC full-window boundary consensus audit | [51757977969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977969) | success | 2026-12-25T08:50:06Z |
| ECC affine segment distortion audit | [51757977961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977961) | success | 2026-12-25T08:50:14Z |
| ECC full-window consensus independent holdout | [51757977938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977938) | success | 2026-12-25T08:50:26Z |
| ECC math validation and experiments | [51757977935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757977935) | success | 2026-12-25T09:00:01Z |
| ECC affine segment distortion audit | [51757970106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970106) | success | 2026-12-25T08:49:16Z |
| ECC full-window boundary consensus audit | [51757970055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51757970055) | success | 2026-12-25T08:49:34Z |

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

- JSON parse run=51759889830 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51759889830 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51759889830 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51759889830 name=ecc-trajectory-scale-audit-51759889830
- JSON parse run=51759889830 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51759889830 name=ecc-source-seven-piece-visualization-51759889830
- JSON parse run=51759863804 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51759863804 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51759863804 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51759863804 name=ecc-seven-piece-quantization-robustness-51759863804
- JSON parse run=51759863804 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51759863804 name=ecc-source-seven-piece-visualization-51759863804
- JSON parse run=51759863804 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51759863804 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51759863804 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51759863804 name=ecc-trajectory-scale-audit-51759863804
- JSON parse run=51759859261 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51759859261 name=ecc-source-seven-piece-visualization-51759859261
- JSON parse run=51759859261 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51759859261 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51759859261 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51759859261 name=ecc-seven-piece-quantization-robustness-51759859261
- JSON parse run=51759859261 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51759859261 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51759859261 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51759859261 name=ecc-trajectory-scale-audit-51759859261
- JSON parse run=51759662633 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51759662633 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51759662633 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51759662633 name=ecc-seven-piece-quantization-robustness-51759662633
