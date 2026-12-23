# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 04:05 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**51**
- JSON 文件：**227**
- 原始记录：**39769**
- 有效记录：**9552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2516 | 71.3% | 1.00 |
| 4 | 2848 | 91.7% | 1.00 |
| 5 | 2332 | 97.0% | 1.00 |
| 6 | 1856 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（8484/9552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（6691/7036）
- 错误排名中 score margin 为 0：**954/1068**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**7000**
- 接受：**4991**；拒绝：**2009**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4991/4991）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1736 | 1127 | 100.0% |
| 4 | 2156 | 1694 | 100.0% |
| 5 | 1680 | 1239 | 100.0% |
| 6 | 1428 | 931 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [51240203312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203312) | success | 2026-12-23T03:44:03Z |
| ECC math validation and experiments | [51240203305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203305) | in_progress | 2026-12-23T03:49:47Z |
| ECC full-window consensus independent holdout | [51240203306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203306) | success | 2026-12-23T03:43:48Z |
| ECC full-window boundary consensus audit | [51240203301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203301) | success | 2026-12-23T03:43:34Z |
| ECC affine segment distortion audit | [51240203320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203320) | success | 2026-12-23T03:44:17Z |
| ECC boundary discovery with spurious observations | [51240203374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240203374) | success | 2026-12-23T03:44:18Z |
| ECC boundary discovery with spurious observations | [51240196112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196112) | success | 2026-12-23T03:44:09Z |
| ECC affine segment distortion audit | [51240196150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196150) | success | 2026-12-23T03:44:06Z |
| ECC full-window boundary consensus audit | [51240196090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196090) | success | 2026-12-23T03:43:22Z |
| ECC full-window consensus independent holdout | [51240196095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196095) | success | 2026-12-23T03:43:49Z |
| ECC missing boundary observations audit | [51240196071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196071) | success | 2026-12-23T03:43:37Z |
| ECC math validation and experiments | [51240196221](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240196221) | in_progress | 2026-12-23T04:02:26Z |
| ECC affine segment distortion audit | [51240185963](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185963) | success | 2026-12-23T03:44:07Z |
| ECC boundary discovery with spurious observations | [51240185959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185959) | success | 2026-12-23T03:44:15Z |
| ECC full-window consensus independent holdout | [51240185942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185942) | success | 2026-12-23T03:43:48Z |
| ECC missing boundary observations audit | [51240185958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185958) | success | 2026-12-23T03:43:17Z |
| ECC full-window boundary consensus audit | [51240185936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185936) | success | 2026-12-23T03:43:16Z |
| ECC math validation and experiments | [51240185912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51240185912) | in_progress | 2026-12-23T04:03:35Z |
| ECC affine segment distortion audit | [51239970435](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239970435) | success | 2026-12-23T03:42:32Z |
| ECC boundary discovery with spurious observations | [51239970393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239970393) | success | 2026-12-23T03:42:08Z |
| ECC full-window boundary consensus audit | [51239971150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239971150) | success | 2026-12-23T03:42:12Z |
| ECC missing boundary observations audit | [51239970453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239970453) | success | 2026-12-23T03:43:02Z |
| ECC full-window consensus independent holdout | [51239970377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239970377) | success | 2026-12-23T03:43:21Z |
| ECC math validation and experiments | [51239970433](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239970433) | success | 2026-12-23T04:03:19Z |
| ECC boundary discovery with spurious observations | [51239952335](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952335) | success | 2026-12-23T03:41:52Z |
| ECC affine segment distortion audit | [51239952273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952273) | success | 2026-12-23T03:42:00Z |
| ECC full-window boundary consensus audit | [51239952196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952196) | success | 2026-12-23T03:41:54Z |
| ECC missing boundary observations audit | [51239952201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952201) | success | 2026-12-23T03:42:33Z |
| ECC full-window consensus independent holdout | [51239952204](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952204) | success | 2026-12-23T03:43:12Z |
| ECC math validation and experiments | [51239952141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239952141) | failure | 2026-12-23T03:59:24Z |
| ECC boundary discovery with spurious observations | [51239915206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915206) | success | 2026-12-23T03:41:51Z |
| ECC missing boundary observations audit | [51239915231](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915231) | success | 2026-12-23T03:42:18Z |
| ECC full-window boundary consensus audit | [51239915227](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915227) | success | 2026-12-23T03:41:40Z |
| ECC affine segment distortion audit | [51239915437](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915437) | success | 2026-12-23T03:41:40Z |
| ECC full-window consensus independent holdout | [51239915099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915099) | success | 2026-12-23T03:43:05Z |
| ECC math validation and experiments | [51239915154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239915154) | success | 2026-12-23T03:56:51Z |
| ECC full-window boundary consensus audit | [51239880431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880431) | success | 2026-12-23T03:41:37Z |
| ECC boundary discovery with spurious observations | [51239880416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880416) | success | 2026-12-23T03:41:36Z |
| ECC missing boundary observations audit | [51239880440](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880440) | success | 2026-12-23T03:42:10Z |
| ECC full-window consensus independent holdout | [51239880442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880442) | success | 2026-12-23T03:42:26Z |
| ECC affine segment distortion audit | [51239880411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880411) | success | 2026-12-23T03:41:39Z |
| ECC math validation and experiments | [51239880510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239880510) | failure | 2026-12-23T04:01:43Z |
| ECC affine segment distortion audit | [51239482060](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482060) | success | 2026-12-23T03:40:59Z |
| ECC full-window boundary consensus audit | [51239482046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482046) | success | 2026-12-23T03:41:17Z |
| ECC missing boundary observations audit | [51239482050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482050) | success | 2026-12-23T03:41:31Z |
| ECC boundary discovery with spurious observations | [51239482065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482065) | success | 2026-12-23T03:41:36Z |
| ECC full-window consensus independent holdout | [51239482002](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482002) | success | 2026-12-23T03:42:21Z |
| ECC math validation and experiments | [51239482056](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239482056) | failure | 2026-12-23T03:57:57Z |
| ECC affine segment distortion audit | [51239462692](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462692) | success | 2026-12-23T03:40:13Z |
| ECC full-window boundary consensus audit | [51239462716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462716) | success | 2026-12-23T03:40:31Z |
| ECC missing boundary observations audit | [51239462688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462688) | success | 2026-12-23T03:40:32Z |
| ECC boundary discovery with spurious observations | [51239462707](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462707) | success | 2026-12-23T03:41:30Z |
| ECC full-window consensus independent holdout | [51239462877](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462877) | success | 2026-12-23T03:42:13Z |
| ECC math validation and experiments | [51239462706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239462706) | failure | 2026-12-23T03:57:20Z |
| ECC full-window consensus independent holdout | [51239422649](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239422649) | success | 2026-12-23T03:41:18Z |
| ECC missing boundary observations audit | [51239422577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239422577) | success | 2026-12-23T03:40:13Z |
| ECC affine segment distortion audit | [51239422533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239422533) | success | 2026-12-23T03:39:58Z |
| ECC boundary discovery with spurious observations | [51239422540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239422540) | success | 2026-12-23T03:39:49Z |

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

- JSON parse run=51240203305 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51240203305 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51240203305 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51240203305 name=ecc-seven-piece-quantization-robustness-51240203305
- JSON parse run=51240203305 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51240203305 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51240203305 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51240203305 name=ecc-trajectory-scale-audit-51240203305
- JSON parse run=51240203305 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51240203305 name=ecc-source-seven-piece-visualization-51240203305
- JSON parse run=51240196221 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51240196221 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51240196221 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51240196221 name=ecc-trajectory-scale-audit-51240196221
- JSON parse run=51240196221 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51240196221 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51240196221 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51240196221 name=ecc-seven-piece-quantization-robustness-51240196221
- JSON parse run=51240196221 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51240196221 name=ecc-source-seven-piece-visualization-51240196221
- JSON parse run=51240185912 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51240185912 name=ecc-source-seven-piece-visualization-51240185912
- JSON parse run=51240185912 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51240185912 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51240185912 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51240185912 name=ecc-seven-piece-quantization-robustness-51240185912
- JSON parse run=51240185912 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51240185912 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51240185912 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51240185912 name=ecc-trajectory-scale-audit-51240185912
