# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 15:17 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**37**
- JSON 文件：**90**
- 原始记录：**22521**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [52128468015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468015) | queued | 2026-12-27T15:14:14Z |
| ECC full-window boundary consensus audit | [52128467991](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467991) | queued | 2026-12-27T15:14:14Z |
| ECC boundary discovery with spurious observations | [52128467988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467988) | success | 2026-12-27T15:16:40Z |
| ECC affine segment distortion audit | [52128467990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467990) | success | 2026-12-27T15:16:41Z |
| ECC full-window consensus independent holdout | [52128467984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467984) | in_progress | 2026-12-27T15:16:32Z |
| ECC missing boundary observations audit | [52128468019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468019) | in_progress | 2026-12-27T15:16:38Z |
| ECC math validation and experiments | [52128462654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462654) | queued | 2026-12-27T15:14:12Z |
| ECC full-window boundary consensus audit | [52128462809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462809) | success | 2026-12-27T15:15:18Z |
| ECC affine segment distortion audit | [52128462768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462768) | success | 2026-12-27T15:15:53Z |
| ECC boundary discovery with spurious observations | [52128462718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462718) | success | 2026-12-27T15:15:29Z |
| ECC missing boundary observations audit | [52128462725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462725) | success | 2026-12-27T15:15:29Z |
| ECC full-window consensus independent holdout | [52128462740](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462740) | success | 2026-12-27T15:16:22Z |
| ECC math validation and experiments | [52128435090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435090) | queued | 2026-12-27T15:13:58Z |
| ECC missing boundary observations audit | [52128435151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435151) | success | 2026-12-27T15:14:25Z |
| ECC affine segment distortion audit | [52128435133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435133) | success | 2026-12-27T15:14:40Z |
| ECC full-window boundary consensus audit | [52128435206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435206) | success | 2026-12-27T15:14:41Z |
| ECC full-window consensus independent holdout | [52128435088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435088) | success | 2026-12-27T15:15:10Z |
| ECC boundary discovery with spurious observations | [52128435104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435104) | success | 2026-12-27T15:15:17Z |
| ECC math validation and experiments | [52128430573](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430573) | queued | 2026-12-27T15:13:56Z |
| ECC full-window consensus independent holdout | [52128430511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430511) | success | 2026-12-27T15:14:57Z |
| ECC affine segment distortion audit | [52128430556](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430556) | success | 2026-12-27T15:14:18Z |
| ECC missing boundary observations audit | [52128430619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430619) | success | 2026-12-27T15:14:19Z |
| ECC full-window boundary consensus audit | [52128430552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430552) | success | 2026-12-27T15:14:35Z |
| ECC boundary discovery with spurious observations | [52128430535](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128430535) | success | 2026-12-27T15:15:10Z |
| ECC math validation and experiments | [52128426818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426818) | queued | 2026-12-27T15:13:54Z |
| ECC missing boundary observations audit | [52128426815](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426815) | success | 2026-12-27T15:14:16Z |
| ECC affine segment distortion audit | [52128426864](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426864) | success | 2026-12-27T15:14:23Z |
| ECC full-window boundary consensus audit | [52128426814](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426814) | success | 2026-12-27T15:14:40Z |
| ECC boundary discovery with spurious observations | [52128426875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426875) | success | 2026-12-27T15:14:56Z |
| ECC full-window consensus independent holdout | [52128426834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128426834) | success | 2026-12-27T15:14:44Z |
| ECC missing boundary observations audit | [52127961170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961170) | success | 2026-12-27T15:10:56Z |
| ECC full-window boundary consensus audit | [52127961235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961235) | success | 2026-12-27T15:11:56Z |
| ECC affine segment distortion audit | [52127961148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961148) | success | 2026-12-27T15:11:49Z |
| ECC boundary discovery with spurious observations | [52127961383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961383) | success | 2026-12-27T15:11:36Z |
| ECC full-window consensus independent holdout | [52127961189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961189) | success | 2026-12-27T15:11:37Z |
| ECC math validation and experiments | [52127961194](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127961194) | in_progress | 2026-12-27T15:16:38Z |
| ECC affine segment distortion audit | [52127955111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955111) | success | 2026-12-27T15:10:39Z |
| ECC full-window consensus independent holdout | [52127955221](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955221) | success | 2026-12-27T15:11:18Z |
| ECC missing boundary observations audit | [52127955217](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955217) | success | 2026-12-27T15:11:04Z |
| ECC full-window boundary consensus audit | [52127955127](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955127) | success | 2026-12-27T15:11:53Z |
| ECC boundary discovery with spurious observations | [52127955109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955109) | success | 2026-12-27T15:11:37Z |
| ECC math validation and experiments | [52127955130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127955130) | in_progress | 2026-12-27T15:15:35Z |
| ECC missing boundary observations audit | [52127912276](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912276) | success | 2026-12-27T15:10:51Z |
| ECC affine segment distortion audit | [52127912282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912282) | success | 2026-12-27T15:10:32Z |
| ECC full-window consensus independent holdout | [52127912298](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912298) | success | 2026-12-27T15:11:10Z |
| ECC boundary discovery with spurious observations | [52127912300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912300) | success | 2026-12-27T15:11:05Z |
| ECC full-window boundary consensus audit | [52127912277](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912277) | success | 2026-12-27T15:11:27Z |
| ECC math validation and experiments | [52127912295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52127912295) | in_progress | 2026-12-27T15:13:22Z |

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

- JSON parse run=52127961194 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52127961194 name=ecc-source-seven-piece-visualization-52127961194
- JSON parse run=52127955130 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52127955130 name=ecc-source-seven-piece-visualization-52127955130
- JSON parse run=52127912295 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52127912295 name=ecc-source-seven-piece-visualization-52127912295
