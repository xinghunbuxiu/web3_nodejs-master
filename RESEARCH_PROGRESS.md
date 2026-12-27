# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 09:02 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**106**
- 原始记录：**27521**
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
| ECC missing boundary observations audit | [52084348425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348425) | success | 2026-12-27T08:55:40Z |
| ECC affine segment distortion audit | [52084348416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348416) | success | 2026-12-27T08:55:42Z |
| ECC full-window boundary consensus audit | [52084348427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348427) | success | 2026-12-27T08:56:05Z |
| ECC boundary discovery with spurious observations | [52084348406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348406) | success | 2026-12-27T08:56:10Z |
| ECC full-window consensus independent holdout | [52084348413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348413) | success | 2026-12-27T08:56:35Z |
| ECC math validation and experiments | [52084348476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084348476) | in_progress | 2026-12-27T08:57:43Z |
| ECC affine segment distortion audit | [52084308843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308843) | success | 2026-12-27T08:55:19Z |
| ECC missing boundary observations audit | [52084308833](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308833) | success | 2026-12-27T08:55:21Z |
| ECC full-window boundary consensus audit | [52084308881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308881) | success | 2026-12-27T08:55:25Z |
| ECC boundary discovery with spurious observations | [52084308788](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308788) | success | 2026-12-27T08:55:51Z |
| ECC math validation and experiments | [52084308806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308806) | in_progress | 2026-12-27T08:57:04Z |
| ECC full-window consensus independent holdout | [52084308804](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084308804) | success | 2026-12-27T08:56:33Z |
| ECC full-window boundary consensus audit | [52084303461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303461) | success | 2026-12-27T08:54:53Z |
| ECC boundary discovery with spurious observations | [52084303486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303486) | success | 2026-12-27T08:55:18Z |
| ECC affine segment distortion audit | [52084303471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303471) | success | 2026-12-27T08:55:09Z |
| ECC missing boundary observations audit | [52084303464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303464) | success | 2026-12-27T08:55:09Z |
| ECC full-window consensus independent holdout | [52084303452](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303452) | success | 2026-12-27T08:55:26Z |
| ECC math validation and experiments | [52084303442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084303442) | in_progress | 2026-12-27T08:56:34Z |
| ECC boundary discovery with spurious observations | [52084007514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007514) | success | 2026-12-27T08:52:15Z |
| ECC full-window consensus independent holdout | [52084007552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007552) | success | 2026-12-27T08:52:42Z |
| ECC affine segment distortion audit | [52084007528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007528) | success | 2026-12-27T08:53:11Z |
| ECC missing boundary observations audit | [52084007590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007590) | success | 2026-12-27T08:53:13Z |
| ECC full-window boundary consensus audit | [52084007545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007545) | success | 2026-12-27T08:53:06Z |
| ECC math validation and experiments | [52084007555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084007555) | in_progress | 2026-12-27T08:55:46Z |
| ECC boundary discovery with spurious observations | [52084002861](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002861) | success | 2026-12-27T08:52:15Z |
| ECC affine segment distortion audit | [52084002858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002858) | success | 2026-12-27T08:52:56Z |
| ECC full-window consensus independent holdout | [52084002889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002889) | success | 2026-12-27T08:52:34Z |
| ECC missing boundary observations audit | [52084002939](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002939) | success | 2026-12-27T08:52:39Z |
| ECC full-window boundary consensus audit | [52084002859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002859) | success | 2026-12-27T08:52:40Z |
| ECC math validation and experiments | [52084002841](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52084002841) | in_progress | 2026-12-27T08:54:18Z |
| ECC affine segment distortion audit | [52083973870](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973870) | success | 2026-12-27T08:52:00Z |
| ECC boundary discovery with spurious observations | [52083973837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973837) | success | 2026-12-27T08:52:23Z |
| ECC missing boundary observations audit | [52083973826](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973826) | success | 2026-12-27T08:51:53Z |
| ECC full-window consensus independent holdout | [52083973875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973875) | success | 2026-12-27T08:52:10Z |
| ECC full-window boundary consensus audit | [52083973901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973901) | success | 2026-12-27T08:52:20Z |
| ECC math validation and experiments | [52083973872](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083973872) | in_progress | 2026-12-27T08:53:44Z |
| ECC affine segment distortion audit | [52083961458](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961458) | success | 2026-12-27T08:51:37Z |
| ECC boundary discovery with spurious observations | [52083961365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961365) | success | 2026-12-27T08:51:34Z |
| ECC full-window boundary consensus audit | [52083961451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961451) | success | 2026-12-27T08:52:05Z |
| ECC full-window consensus independent holdout | [52083961402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961402) | success | 2026-12-27T08:52:11Z |
| ECC missing boundary observations audit | [52083961436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961436) | success | 2026-12-27T08:51:45Z |
| ECC math validation and experiments | [52083961367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083961367) | in_progress | 2026-12-27T08:53:25Z |
| ECC affine segment distortion audit | [52083928799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928799) | success | 2026-12-27T08:51:15Z |
| ECC boundary discovery with spurious observations | [52083928791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928791) | success | 2026-12-27T08:51:15Z |
| ECC missing boundary observations audit | [52083928787](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928787) | success | 2026-12-27T08:51:26Z |
| ECC full-window consensus independent holdout | [52083928789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928789) | success | 2026-12-27T08:51:23Z |
| ECC full-window boundary consensus audit | [52083928821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928821) | success | 2026-12-27T08:51:43Z |
| ECC math validation and experiments | [52083928831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52083928831) | in_progress | 2026-12-27T08:53:04Z |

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

- JSON parse run=52084348476 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52084348476 name=ecc-source-seven-piece-visualization-52084348476
- JSON parse run=52084308806 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52084308806 name=ecc-source-seven-piece-visualization-52084308806
- JSON parse run=52084303442 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52084303442 name=ecc-source-seven-piece-visualization-52084303442
- JSON parse run=52084007555 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52084007555 name=ecc-source-seven-piece-visualization-52084007555
- JSON parse run=52084002841 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52084002841 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52084002841 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52084002841 name=ecc-trajectory-scale-audit-52084002841
- JSON parse run=52084002841 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52084002841 name=ecc-source-seven-piece-visualization-52084002841
- JSON parse run=52083973872 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52083973872 name=ecc-source-seven-piece-visualization-52083973872
- JSON parse run=52083961367 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52083961367 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52083961367 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52083961367 name=ecc-trajectory-scale-audit-52083961367
- JSON parse run=52083961367 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52083961367 name=ecc-source-seven-piece-visualization-52083961367
- JSON parse run=52083928831 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52083928831 name=ecc-source-seven-piece-visualization-52083928831
