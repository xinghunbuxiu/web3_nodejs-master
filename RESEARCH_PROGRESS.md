# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:38 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**112**
- 原始记录：**23521**
- 有效记录：**6552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1772 | 70.7% | 1.00 |
| 4 | 1924 | 91.6% | 1.00 |
| 5 | 1612 | 97.1% | 1.00 |
| 6 | 1244 | 98.2% | 1.00 |

- 总体 Top-1：**88.6%**（5802/6552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（4549/4780）
- 错误排名中 score margin 为 0：**669/750**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**4000**
- 接受：**2852**；拒绝：**1148**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2852/2852）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 992 | 644 | 100.0% |
| 4 | 1232 | 968 | 100.0% |
| 5 | 960 | 708 | 100.0% |
| 6 | 816 | 532 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51509915235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915235) | queued | 2026-12-24T04:32:29Z |
| ECC missing boundary observations audit | [51509915206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915206) | success | 2026-12-24T04:35:19Z |
| ECC boundary discovery with spurious observations | [51509915129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915129) | success | 2026-12-24T04:34:49Z |
| ECC full-window consensus independent holdout | [51509915173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915173) | success | 2026-12-24T04:34:38Z |
| ECC full-window boundary consensus audit | [51509915111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915111) | success | 2026-12-24T04:34:55Z |
| ECC affine segment distortion audit | [51509915150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915150) | success | 2026-12-24T04:34:25Z |
| ECC math validation and experiments | [51509891985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891985) | queued | 2026-12-24T04:32:20Z |
| ECC boundary discovery with spurious observations | [51509891967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891967) | success | 2026-12-24T04:33:55Z |
| ECC full-window consensus independent holdout | [51509892038](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892038) | success | 2026-12-24T04:34:06Z |
| ECC full-window boundary consensus audit | [51509891974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891974) | success | 2026-12-24T04:34:04Z |
| ECC affine segment distortion audit | [51509891966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891966) | success | 2026-12-24T04:34:02Z |
| ECC missing boundary observations audit | [51509892118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892118) | success | 2026-12-24T04:34:57Z |
| ECC math validation and experiments | [51509887313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887313) | queued | 2026-12-24T04:32:18Z |
| ECC full-window boundary consensus audit | [51509887308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887308) | success | 2026-12-24T04:33:06Z |
| ECC boundary discovery with spurious observations | [51509887346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887346) | success | 2026-12-24T04:33:53Z |
| ECC full-window consensus independent holdout | [51509887334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887334) | success | 2026-12-24T04:33:39Z |
| ECC missing boundary observations audit | [51509887388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887388) | success | 2026-12-24T04:33:37Z |
| ECC affine segment distortion audit | [51509887264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887264) | success | 2026-12-24T04:33:14Z |
| ECC math validation and experiments | [51509734816](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734816) | queued | 2026-12-24T04:31:15Z |
| ECC boundary discovery with spurious observations | [51509734759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734759) | success | 2026-12-24T04:32:06Z |
| ECC full-window boundary consensus audit | [51509734806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734806) | success | 2026-12-24T04:32:01Z |
| ECC affine segment distortion audit | [51509734719](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734719) | success | 2026-12-24T04:32:06Z |
| ECC missing boundary observations audit | [51509734801](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734801) | success | 2026-12-24T04:32:17Z |
| ECC full-window consensus independent holdout | [51509734802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734802) | success | 2026-12-24T04:32:25Z |
| ECC boundary discovery with spurious observations | [51509675237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675237) | success | 2026-12-24T04:31:29Z |
| ECC math validation and experiments | [51509675109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675109) | queued | 2026-12-24T04:30:52Z |
| ECC missing boundary observations audit | [51509675324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675324) | success | 2026-12-24T04:31:53Z |
| ECC full-window boundary consensus audit | [51509675098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675098) | success | 2026-12-24T04:31:33Z |
| ECC affine segment distortion audit | [51509675219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675219) | success | 2026-12-24T04:32:03Z |
| ECC full-window consensus independent holdout | [51509675313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675313) | success | 2026-12-24T04:32:08Z |
| ECC full-window boundary consensus audit | [51509451418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451418) | success | 2026-12-24T04:30:20Z |
| ECC affine segment distortion audit | [51509451378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451378) | success | 2026-12-24T04:30:21Z |
| ECC full-window consensus independent holdout | [51509451399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451399) | success | 2026-12-24T04:30:10Z |
| ECC boundary discovery with spurious observations | [51509451351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451351) | success | 2026-12-24T04:29:49Z |
| ECC math validation and experiments | [51509451357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451357) | queued | 2026-12-24T04:29:22Z |
| ECC missing boundary observations audit | [51509451386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451386) | success | 2026-12-24T04:30:46Z |
| ECC missing boundary observations audit | [51509401325](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401325) | success | 2026-12-24T04:30:42Z |
| ECC full-window boundary consensus audit | [51509401300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401300) | success | 2026-12-24T04:30:12Z |
| ECC boundary discovery with spurious observations | [51509401289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401289) | success | 2026-12-24T04:29:31Z |
| ECC full-window consensus independent holdout | [51509401282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401282) | success | 2026-12-24T04:29:51Z |
| ECC affine segment distortion audit | [51509401371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401371) | success | 2026-12-24T04:30:01Z |
| ECC math validation and experiments | [51509401319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401319) | in_progress | 2026-12-24T04:37:00Z |
| ECC missing boundary observations audit | [51509191004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191004) | success | 2026-12-24T04:28:52Z |
| ECC full-window consensus independent holdout | [51509190968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190968) | success | 2026-12-24T04:28:44Z |
| ECC affine segment distortion audit | [51509191012](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191012) | success | 2026-12-24T04:28:38Z |
| ECC math validation and experiments | [51509190978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190978) | in_progress | 2026-12-24T04:36:40Z |
| ECC boundary discovery with spurious observations | [51509190916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190916) | success | 2026-12-24T04:28:24Z |
| ECC full-window boundary consensus audit | [51509190931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190931) | success | 2026-12-24T04:29:01Z |
| ECC missing boundary observations audit | [51509136845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136845) | success | 2026-12-24T04:27:29Z |
| ECC affine segment distortion audit | [51509136904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136904) | success | 2026-12-24T04:28:04Z |
| ECC boundary discovery with spurious observations | [51509136933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136933) | success | 2026-12-24T04:28:06Z |
| ECC full-window consensus independent holdout | [51509136829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136829) | success | 2026-12-24T04:28:45Z |
| ECC full-window boundary consensus audit | [51509136873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136873) | success | 2026-12-24T04:28:45Z |
| ECC math validation and experiments | [51509136885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136885) | in_progress | 2026-12-24T04:35:53Z |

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

- JSON parse run=51509675109 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509675109 name=ecc-source-seven-piece-visualization-51509675109
- JSON parse run=51509451357 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509451357 name=ecc-source-seven-piece-visualization-51509451357
- JSON parse run=51509401319 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509401319 name=ecc-source-seven-piece-visualization-51509401319
- JSON parse run=51509190978 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509190978 name=ecc-source-seven-piece-visualization-51509190978
- JSON parse run=51509136885 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509136885 name=ecc-source-seven-piece-visualization-51509136885
