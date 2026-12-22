# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 08:32 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**48**
- JSON 文件：**160**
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
| ECC missing boundary observations audit | [51010907255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907255) | success | 2026-12-22T08:29:14Z |
| ECC boundary discovery with spurious observations | [51010907243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907243) | success | 2026-12-22T08:29:10Z |
| ECC full-window boundary consensus audit | [51010907267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907267) | success | 2026-12-22T08:29:26Z |
| ECC math validation and experiments | [51010907260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907260) | in_progress | 2026-12-22T08:29:52Z |
| ECC affine segment distortion audit | [51010907216](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907216) | success | 2026-12-22T08:29:36Z |
| ECC full-window consensus independent holdout | [51010907348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010907348) | success | 2026-12-22T08:29:55Z |
| ECC missing boundary observations audit | [51010892422](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892422) | success | 2026-12-22T08:28:54Z |
| ECC boundary discovery with spurious observations | [51010892443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892443) | success | 2026-12-22T08:28:54Z |
| ECC affine segment distortion audit | [51010892384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892384) | success | 2026-12-22T08:28:56Z |
| ECC full-window boundary consensus audit | [51010892403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892403) | success | 2026-12-22T08:29:17Z |
| ECC math validation and experiments | [51010892327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892327) | in_progress | 2026-12-22T08:29:18Z |
| ECC full-window consensus independent holdout | [51010892394](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010892394) | success | 2026-12-22T08:29:05Z |
| ECC full-window consensus independent holdout | [51010445058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445058) | success | 2026-12-22T08:26:49Z |
| ECC affine segment distortion audit | [51010445150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445150) | success | 2026-12-22T08:27:01Z |
| ECC boundary discovery with spurious observations | [51010445147](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445147) | success | 2026-12-22T08:27:02Z |
| ECC full-window boundary consensus audit | [51010445114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445114) | success | 2026-12-22T08:27:14Z |
| ECC missing boundary observations audit | [51010445100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445100) | success | 2026-12-22T08:27:17Z |
| ECC math validation and experiments | [51010445143](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010445143) | in_progress | 2026-12-22T08:27:44Z |
| ECC full-window consensus independent holdout | [51010438094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010438094) | success | 2026-12-22T08:26:39Z |
| ECC affine segment distortion audit | [51010437999](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010437999) | success | 2026-12-22T08:26:51Z |
| ECC boundary discovery with spurious observations | [51010438072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010438072) | success | 2026-12-22T08:26:43Z |
| ECC missing boundary observations audit | [51010438078](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010438078) | success | 2026-12-22T08:26:45Z |
| ECC math validation and experiments | [51010438013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010438013) | in_progress | 2026-12-22T08:27:15Z |
| ECC full-window boundary consensus audit | [51010438062](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010438062) | success | 2026-12-22T08:26:57Z |
| ECC missing boundary observations audit | [51010428838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428838) | success | 2026-12-22T08:26:24Z |
| ECC full-window boundary consensus audit | [51010428671](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428671) | success | 2026-12-22T08:26:18Z |
| ECC affine segment distortion audit | [51010428712](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428712) | success | 2026-12-22T08:26:20Z |
| ECC boundary discovery with spurious observations | [51010428713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428713) | success | 2026-12-22T08:26:31Z |
| ECC full-window consensus independent holdout | [51010428682](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428682) | success | 2026-12-22T08:26:33Z |
| ECC math validation and experiments | [51010428837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51010428837) | in_progress | 2026-12-22T08:26:53Z |
| ECC full-window boundary consensus audit | [51009568750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568750) | success | 2026-12-22T08:21:47Z |
| ECC boundary discovery with spurious observations | [51009568846](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568846) | success | 2026-12-22T08:22:05Z |
| ECC full-window consensus independent holdout | [51009568792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568792) | success | 2026-12-22T08:22:05Z |
| ECC missing boundary observations audit | [51009568758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568758) | success | 2026-12-22T08:22:00Z |
| ECC affine segment distortion audit | [51009568755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568755) | success | 2026-12-22T08:22:05Z |
| ECC math validation and experiments | [51009568706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51009568706) | in_progress | 2026-12-22T08:31:04Z |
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
| ECC math validation and experiments | [51007325651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007325651) | success | 2026-12-22T08:23:49Z |
| ECC affine segment distortion audit | [51007254397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254397) | success | 2026-12-22T08:09:06Z |
| ECC boundary discovery with spurious observations | [51007254462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51007254462) | success | 2026-12-22T08:09:22Z |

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

- JSON parse run=51010907260 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51010907260 name=ecc-source-seven-piece-visualization-51010907260
- JSON parse run=51010892327 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51010892327 name=ecc-source-seven-piece-visualization-51010892327
- JSON parse run=51010445143 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51010445143 name=ecc-source-seven-piece-visualization-51010445143
- JSON parse run=51010438013 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51010438013 name=ecc-source-seven-piece-visualization-51010438013
- JSON parse run=51010428837 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51010428837 name=ecc-source-seven-piece-visualization-51010428837
- JSON parse run=51009568706 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51009568706 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51009568706 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51009568706 name=ecc-trajectory-scale-audit-51009568706
- JSON parse run=51009568706 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009568706 name=ecc-source-seven-piece-visualization-51009568706
- JSON parse run=51009568706 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51009568706 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51009568706 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51009568706 name=ecc-seven-piece-quantization-robustness-51009568706
- JSON parse run=51009527893 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009527893 name=ecc-source-seven-piece-visualization-51009527893
- JSON parse run=51009527893 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51009527893 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51009527893 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51009527893 name=ecc-trajectory-scale-audit-51009527893
- JSON parse run=51009517905 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51009517905 name=ecc-source-seven-piece-visualization-51009517905
- JSON parse run=51009517905 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51009517905 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
