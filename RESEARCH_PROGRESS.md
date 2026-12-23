# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 12:12 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**59**
- 成功运行：**47**
- JSON 文件：**111**
- 原始记录：**19521**
- 有效记录：**2552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 780 | 68.3% | 1.00 |
| 4 | 692 | 91.0% | 1.00 |
| 5 | 652 | 97.9% | 1.00 |
| 6 | 428 | 99.3% | 1.00 |

- 总体 Top-1：**87.2%**（2226/2552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.5%**（1693/1772）
- 错误排名中 score margin 为 0：**289/326**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51326526537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526537) | queued | 2026-12-23T11:58:17Z |
| ECC full-window boundary consensus audit | [51326526457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526457) | in_progress | 2026-12-23T12:11:16Z |
| ECC boundary discovery with spurious observations | [51326526483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526483) | success | 2026-12-23T12:11:17Z |
| ECC missing boundary observations audit | [51326526532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526532) | success | 2026-12-23T12:11:10Z |
| ECC full-window consensus independent holdout | [51326526528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526528) | in_progress | 2026-12-23T12:11:08Z |
| ECC affine segment distortion audit | [51326526464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526464) | success | 2026-12-23T12:11:06Z |
| ECC math validation and experiments | [51326517768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517768) | queued | 2026-12-23T11:58:14Z |
| ECC full-window boundary consensus audit | [51326517682](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517682) | success | 2026-12-23T12:10:43Z |
| ECC affine segment distortion audit | [51326517708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517708) | success | 2026-12-23T12:10:42Z |
| ECC full-window consensus independent holdout | [51326517691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517691) | success | 2026-12-23T12:10:53Z |
| ECC boundary discovery with spurious observations | [51326517842](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517842) | success | 2026-12-23T12:10:57Z |
| ECC missing boundary observations audit | [51326517965](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517965) | success | 2026-12-23T12:11:02Z |
| ECC missing boundary observations audit | [51326510324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510324) | success | 2026-12-23T12:09:55Z |
| ECC affine segment distortion audit | [51326510329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510329) | success | 2026-12-23T12:10:02Z |
| ECC boundary discovery with spurious observations | [51326510460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510460) | success | 2026-12-23T12:10:22Z |
| ECC full-window boundary consensus audit | [51326510382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510382) | success | 2026-12-23T12:10:11Z |
| ECC full-window consensus independent holdout | [51326510320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510320) | success | 2026-12-23T12:10:33Z |
| ECC math validation and experiments | [51326510328](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510328) | queued | 2026-12-23T11:58:11Z |
| ECC missing boundary observations audit | [51326502580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502580) | success | 2026-12-23T12:09:05Z |
| ECC affine segment distortion audit | [51326502646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502646) | success | 2026-12-23T12:09:33Z |
| ECC boundary discovery with spurious observations | [51326502735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502735) | success | 2026-12-23T12:09:48Z |
| ECC full-window boundary consensus audit | [51326502609](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502609) | success | 2026-12-23T12:09:57Z |
| ECC full-window consensus independent holdout | [51326502709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502709) | success | 2026-12-23T12:10:27Z |
| ECC math validation and experiments | [51326502655](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326502655) | queued | 2026-12-23T11:58:09Z |
| ECC affine segment distortion audit | [51326494621](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494621) | success | 2026-12-23T12:07:20Z |
| ECC missing boundary observations audit | [51326494681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494681) | success | 2026-12-23T12:07:14Z |
| ECC boundary discovery with spurious observations | [51326494723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494723) | success | 2026-12-23T12:08:16Z |
| ECC full-window boundary consensus audit | [51326494797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494797) | success | 2026-12-23T12:08:29Z |
| ECC full-window consensus independent holdout | [51326494748](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494748) | success | 2026-12-23T12:09:11Z |
| ECC math validation and experiments | [51326494659](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326494659) | queued | 2026-12-23T11:58:06Z |
| ECC affine segment distortion audit | [51325505838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505838) | success | 2026-12-23T12:04:01Z |
| ECC full-window consensus independent holdout | [51325506063](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506063) | success | 2026-12-23T12:04:19Z |
| ECC full-window boundary consensus audit | [51325505974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505974) | success | 2026-12-23T12:04:39Z |
| ECC boundary discovery with spurious observations | [51325505978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505978) | success | 2026-12-23T12:04:37Z |
| ECC missing boundary observations audit | [51325506068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506068) | success | 2026-12-23T12:04:40Z |
| ECC math validation and experiments | [51325506010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506010) | queued | 2026-12-23T11:52:41Z |
| ECC math validation and experiments | [51325374124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374124) | queued | 2026-12-23T11:51:58Z |
| ECC missing boundary observations audit | [51325374240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374240) | success | 2026-12-23T12:03:01Z |
| ECC full-window consensus independent holdout | [51325374108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374108) | success | 2026-12-23T12:03:14Z |
| ECC full-window boundary consensus audit | [51325374169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374169) | success | 2026-12-23T12:03:40Z |
| ECC affine segment distortion audit | [51325374223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374223) | success | 2026-12-23T12:03:41Z |
| ECC boundary discovery with spurious observations | [51325374237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374237) | success | 2026-12-23T12:04:28Z |
| ECC math validation and experiments | [51325365754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365754) | queued | 2026-12-23T11:51:55Z |
| ECC boundary discovery with spurious observations | [51325365759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365759) | success | 2026-12-23T12:02:08Z |
| ECC full-window boundary consensus audit | [51325365708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365708) | success | 2026-12-23T12:02:00Z |
| ECC full-window consensus independent holdout | [51325365660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365660) | success | 2026-12-23T12:02:31Z |
| ECC affine segment distortion audit | [51325365946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365946) | success | 2026-12-23T12:02:24Z |
| ECC missing boundary observations audit | [51325365810](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365810) | success | 2026-12-23T12:02:23Z |
| ECC math validation and experiments | [51325358946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358946) | queued | 2026-12-23T11:51:53Z |
| ECC affine segment distortion audit | [51325358935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358935) | success | 2026-12-23T12:01:39Z |
| ECC full-window boundary consensus audit | [51325359080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325359080) | success | 2026-12-23T12:02:00Z |
| ECC full-window consensus independent holdout | [51325359012](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325359012) | success | 2026-12-23T12:02:03Z |
| ECC boundary discovery with spurious observations | [51325358990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358990) | success | 2026-12-23T12:01:29Z |
| ECC missing boundary observations audit | [51325358979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358979) | success | 2026-12-23T12:01:23Z |
| ECC math validation and experiments | [51325352957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352957) | queued | 2026-12-23T11:51:51Z |
| ECC missing boundary observations audit | [51325352874](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352874) | success | 2026-12-23T12:00:26Z |
| ECC full-window boundary consensus audit | [51325352875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352875) | success | 2026-12-23T12:00:32Z |
| ECC full-window consensus independent holdout | [51325352849](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352849) | success | 2026-12-23T12:00:36Z |
| ECC boundary discovery with spurious observations | [51325352975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352975) | success | 2026-12-23T12:00:37Z |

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

- JSON parse run=51326510328 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51326510328 name=ecc-source-seven-piece-visualization-51326510328
