# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 07:37 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**48**
- JSON 文件：**288**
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
| ECC affine segment distortion audit | [50999489511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489511) | success | 2026-12-22T07:23:04Z |
| ECC full-window boundary consensus audit | [50999489518](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489518) | success | 2026-12-22T07:23:21Z |
| ECC full-window consensus independent holdout | [50999489423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489423) | success | 2026-12-22T07:23:10Z |
| ECC missing boundary observations audit | [50999489517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489517) | success | 2026-12-22T07:23:05Z |
| ECC boundary discovery with spurious observations | [50999489455](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489455) | success | 2026-12-22T07:23:14Z |
| ECC math validation and experiments | [50999489498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489498) | success | 2026-12-22T07:34:24Z |
| ECC missing boundary observations audit | [50999373350](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373350) | success | 2026-12-22T07:22:29Z |
| ECC affine segment distortion audit | [50999373318](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373318) | success | 2026-12-22T07:22:36Z |
| ECC full-window boundary consensus audit | [50999373399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373399) | success | 2026-12-22T07:22:26Z |
| ECC boundary discovery with spurious observations | [50999373398](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373398) | success | 2026-12-22T07:22:38Z |
| ECC full-window consensus independent holdout | [50999373405](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373405) | success | 2026-12-22T07:22:30Z |
| ECC math validation and experiments | [50999373434](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373434) | in_progress | 2026-12-22T07:34:17Z |
| ECC full-window boundary consensus audit | [50999292833](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292833) | success | 2026-12-22T07:22:08Z |
| ECC full-window consensus independent holdout | [50999292775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292775) | success | 2026-12-22T07:22:05Z |
| ECC boundary discovery with spurious observations | [50999292730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292730) | success | 2026-12-22T07:22:25Z |
| ECC affine segment distortion audit | [50999292733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292733) | success | 2026-12-22T07:21:59Z |
| ECC missing boundary observations audit | [50999292750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292750) | success | 2026-12-22T07:22:17Z |
| ECC math validation and experiments | [50999292742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292742) | failure | 2026-12-22T07:34:58Z |
| ECC affine segment distortion audit | [50999232885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232885) | success | 2026-12-22T07:21:32Z |
| ECC full-window boundary consensus audit | [50999232660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232660) | success | 2026-12-22T07:22:00Z |
| ECC missing boundary observations audit | [50999232508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232508) | success | 2026-12-22T07:22:04Z |
| ECC full-window consensus independent holdout | [50999232490](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232490) | success | 2026-12-22T07:21:41Z |
| ECC boundary discovery with spurious observations | [50999232533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232533) | success | 2026-12-22T07:21:52Z |
| ECC math validation and experiments | [50999232506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999232506) | failure | 2026-12-22T07:35:00Z |
| ECC full-window boundary consensus audit | [50999203742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999203742) | success | 2026-12-22T07:21:28Z |
| ECC affine segment distortion audit | [50999204040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999204040) | success | 2026-12-22T07:21:29Z |
| ECC missing boundary observations audit | [50999203779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999203779) | success | 2026-12-22T07:21:35Z |
| ECC full-window consensus independent holdout | [50999203835](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999203835) | success | 2026-12-22T07:21:43Z |
| ECC boundary discovery with spurious observations | [50999203900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999203900) | success | 2026-12-22T07:21:59Z |
| ECC math validation and experiments | [50999203754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999203754) | in_progress | 2026-12-22T07:35:09Z |
| ECC math validation and experiments | [50999196856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196856) | success | 2026-12-22T07:30:50Z |
| ECC missing boundary observations audit | [50999196847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196847) | success | 2026-12-22T07:21:10Z |
| ECC boundary discovery with spurious observations | [50999196811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196811) | success | 2026-12-22T07:21:14Z |
| ECC full-window boundary consensus audit | [50999196821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196821) | success | 2026-12-22T07:21:14Z |
| ECC full-window consensus independent holdout | [50999196861](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196861) | success | 2026-12-22T07:21:18Z |
| ECC affine segment distortion audit | [50999196831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999196831) | success | 2026-12-22T07:21:11Z |
| ECC missing boundary observations audit | [50997876055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876055) | success | 2026-12-22T07:13:34Z |
| ECC boundary discovery with spurious observations | [50997876235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876235) | success | 2026-12-22T07:13:41Z |
| ECC full-window consensus independent holdout | [50997876234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876234) | success | 2026-12-22T07:13:56Z |
| ECC affine segment distortion audit | [50997876082](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876082) | success | 2026-12-22T07:13:43Z |
| ECC full-window boundary consensus audit | [50997876059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876059) | success | 2026-12-22T07:13:43Z |
| ECC math validation and experiments | [50997876232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997876232) | failure | 2026-12-22T07:24:39Z |
| ECC full-window boundary consensus audit | [50997865981](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997865981) | success | 2026-12-22T07:13:21Z |
| ECC missing boundary observations audit | [50997866100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866100) | success | 2026-12-22T07:13:25Z |
| ECC affine segment distortion audit | [50997866174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866174) | success | 2026-12-22T07:13:23Z |
| ECC full-window consensus independent holdout | [50997866019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866019) | success | 2026-12-22T07:13:32Z |
| ECC boundary discovery with spurious observations | [50997865963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997865963) | success | 2026-12-22T07:13:41Z |
| ECC math validation and experiments | [50997866163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997866163) | failure | 2026-12-22T07:25:18Z |
| ECC math validation and experiments | [50997307648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307648) | success | 2026-12-22T07:26:36Z |
| ECC missing boundary observations audit | [50997307737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307737) | success | 2026-12-22T07:10:12Z |
| ECC full-window boundary consensus audit | [50997307718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307718) | success | 2026-12-22T07:10:30Z |
| ECC boundary discovery with spurious observations | [50997307662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307662) | success | 2026-12-22T07:10:20Z |
| ECC affine segment distortion audit | [50997307616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307616) | success | 2026-12-22T07:10:19Z |
| ECC full-window consensus independent holdout | [50997307687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50997307687) | success | 2026-12-22T07:10:15Z |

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

- JSON parse run=50999489498 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50999489498 name=ecc-source-seven-piece-visualization-50999489498
- JSON parse run=50999489498 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50999489498 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50999489498 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50999489498 name=ecc-seven-piece-quantization-robustness-50999489498
- JSON parse run=50999489498 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50999489498 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50999489498 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50999489498 name=ecc-trajectory-scale-audit-50999489498
- JSON parse run=50999373434 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50999373434 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50999373434 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50999373434 name=ecc-trajectory-scale-audit-50999373434
- JSON parse run=50999373434 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50999373434 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50999373434 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50999373434 name=ecc-seven-piece-quantization-robustness-50999373434
- JSON parse run=50999373434 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50999373434 name=ecc-source-seven-piece-visualization-50999373434
- JSON parse run=50999292742 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50999292742 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50999292742 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50999292742 name=ecc-seven-piece-quantization-robustness-50999292742
- JSON parse run=50999292742 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50999292742 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50999292742 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50999292742 name=ecc-trajectory-scale-audit-50999292742
- JSON parse run=50999292742 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50999292742 name=ecc-source-seven-piece-visualization-50999292742
