# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 03:15 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**52**
- JSON 文件：**296**
- 原始记录：**42769**
- 有效记录：**12552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3260 | 71.6% | 1.00 |
| 4 | 3772 | 91.7% | 1.00 |
| 5 | 3052 | 96.9% | 1.00 |
| 6 | 2468 | 97.9% | 1.00 |

- 总体 Top-1：**89.0%**（11166/12552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8833/9292）
- 错误排名中 score margin 为 0：**1239/1386**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**10000**
- 接受：**7130**；拒绝：**2870**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（7130/7130）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2480 | 1610 | 100.0% |
| 4 | 3080 | 2420 | 100.0% |
| 5 | 2400 | 1770 | 100.0% |
| 6 | 2040 | 1330 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC boundary discovery with spurious observations | [51233417509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417509) | success | 2026-12-23T03:01:39Z |
| ECC full-window boundary consensus audit | [51233417481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417481) | success | 2026-12-23T03:01:45Z |
| ECC affine segment distortion audit | [51233417610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417610) | success | 2026-12-23T03:01:44Z |
| ECC missing boundary observations audit | [51233417502](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417502) | success | 2026-12-23T03:02:00Z |
| ECC full-window consensus independent holdout | [51233417528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417528) | success | 2026-12-23T03:02:38Z |
| ECC math validation and experiments | [51233417445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233417445) | failure | 2026-12-23T03:13:00Z |
| ECC full-window consensus independent holdout | [51233410778](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410778) | success | 2026-12-23T03:01:31Z |
| ECC affine segment distortion audit | [51233410796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410796) | success | 2026-12-23T03:01:16Z |
| ECC boundary discovery with spurious observations | [51233410771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410771) | success | 2026-12-23T03:01:02Z |
| ECC full-window boundary consensus audit | [51233410744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410744) | success | 2026-12-23T03:01:41Z |
| ECC missing boundary observations audit | [51233410733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410733) | success | 2026-12-23T03:02:02Z |
| ECC math validation and experiments | [51233410722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410722) | in_progress | 2026-12-23T03:03:10Z |
| ECC full-window consensus independent holdout | [51233403053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403053) | success | 2026-12-23T03:01:21Z |
| ECC affine segment distortion audit | [51233403495](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403495) | success | 2026-12-23T03:00:59Z |
| ECC missing boundary observations audit | [51233403174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403174) | success | 2026-12-23T03:01:44Z |
| ECC boundary discovery with spurious observations | [51233403106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403106) | success | 2026-12-23T03:00:47Z |
| ECC full-window boundary consensus audit | [51233403201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403201) | success | 2026-12-23T03:00:45Z |
| ECC math validation and experiments | [51233403088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233403088) | queued | 2026-12-23T03:13:23Z |
| ECC boundary discovery with spurious observations | [51233231183](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231183) | success | 2026-12-23T03:00:10Z |
| ECC affine segment distortion audit | [51233231230](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231230) | success | 2026-12-23T02:59:41Z |
| ECC full-window consensus independent holdout | [51233231174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231174) | success | 2026-12-23T03:00:24Z |
| ECC math validation and experiments | [51233231202](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231202) | in_progress | 2026-12-23T03:01:54Z |
| ECC full-window boundary consensus audit | [51233231205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231205) | success | 2026-12-23T03:00:08Z |
| ECC missing boundary observations audit | [51233231235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233231235) | success | 2026-12-23T03:00:10Z |
| ECC math validation and experiments | [51233200162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200162) | in_progress | 2026-12-23T03:01:13Z |
| ECC missing boundary observations audit | [51233200093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200093) | success | 2026-12-23T03:00:02Z |
| ECC full-window consensus independent holdout | [51233200111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200111) | success | 2026-12-23T02:59:54Z |
| ECC affine segment distortion audit | [51233200203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200203) | success | 2026-12-23T02:59:57Z |
| ECC boundary discovery with spurious observations | [51233200122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200122) | success | 2026-12-23T02:59:49Z |
| ECC full-window boundary consensus audit | [51233200249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233200249) | success | 2026-12-23T02:59:39Z |
| ECC full-window boundary consensus audit | [51233080688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080688) | success | 2026-12-23T02:59:29Z |
| ECC affine segment distortion audit | [51233080509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080509) | success | 2026-12-23T02:59:10Z |
| ECC full-window consensus independent holdout | [51233080501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080501) | success | 2026-12-23T02:59:48Z |
| ECC missing boundary observations audit | [51233080634](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080634) | success | 2026-12-23T02:59:21Z |
| ECC boundary discovery with spurious observations | [51233080605](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080605) | success | 2026-12-23T02:59:18Z |
| ECC math validation and experiments | [51233080467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233080467) | success | 2026-12-23T03:12:59Z |
| ECC full-window boundary consensus audit | [51233073076](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073076) | success | 2026-12-23T02:59:26Z |
| ECC boundary discovery with spurious observations | [51233073392](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073392) | success | 2026-12-23T02:59:09Z |
| ECC affine segment distortion audit | [51233073006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073006) | success | 2026-12-23T02:59:07Z |
| ECC full-window consensus independent holdout | [51233073083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073083) | success | 2026-12-23T02:59:18Z |
| ECC missing boundary observations audit | [51233073366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073366) | success | 2026-12-23T02:59:21Z |
| ECC math validation and experiments | [51233073119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233073119) | in_progress | 2026-12-23T03:00:02Z |
| ECC affine segment distortion audit | [51233064964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233064964) | success | 2026-12-23T02:58:49Z |
| ECC boundary discovery with spurious observations | [51233065075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233065075) | success | 2026-12-23T02:59:03Z |
| ECC full-window boundary consensus audit | [51233064909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233064909) | success | 2026-12-23T02:59:38Z |
| ECC full-window consensus independent holdout | [51233064843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233064843) | success | 2026-12-23T02:59:20Z |
| ECC math validation and experiments | [51233064951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233064951) | in_progress | 2026-12-23T02:59:41Z |
| ECC missing boundary observations audit | [51233064987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233064987) | success | 2026-12-23T02:59:20Z |
| ECC full-window boundary consensus audit | [51233059741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059741) | success | 2026-12-23T02:59:23Z |
| ECC affine segment distortion audit | [51233059725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059725) | success | 2026-12-23T02:58:33Z |
| ECC missing boundary observations audit | [51233059705](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059705) | success | 2026-12-23T02:58:20Z |
| ECC boundary discovery with spurious observations | [51233059803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059803) | success | 2026-12-23T02:58:48Z |
| ECC full-window consensus independent holdout | [51233059743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059743) | success | 2026-12-23T02:58:47Z |
| ECC math validation and experiments | [51233059763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059763) | in_progress | 2026-12-23T03:13:22Z |
| ECC full-window consensus independent holdout | [51233055076](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055076) | success | 2026-12-23T02:58:29Z |
| ECC full-window boundary consensus audit | [51233055112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055112) | success | 2026-12-23T02:58:18Z |
| ECC missing boundary observations audit | [51233055115](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055115) | success | 2026-12-23T02:58:28Z |
| ECC affine segment distortion audit | [51233055134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055134) | success | 2026-12-23T02:58:17Z |
| ECC boundary discovery with spurious observations | [51233055131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055131) | success | 2026-12-23T02:58:17Z |
| ECC math validation and experiments | [51233055084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055084) | success | 2026-12-23T03:08:08Z |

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

- JSON parse run=51233417445 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51233417445 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51233417445 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51233417445 name=ecc-trajectory-scale-audit-51233417445
- JSON parse run=51233417445 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51233417445 name=ecc-source-seven-piece-visualization-51233417445
- JSON parse run=51233417445 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51233417445 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51233417445 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51233417445 name=ecc-seven-piece-quantization-robustness-51233417445
- JSON parse run=51233410722 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51233410722 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51233410722 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51233410722 name=ecc-trajectory-scale-audit-51233410722
- JSON parse run=51233410722 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51233410722 name=ecc-source-seven-piece-visualization-51233410722
- JSON parse run=51233403088 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51233403088 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51233403088 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51233403088 name=ecc-seven-piece-quantization-robustness-51233403088
- JSON parse run=51233403088 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51233403088 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51233403088 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51233403088 name=ecc-trajectory-scale-audit-51233403088
- JSON parse run=51233403088 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51233403088 name=ecc-source-seven-piece-visualization-51233403088
- JSON parse run=51233231202 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51233231202 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51233231202 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51233231202 name=ecc-seven-piece-quantization-robustness-51233231202
