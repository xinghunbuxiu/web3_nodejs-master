# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 15:10 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**124**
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
| ECC math validation and experiments | [52126782615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782615) | in_progress | 2026-12-27T15:06:35Z |
| ECC affine segment distortion audit | [52126782591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782591) | success | 2026-12-27T15:02:30Z |
| ECC missing boundary observations audit | [52126782617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782617) | success | 2026-12-27T15:02:31Z |
| ECC full-window boundary consensus audit | [52126782631](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782631) | success | 2026-12-27T15:02:51Z |
| ECC full-window consensus independent holdout | [52126782597](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782597) | success | 2026-12-27T15:02:55Z |
| ECC boundary discovery with spurious observations | [52126782588](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126782588) | success | 2026-12-27T15:02:46Z |
| ECC math validation and experiments | [52126726774](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726774) | in_progress | 2026-12-27T15:05:44Z |
| ECC full-window consensus independent holdout | [52126726723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726723) | success | 2026-12-27T15:02:04Z |
| ECC missing boundary observations audit | [52126726832](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726832) | success | 2026-12-27T15:01:49Z |
| ECC affine segment distortion audit | [52126726730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726730) | success | 2026-12-27T15:01:43Z |
| ECC full-window boundary consensus audit | [52126726754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726754) | success | 2026-12-27T15:01:45Z |
| ECC boundary discovery with spurious observations | [52126726702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126726702) | success | 2026-12-27T15:01:42Z |
| ECC full-window boundary consensus audit | [52126719059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126719059) | success | 2026-12-27T15:00:54Z |
| ECC boundary discovery with spurious observations | [52126719179](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126719179) | success | 2026-12-27T15:01:22Z |
| ECC math validation and experiments | [52126719037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126719037) | in_progress | 2026-12-27T15:04:52Z |
| ECC missing boundary observations audit | [52126718984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126718984) | success | 2026-12-27T15:01:29Z |
| ECC affine segment distortion audit | [52126719133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126719133) | success | 2026-12-27T15:01:11Z |
| ECC full-window consensus independent holdout | [52126719219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126719219) | success | 2026-12-27T15:01:27Z |
| ECC full-window boundary consensus audit | [52126713095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713095) | success | 2026-12-27T15:01:10Z |
| ECC affine segment distortion audit | [52126713053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713053) | success | 2026-12-27T15:00:54Z |
| ECC boundary discovery with spurious observations | [52126713062](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713062) | success | 2026-12-27T15:00:58Z |
| ECC missing boundary observations audit | [52126713106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713106) | success | 2026-12-27T15:01:19Z |
| ECC full-window consensus independent holdout | [52126713098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713098) | success | 2026-12-27T15:01:19Z |
| ECC math validation and experiments | [52126713120](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126713120) | in_progress | 2026-12-27T15:04:19Z |
| ECC boundary discovery with spurious observations | [52126707563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707563) | success | 2026-12-27T15:00:57Z |
| ECC full-window boundary consensus audit | [52126707474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707474) | success | 2026-12-27T15:00:50Z |
| ECC affine segment distortion audit | [52126707505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707505) | success | 2026-12-27T15:00:45Z |
| ECC full-window consensus independent holdout | [52126707496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707496) | success | 2026-12-27T15:01:02Z |
| ECC missing boundary observations audit | [52126707373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707373) | success | 2026-12-27T15:01:17Z |
| ECC math validation and experiments | [52126707511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126707511) | in_progress | 2026-12-27T15:03:34Z |
| ECC full-window consensus independent holdout | [52126549183](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549183) | success | 2026-12-27T14:59:57Z |
| ECC missing boundary observations audit | [52126549191](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549191) | success | 2026-12-27T15:00:00Z |
| ECC full-window boundary consensus audit | [52126549422](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549422) | success | 2026-12-27T14:59:32Z |
| ECC boundary discovery with spurious observations | [52126549098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549098) | success | 2026-12-27T14:59:39Z |
| ECC affine segment distortion audit | [52126549388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549388) | success | 2026-12-27T14:59:49Z |
| ECC math validation and experiments | [52126549210](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126549210) | in_progress | 2026-12-27T15:02:53Z |
| ECC full-window boundary consensus audit | [52126507520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507520) | success | 2026-12-27T14:59:12Z |
| ECC boundary discovery with spurious observations | [52126507463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507463) | success | 2026-12-27T14:59:11Z |
| ECC affine segment distortion audit | [52126507518](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507518) | success | 2026-12-27T14:59:33Z |
| ECC full-window consensus independent holdout | [52126507489](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507489) | success | 2026-12-27T14:59:45Z |
| ECC missing boundary observations audit | [52126507467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507467) | success | 2026-12-27T14:59:49Z |
| ECC math validation and experiments | [52126507516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126507516) | in_progress | 2026-12-27T15:02:00Z |
| ECC affine segment distortion audit | [52126502689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502689) | success | 2026-12-27T14:59:31Z |
| ECC boundary discovery with spurious observations | [52126502725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502725) | success | 2026-12-27T14:59:14Z |
| ECC missing boundary observations audit | [52126502733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502733) | success | 2026-12-27T14:59:27Z |
| ECC full-window boundary consensus audit | [52126502704](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502704) | success | 2026-12-27T14:59:11Z |
| ECC full-window consensus independent holdout | [52126502710](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502710) | success | 2026-12-27T14:59:46Z |
| ECC math validation and experiments | [52126502774](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52126502774) | in_progress | 2026-12-27T15:09:17Z |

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

- JSON parse run=52126782615 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126782615 name=ecc-source-seven-piece-visualization-52126782615
- JSON parse run=52126726774 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126726774 name=ecc-source-seven-piece-visualization-52126726774
- JSON parse run=52126719037 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126719037 name=ecc-source-seven-piece-visualization-52126719037
- JSON parse run=52126713120 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126713120 name=ecc-source-seven-piece-visualization-52126713120
- JSON parse run=52126707511 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52126707511 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52126707511 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52126707511 name=ecc-trajectory-scale-audit-52126707511
- JSON parse run=52126707511 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126707511 name=ecc-source-seven-piece-visualization-52126707511
- JSON parse run=52126549210 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126549210 name=ecc-source-seven-piece-visualization-52126549210
- JSON parse run=52126507516 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52126507516 name=ecc-source-seven-piece-visualization-52126507516
- JSON parse run=52126502774 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52126502774 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52126502774 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52126502774 name=ecc-trajectory-scale-audit-52126502774
