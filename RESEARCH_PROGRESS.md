# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 14:05 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**52**
- JSON 文件：**257**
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
| ECC full-window boundary consensus audit | [51600446008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446008) | success | 2026-12-24T14:03:17Z |
| ECC boundary discovery with spurious observations | [51600446043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446043) | success | 2026-12-24T14:03:18Z |
| ECC full-window consensus independent holdout | [51600446066](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446066) | success | 2026-12-24T14:03:25Z |
| ECC missing boundary observations audit | [51600446035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446035) | success | 2026-12-24T14:03:20Z |
| ECC affine segment distortion audit | [51600446308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446308) | success | 2026-12-24T14:03:20Z |
| ECC math validation and experiments | [51600446072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446072) | in_progress | 2026-12-24T14:03:05Z |
| ECC full-window consensus independent holdout | [51599188382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188382) | success | 2026-12-24T13:55:51Z |
| ECC boundary discovery with spurious observations | [51599188306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188306) | success | 2026-12-24T13:55:44Z |
| ECC math validation and experiments | [51599188352](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188352) | in_progress | 2026-12-24T13:55:27Z |
| ECC affine segment distortion audit | [51599188236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188236) | success | 2026-12-24T13:55:51Z |
| ECC missing boundary observations audit | [51599188220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188220) | success | 2026-12-24T13:55:41Z |
| ECC full-window boundary consensus audit | [51599188245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51599188245) | success | 2026-12-24T13:55:38Z |
| ECC affine segment distortion audit | [51598222314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222314) | success | 2026-12-24T13:49:38Z |
| ECC full-window boundary consensus audit | [51598222403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222403) | success | 2026-12-24T13:49:41Z |
| ECC boundary discovery with spurious observations | [51598222400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222400) | success | 2026-12-24T13:49:41Z |
| ECC full-window consensus independent holdout | [51598222383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222383) | success | 2026-12-24T13:49:49Z |
| ECC missing boundary observations audit | [51598222370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222370) | success | 2026-12-24T13:49:45Z |
| ECC math validation and experiments | [51598222413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51598222413) | in_progress | 2026-12-24T14:04:10Z |
| ECC math validation and experiments | [51553085942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085942) | success | 2026-12-24T09:24:51Z |
| ECC missing boundary observations audit | [51553085846](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085846) | success | 2026-12-24T09:13:44Z |
| ECC affine segment distortion audit | [51553085807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085807) | success | 2026-12-24T09:13:30Z |
| ECC full-window boundary consensus audit | [51553085797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085797) | success | 2026-12-24T09:13:31Z |
| ECC full-window consensus independent holdout | [51553085793](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085793) | success | 2026-12-24T09:14:00Z |
| ECC boundary discovery with spurious observations | [51553085803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51553085803) | success | 2026-12-24T09:13:35Z |
| ECC math validation and experiments | [51552857308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857308) | success | 2026-12-24T09:22:50Z |
| ECC boundary discovery with spurious observations | [51552857152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857152) | success | 2026-12-24T09:12:12Z |
| ECC full-window consensus independent holdout | [51552857182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857182) | success | 2026-12-24T09:12:21Z |
| ECC missing boundary observations audit | [51552857176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857176) | success | 2026-12-24T09:12:08Z |
| ECC full-window boundary consensus audit | [51552857324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857324) | success | 2026-12-24T09:12:19Z |
| ECC affine segment distortion audit | [51552857204](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51552857204) | success | 2026-12-24T09:12:13Z |
| ECC full-window consensus independent holdout | [51551514730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551514730) | success | 2026-12-24T09:05:55Z |
| ECC missing boundary observations audit | [51551514691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551514691) | success | 2026-12-24T09:06:09Z |
| ECC boundary discovery with spurious observations | [51551514738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551514738) | success | 2026-12-24T09:06:03Z |
| ECC affine segment distortion audit | [51551514840](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551514840) | success | 2026-12-24T09:06:16Z |
| ECC full-window boundary consensus audit | [51551514799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551514799) | success | 2026-12-24T09:05:07Z |
| ECC math validation and experiments | [51551515020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551515020) | failure | 2026-12-24T09:23:37Z |
| ECC full-window boundary consensus audit | [51551497509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497509) | success | 2026-12-24T09:04:34Z |
| ECC boundary discovery with spurious observations | [51551497427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497427) | success | 2026-12-24T09:05:41Z |
| ECC affine segment distortion audit | [51551497445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497445) | success | 2026-12-24T09:06:14Z |
| ECC full-window consensus independent holdout | [51551497468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497468) | success | 2026-12-24T09:05:49Z |
| ECC missing boundary observations audit | [51551497470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497470) | success | 2026-12-24T09:05:16Z |
| ECC math validation and experiments | [51551497475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551497475) | success | 2026-12-24T09:21:47Z |
| ECC boundary discovery with spurious observations | [51551338649](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338649) | success | 2026-12-24T09:04:01Z |
| ECC full-window consensus independent holdout | [51551338697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338697) | success | 2026-12-24T09:05:46Z |
| ECC affine segment distortion audit | [51551338712](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338712) | success | 2026-12-24T09:06:05Z |
| ECC missing boundary observations audit | [51551338721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338721) | success | 2026-12-24T09:03:53Z |
| ECC full-window boundary consensus audit | [51551338689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338689) | success | 2026-12-24T09:04:32Z |
| ECC math validation and experiments | [51551338749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551338749) | success | 2026-12-24T09:18:59Z |
| ECC full-window boundary consensus audit | [51551309837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309837) | success | 2026-12-24T09:03:41Z |
| ECC boundary discovery with spurious observations | [51551309639](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309639) | success | 2026-12-24T09:03:49Z |
| ECC missing boundary observations audit | [51551309611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309611) | success | 2026-12-24T09:03:49Z |
| ECC affine segment distortion audit | [51551309826](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309826) | success | 2026-12-24T09:04:09Z |
| ECC full-window consensus independent holdout | [51551309841](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309841) | success | 2026-12-24T09:04:51Z |
| ECC math validation and experiments | [51551309974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551309974) | success | 2026-12-24T09:22:29Z |
| ECC full-window boundary consensus audit | [51551304119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551304119) | success | 2026-12-24T09:03:33Z |
| ECC missing boundary observations audit | [51551303974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51551303974) | success | 2026-12-24T09:03:15Z |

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

- JSON parse run=51600446072 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51600446072 name=ecc-source-seven-piece-visualization-51600446072
- JSON parse run=51599188352 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51599188352 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51599188352 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51599188352 name=ecc-trajectory-scale-audit-51599188352
- JSON parse run=51599188352 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51599188352 name=ecc-source-seven-piece-visualization-51599188352
- JSON parse run=51598222413 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51598222413 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51598222413 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51598222413 name=ecc-seven-piece-quantization-robustness-51598222413
- JSON parse run=51598222413 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51598222413 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51598222413 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51598222413 name=ecc-trajectory-scale-audit-51598222413
- JSON parse run=51598222413 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51598222413 name=ecc-source-seven-piece-visualization-51598222413
- JSON parse run=51553085942 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51553085942 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51553085942 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51553085942 name=ecc-trajectory-scale-audit-51553085942
- JSON parse run=51553085942 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51553085942 name=ecc-source-seven-piece-visualization-51553085942
- JSON parse run=51553085942 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51553085942 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51553085942 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51553085942 name=ecc-seven-piece-quantization-robustness-51553085942
- JSON parse run=51552857308 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51552857308 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
