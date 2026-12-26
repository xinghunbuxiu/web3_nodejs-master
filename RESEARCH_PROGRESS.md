# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 13:35 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**51**
- JSON 文件：**269**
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
| ECC full-window boundary consensus audit | [51953937610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937610) | success | 2026-12-26T13:24:27Z |
| ECC math validation and experiments | [51953937524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937524) | in_progress | 2026-12-26T13:24:36Z |
| ECC full-window consensus independent holdout | [51953937522](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937522) | success | 2026-12-26T13:24:19Z |
| ECC boundary discovery with spurious observations | [51953937533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937533) | success | 2026-12-26T13:24:25Z |
| ECC affine segment distortion audit | [51953937516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937516) | success | 2026-12-26T13:24:10Z |
| ECC missing boundary observations audit | [51953937506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937506) | success | 2026-12-26T13:24:10Z |
| ECC full-window consensus independent holdout | [51953933195](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933195) | success | 2026-12-26T13:24:26Z |
| ECC boundary discovery with spurious observations | [51953933113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933113) | success | 2026-12-26T13:24:15Z |
| ECC affine segment distortion audit | [51953933176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933176) | success | 2026-12-26T13:24:14Z |
| ECC full-window boundary consensus audit | [51953933409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933409) | success | 2026-12-26T13:24:14Z |
| ECC missing boundary observations audit | [51953933119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933119) | success | 2026-12-26T13:24:14Z |
| ECC math validation and experiments | [51953933253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933253) | in_progress | 2026-12-26T13:34:00Z |
| ECC full-window boundary consensus audit | [51950438783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438783) | success | 2026-12-26T12:53:09Z |
| ECC boundary discovery with spurious observations | [51950438785](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438785) | success | 2026-12-26T12:53:17Z |
| ECC missing boundary observations audit | [51950438723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438723) | success | 2026-12-26T12:53:22Z |
| ECC affine segment distortion audit | [51950438746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438746) | success | 2026-12-26T12:53:09Z |
| ECC full-window consensus independent holdout | [51950438747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438747) | success | 2026-12-26T12:53:13Z |
| ECC math validation and experiments | [51950438688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438688) | failure | 2026-12-26T13:02:19Z |
| ECC full-window boundary consensus audit | [51950401330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401330) | success | 2026-12-26T12:52:47Z |
| ECC full-window consensus independent holdout | [51950401331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401331) | success | 2026-12-26T12:52:57Z |
| ECC affine segment distortion audit | [51950401354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401354) | success | 2026-12-26T12:52:46Z |
| ECC missing boundary observations audit | [51950401365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401365) | success | 2026-12-26T12:52:48Z |
| ECC boundary discovery with spurious observations | [51950401320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401320) | success | 2026-12-26T12:52:50Z |
| ECC math validation and experiments | [51950401383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401383) | success | 2026-12-26T13:09:33Z |
| ECC full-window boundary consensus audit | [51949995218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995218) | success | 2026-12-26T12:49:12Z |
| ECC full-window consensus independent holdout | [51949995184](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995184) | success | 2026-12-26T12:49:18Z |
| ECC missing boundary observations audit | [51949995160](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995160) | success | 2026-12-26T12:49:12Z |
| ECC boundary discovery with spurious observations | [51949995148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995148) | success | 2026-12-26T12:49:08Z |
| ECC affine segment distortion audit | [51949995137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995137) | success | 2026-12-26T12:49:07Z |
| ECC math validation and experiments | [51949995134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995134) | success | 2026-12-26T13:06:25Z |
| ECC full-window boundary consensus audit | [51949969338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969338) | success | 2026-12-26T12:48:54Z |
| ECC missing boundary observations audit | [51949969334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969334) | success | 2026-12-26T12:48:53Z |
| ECC math validation and experiments | [51949969096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969096) | success | 2026-12-26T13:01:06Z |
| ECC affine segment distortion audit | [51949969109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969109) | success | 2026-12-26T12:48:50Z |
| ECC boundary discovery with spurious observations | [51949969098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969098) | success | 2026-12-26T12:48:53Z |
| ECC full-window consensus independent holdout | [51949969061](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949969061) | success | 2026-12-26T12:49:08Z |
| ECC affine segment distortion audit | [51940614564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614564) | success | 2026-12-26T11:23:16Z |
| ECC full-window boundary consensus audit | [51940614495](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614495) | success | 2026-12-26T11:23:16Z |
| ECC full-window consensus independent holdout | [51940614530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614530) | success | 2026-12-26T11:23:47Z |
| ECC boundary discovery with spurious observations | [51940614459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614459) | success | 2026-12-26T11:23:28Z |
| ECC missing boundary observations audit | [51940614512](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614512) | success | 2026-12-26T11:23:31Z |
| ECC math validation and experiments | [51940614470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940614470) | success | 2026-12-26T11:39:26Z |
| ECC math validation and experiments | [51940610077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610077) | success | 2026-12-26T11:32:42Z |
| ECC affine segment distortion audit | [51940610108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610108) | success | 2026-12-26T11:23:12Z |
| ECC missing boundary observations audit | [51940610050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610050) | success | 2026-12-26T11:23:15Z |
| ECC boundary discovery with spurious observations | [51940610157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610157) | success | 2026-12-26T11:23:14Z |
| ECC full-window boundary consensus audit | [51940610075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610075) | success | 2026-12-26T11:23:12Z |
| ECC full-window consensus independent holdout | [51940610053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51940610053) | success | 2026-12-26T11:23:27Z |
| ECC boundary discovery with spurious observations | [51936519023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519023) | success | 2026-12-26T10:45:41Z |
| ECC missing boundary observations audit | [51936519037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519037) | success | 2026-12-26T10:45:48Z |
| ECC full-window boundary consensus audit | [51936519168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519168) | success | 2026-12-26T10:45:42Z |
| ECC affine segment distortion audit | [51936519017](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519017) | success | 2026-12-26T10:45:50Z |
| ECC full-window consensus independent holdout | [51936519113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519113) | success | 2026-12-26T10:45:54Z |
| ECC math validation and experiments | [51936519111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519111) | success | 2026-12-26T10:58:17Z |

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

- JSON parse run=51953937524 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51953937524 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51953937524 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51953937524 name=ecc-trajectory-scale-audit-51953937524
- JSON parse run=51953937524 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51953937524 name=ecc-source-seven-piece-visualization-51953937524
- JSON parse run=51953933253 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51953933253 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51953933253 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51953933253 name=ecc-seven-piece-quantization-robustness-51953933253
- JSON parse run=51953933253 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51953933253 name=ecc-source-seven-piece-visualization-51953933253
- JSON parse run=51953933253 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51953933253 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51953933253 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51953933253 name=ecc-trajectory-scale-audit-51953933253
- JSON parse run=51950438688 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51950438688 name=ecc-source-seven-piece-visualization-51950438688
- JSON parse run=51950438688 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51950438688 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51950438688 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51950438688 name=ecc-seven-piece-quantization-robustness-51950438688
- JSON parse run=51950438688 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51950438688 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51950438688 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51950438688 name=ecc-trajectory-scale-audit-51950438688
- JSON parse run=51950401383 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51950401383 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51950401383 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51950401383 name=ecc-seven-piece-quantization-robustness-51950401383
