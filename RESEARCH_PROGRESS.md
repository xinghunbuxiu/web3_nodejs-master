# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 04:31 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**47**
- JSON 文件：**193**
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
| ECC affine segment distortion audit | [51896550365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550365) | success | 2026-12-26T04:26:35Z |
| ECC missing boundary observations audit | [51896550375](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550375) | success | 2026-12-26T04:26:36Z |
| ECC boundary discovery with spurious observations | [51896550381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550381) | success | 2026-12-26T04:26:37Z |
| ECC math validation and experiments | [51896550324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550324) | in_progress | 2026-12-26T04:26:30Z |
| ECC full-window boundary consensus audit | [51896550346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550346) | success | 2026-12-26T04:26:49Z |
| ECC full-window consensus independent holdout | [51896550338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550338) | success | 2026-12-26T04:26:49Z |
| ECC affine segment distortion audit | [51896423366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423366) | success | 2026-12-26T04:25:25Z |
| ECC missing boundary observations audit | [51896423381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423381) | success | 2026-12-26T04:25:36Z |
| ECC boundary discovery with spurious observations | [51896423428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423428) | success | 2026-12-26T04:25:31Z |
| ECC math validation and experiments | [51896423373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423373) | in_progress | 2026-12-26T04:25:15Z |
| ECC full-window boundary consensus audit | [51896423394](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423394) | success | 2026-12-26T04:25:40Z |
| ECC full-window consensus independent holdout | [51896423378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423378) | success | 2026-12-26T04:25:41Z |
| ECC math validation and experiments | [51896204386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204386) | in_progress | 2026-12-26T04:23:09Z |
| ECC boundary discovery with spurious observations | [51896204396](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204396) | success | 2026-12-26T04:23:25Z |
| ECC full-window boundary consensus audit | [51896204564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204564) | success | 2026-12-26T04:23:23Z |
| ECC affine segment distortion audit | [51896204385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204385) | success | 2026-12-26T04:23:38Z |
| ECC full-window consensus independent holdout | [51896204329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204329) | success | 2026-12-26T04:23:33Z |
| ECC missing boundary observations audit | [51896204371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896204371) | success | 2026-12-26T04:23:35Z |
| ECC math validation and experiments | [51895769382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769382) | in_progress | 2026-12-26T04:19:09Z |
| ECC affine segment distortion audit | [51895769469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769469) | success | 2026-12-26T04:19:17Z |
| ECC missing boundary observations audit | [51895769418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769418) | success | 2026-12-26T04:19:18Z |
| ECC boundary discovery with spurious observations | [51895769496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769496) | success | 2026-12-26T04:19:16Z |
| ECC full-window boundary consensus audit | [51895769417](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769417) | success | 2026-12-26T04:19:18Z |
| ECC full-window consensus independent holdout | [51895769472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895769472) | success | 2026-12-26T04:19:26Z |
| ECC full-window boundary consensus audit | [51895543236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543236) | success | 2026-12-26T04:17:14Z |
| ECC missing boundary observations audit | [51895543260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543260) | success | 2026-12-26T04:17:18Z |
| ECC affine segment distortion audit | [51895543297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543297) | success | 2026-12-26T04:17:04Z |
| ECC math validation and experiments | [51895543245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543245) | in_progress | 2026-12-26T04:17:05Z |
| ECC boundary discovery with spurious observations | [51895543238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543238) | success | 2026-12-26T04:17:08Z |
| ECC full-window consensus independent holdout | [51895543340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895543340) | success | 2026-12-26T04:17:13Z |
| ECC missing boundary observations audit | [51895424737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424737) | success | 2026-12-26T04:16:09Z |
| ECC affine segment distortion audit | [51895424260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424260) | success | 2026-12-26T04:16:08Z |
| ECC full-window boundary consensus audit | [51895424282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424282) | success | 2026-12-26T04:16:01Z |
| ECC boundary discovery with spurious observations | [51895424299](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424299) | success | 2026-12-26T04:16:01Z |
| ECC full-window consensus independent holdout | [51895424254](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424254) | success | 2026-12-26T04:16:02Z |
| ECC math validation and experiments | [51895424283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895424283) | success | 2026-12-26T04:27:43Z |
| ECC boundary discovery with spurious observations | [51895355427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355427) | success | 2026-12-26T04:15:25Z |
| ECC full-window boundary consensus audit | [51895355399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355399) | success | 2026-12-26T04:15:39Z |
| ECC affine segment distortion audit | [51895355422](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355422) | success | 2026-12-26T04:15:26Z |
| ECC missing boundary observations audit | [51895355406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355406) | success | 2026-12-26T04:15:29Z |
| ECC full-window consensus independent holdout | [51895355409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355409) | success | 2026-12-26T04:15:30Z |
| ECC math validation and experiments | [51895355502](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51895355502) | in_progress | 2026-12-26T04:29:56Z |
| ECC affine segment distortion audit | [51894313697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313697) | success | 2026-12-26T04:05:33Z |
| ECC full-window boundary consensus audit | [51894313675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313675) | success | 2026-12-26T04:05:34Z |
| ECC boundary discovery with spurious observations | [51894313641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313641) | success | 2026-12-26T04:05:41Z |
| ECC full-window consensus independent holdout | [51894313626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313626) | success | 2026-12-26T04:05:39Z |
| ECC missing boundary observations audit | [51894313672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313672) | success | 2026-12-26T04:05:45Z |
| ECC math validation and experiments | [51894313653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313653) | success | 2026-12-26T04:17:28Z |
| ECC affine segment distortion audit | [51894266592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266592) | success | 2026-12-26T04:05:02Z |
| ECC boundary discovery with spurious observations | [51894266595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266595) | success | 2026-12-26T04:05:03Z |
| ECC missing boundary observations audit | [51894266643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266643) | success | 2026-12-26T04:05:01Z |
| ECC full-window consensus independent holdout | [51894266589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266589) | success | 2026-12-26T04:05:12Z |
| ECC full-window boundary consensus audit | [51894266619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266619) | success | 2026-12-26T04:05:07Z |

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

- JSON parse run=51896550324 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51896550324 name=ecc-source-seven-piece-visualization-51896550324
- JSON parse run=51896423373 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51896423373 name=ecc-source-seven-piece-visualization-51896423373
- JSON parse run=51896204386 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51896204386 name=ecc-source-seven-piece-visualization-51896204386
- JSON parse run=51895769382 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51895769382 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51895769382 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51895769382 name=ecc-trajectory-scale-audit-51895769382
- JSON parse run=51895769382 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51895769382 name=ecc-source-seven-piece-visualization-51895769382
- JSON parse run=51895543245 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51895543245 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51895543245 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51895543245 name=ecc-seven-piece-quantization-robustness-51895543245
- JSON parse run=51895543245 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51895543245 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51895543245 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51895543245 name=ecc-trajectory-scale-audit-51895543245
- JSON parse run=51895543245 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51895543245 name=ecc-source-seven-piece-visualization-51895543245
- JSON parse run=51895424283 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51895424283 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51895424283 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51895424283 name=ecc-seven-piece-quantization-robustness-51895424283
- JSON parse run=51895424283 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51895424283 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51895424283 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51895424283 name=ecc-trajectory-scale-audit-51895424283
