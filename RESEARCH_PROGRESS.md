# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 08:23 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**48**
- JSON 文件：**210**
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
| ECC full-window boundary consensus audit | [51009568750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568750) | success | 2026-12-22T08:21:47Z |
| ECC missing boundary observations audit | [51009568758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568758) | success | 2026-12-22T08:22:00Z |
| ECC affine segment distortion audit | [51009568755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568755) | success | 2026-12-22T08:22:05Z |
| ECC boundary discovery with spurious observations | [51009568846](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568846) | success | 2026-12-22T08:22:05Z |
| ECC full-window consensus independent holdout | [51009568792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568792) | success | 2026-12-22T08:22:05Z |
| ECC math validation and experiments | [51009568706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568706) | in_progress | 2026-12-22T08:22:10Z |
| ECC full-window consensus independent holdout | [51009527829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009527829) | success | 2026-12-22T08:21:40Z |
| ECC full-window boundary consensus audit | [51009527963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009527963) | success | 2026-12-22T08:21:40Z |
| ECC affine segment distortion audit | [51009528044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009528044) | success | 2026-12-22T08:21:59Z |
| ECC boundary discovery with spurious observations | [51009527910](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009527910) | success | 2026-12-22T08:21:45Z |
| ECC missing boundary observations audit | [51009527902](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009527902) | success | 2026-12-22T08:21:41Z |
| ECC math validation and experiments | [51009527893](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009527893) | in_progress | 2026-12-22T08:22:11Z |
| ECC full-window consensus independent holdout | [51009518034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009518034) | success | 2026-12-22T08:21:26Z |
| ECC missing boundary observations audit | [51009517977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009517977) | success | 2026-12-22T08:21:21Z |
| ECC math validation and experiments | [51009517905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009517905) | in_progress | 2026-12-22T08:21:09Z |
| ECC boundary discovery with spurious observations | [51009518044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009518044) | success | 2026-12-22T08:21:23Z |
| ECC full-window boundary consensus audit | [51009517943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009517943) | success | 2026-12-22T08:21:24Z |
| ECC affine segment distortion audit | [51009518107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009518107) | success | 2026-12-22T08:21:32Z |
| ECC full-window boundary consensus audit | [51007325544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325544) | success | 2026-12-22T08:10:56Z |
| ECC full-window consensus independent holdout | [51007325796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325796) | success | 2026-12-22T08:10:46Z |
| ECC affine segment distortion audit | [51007325604](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325604) | success | 2026-12-22T08:09:15Z |
| ECC missing boundary observations audit | [51007325563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325563) | success | 2026-12-22T08:09:42Z |
| ECC boundary discovery with spurious observations | [51007325642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325642) | success | 2026-12-22T08:09:45Z |
| ECC math validation and experiments | [51007325651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325651) | in_progress | 2026-12-22T08:22:20Z |
| ECC affine segment distortion audit | [51007254397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254397) | success | 2026-12-22T08:09:06Z |
| ECC boundary discovery with spurious observations | [51007254462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254462) | success | 2026-12-22T08:09:22Z |
| ECC full-window consensus independent holdout | [51007254360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254360) | success | 2026-12-22T08:10:00Z |
| ECC full-window boundary consensus audit | [51007254278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254278) | success | 2026-12-22T08:10:18Z |
| ECC missing boundary observations audit | [51007254317](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254317) | success | 2026-12-22T08:09:25Z |
| ECC math validation and experiments | [51007254333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254333) | in_progress | 2026-12-22T08:11:47Z |
| ECC affine segment distortion audit | [51007246803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246803) | success | 2026-12-22T08:09:07Z |
| ECC missing boundary observations audit | [51007246775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246775) | success | 2026-12-22T08:09:03Z |
| ECC full-window boundary consensus audit | [51007246807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246807) | success | 2026-12-22T08:10:08Z |
| ECC full-window consensus independent holdout | [51007246774](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246774) | success | 2026-12-22T08:09:26Z |
| ECC boundary discovery with spurious observations | [51007246806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246806) | success | 2026-12-22T08:09:09Z |
| ECC math validation and experiments | [51007246836](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007246836) | in_progress | 2026-12-22T08:11:04Z |
| ECC full-window consensus independent holdout | [51007238645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238645) | success | 2026-12-22T08:08:55Z |
| ECC math validation and experiments | [51007238582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238582) | in_progress | 2026-12-22T08:10:11Z |
| ECC full-window boundary consensus audit | [51007238583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238583) | success | 2026-12-22T08:08:45Z |
| ECC boundary discovery with spurious observations | [51007238668](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238668) | success | 2026-12-22T08:08:45Z |
| ECC missing boundary observations audit | [51007238612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238612) | success | 2026-12-22T08:08:45Z |
| ECC affine segment distortion audit | [51007238619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007238619) | success | 2026-12-22T08:08:45Z |
| ECC full-window boundary consensus audit | [51006491205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491205) | success | 2026-12-22T08:04:34Z |
| ECC boundary discovery with spurious observations | [51006491538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491538) | success | 2026-12-22T08:04:51Z |
| ECC missing boundary observations audit | [51006491218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491218) | success | 2026-12-22T08:04:40Z |
| ECC affine segment distortion audit | [51006491170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491170) | success | 2026-12-22T08:04:40Z |
| ECC full-window consensus independent holdout | [51006491145](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491145) | success | 2026-12-22T08:04:56Z |
| ECC math validation and experiments | [51006491519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006491519) | success | 2026-12-22T08:15:23Z |
| ECC full-window boundary consensus audit | [51006228908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006228908) | success | 2026-12-22T08:03:51Z |
| ECC full-window consensus independent holdout | [51006226085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006226085) | success | 2026-12-22T08:03:27Z |
| ECC boundary discovery with spurious observations | [51006226018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006226018) | success | 2026-12-22T08:03:28Z |
| ECC affine segment distortion audit | [51006226014](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006226014) | success | 2026-12-22T08:03:20Z |
| ECC missing boundary observations audit | [51006226105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006226105) | success | 2026-12-22T08:03:16Z |
| ECC math validation and experiments | [51006226184](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006226184) | success | 2026-12-22T08:13:34Z |
| ECC full-window consensus independent holdout | [51006197307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51006197307) | success | 2026-12-22T08:03:21Z |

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

- JSON parse run=51009568706 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009568706 name=ecc-source-seven-piece-visualization-51009568706
- JSON parse run=51009527893 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009527893 name=ecc-source-seven-piece-visualization-51009527893
- JSON parse run=51009517905 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009517905 name=ecc-source-seven-piece-visualization-51009517905
- JSON parse run=51007325651 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51007325651 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51007325651 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51007325651 name=ecc-trajectory-scale-audit-51007325651
- JSON parse run=51007325651 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51007325651 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51007325651 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51007325651 name=ecc-seven-piece-quantization-robustness-51007325651
- JSON parse run=51007325651 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51007325651 name=ecc-source-seven-piece-visualization-51007325651
- JSON parse run=51007254333 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51007254333 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51007254333 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51007254333 name=ecc-trajectory-scale-audit-51007254333
- JSON parse run=51007254333 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51007254333 name=ecc-source-seven-piece-visualization-51007254333
- JSON parse run=51007246836 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51007246836 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51007246836 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51007246836 name=ecc-trajectory-scale-audit-51007246836
- JSON parse run=51007246836 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51007246836 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51007246836 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51007246836 name=ecc-seven-piece-quantization-robustness-51007246836
