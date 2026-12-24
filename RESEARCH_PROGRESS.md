# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 15:23 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**52**
- 成功运行：**47**
- JSON 文件：**208**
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
| ECC full-window consensus independent holdout | [51613446374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446374) | success | 2026-12-24T15:20:34Z |
| ECC math validation and experiments | [51613446205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446205) | in_progress | 2026-12-24T15:20:25Z |
| ECC missing boundary observations audit | [51613446198](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446198) | success | 2026-12-24T15:20:21Z |
| ECC boundary discovery with spurious observations | [51613446168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446168) | success | 2026-12-24T15:20:26Z |
| ECC affine segment distortion audit | [51613446327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446327) | success | 2026-12-24T15:20:19Z |
| ECC full-window boundary consensus audit | [51613446172](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613446172) | success | 2026-12-24T15:20:23Z |
| ECC missing boundary observations audit | [51613218731](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218731) | success | 2026-12-24T15:19:02Z |
| ECC full-window boundary consensus audit | [51613218765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218765) | success | 2026-12-24T15:18:59Z |
| ECC full-window consensus independent holdout | [51613218670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218670) | success | 2026-12-24T15:19:01Z |
| ECC boundary discovery with spurious observations | [51613218705](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218705) | success | 2026-12-24T15:18:59Z |
| ECC affine segment distortion audit | [51613218643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218643) | success | 2026-12-24T15:19:01Z |
| ECC math validation and experiments | [51613218699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218699) | in_progress | 2026-12-24T15:18:56Z |
| ECC missing boundary observations audit | [51612646048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646048) | success | 2026-12-24T15:15:39Z |
| ECC affine segment distortion audit | [51612646102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646102) | success | 2026-12-24T15:15:33Z |
| ECC math validation and experiments | [51612646144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646144) | in_progress | 2026-12-24T15:15:31Z |
| ECC boundary discovery with spurious observations | [51612646157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646157) | success | 2026-12-24T15:15:33Z |
| ECC full-window boundary consensus audit | [51612646275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646275) | success | 2026-12-24T15:15:40Z |
| ECC full-window consensus independent holdout | [51612646111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646111) | success | 2026-12-24T15:15:48Z |
| ECC full-window boundary consensus audit | [51611790009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790009) | success | 2026-12-24T15:10:40Z |
| ECC missing boundary observations audit | [51611790041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790041) | success | 2026-12-24T15:10:41Z |
| ECC affine segment distortion audit | [51611789926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789926) | success | 2026-12-24T15:10:42Z |
| ECC full-window consensus independent holdout | [51611790042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790042) | success | 2026-12-24T15:10:53Z |
| ECC boundary discovery with spurious observations | [51611789868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789868) | success | 2026-12-24T15:10:48Z |
| ECC math validation and experiments | [51611789964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789964) | in_progress | 2026-12-24T15:22:18Z |
| ECC full-window boundary consensus audit | [51608888941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888941) | success | 2026-12-24T14:53:29Z |
| ECC boundary discovery with spurious observations | [51608889016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889016) | success | 2026-12-24T14:53:28Z |
| ECC missing boundary observations audit | [51608889189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889189) | success | 2026-12-24T14:53:30Z |
| ECC full-window consensus independent holdout | [51608889006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889006) | success | 2026-12-24T14:53:31Z |
| ECC affine segment distortion audit | [51608888912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888912) | success | 2026-12-24T14:53:31Z |
| ECC math validation and experiments | [51608888999](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888999) | success | 2026-12-24T15:07:56Z |
| ECC affine segment distortion audit | [51602863685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863685) | success | 2026-12-24T14:17:41Z |
| ECC full-window consensus independent holdout | [51602863852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863852) | success | 2026-12-24T14:17:40Z |
| ECC missing boundary observations audit | [51602863633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863633) | success | 2026-12-24T14:17:33Z |
| ECC boundary discovery with spurious observations | [51602863652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863652) | success | 2026-12-24T14:17:28Z |
| ECC full-window boundary consensus audit | [51602863687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863687) | success | 2026-12-24T14:17:29Z |
| ECC math validation and experiments | [51602863667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51602863667) | success | 2026-12-24T14:33:42Z |
| ECC math validation and experiments | [51601889966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601889966) | success | 2026-12-24T14:24:03Z |
| ECC full-window boundary consensus audit | [51601889802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601889802) | success | 2026-12-24T14:11:47Z |
| ECC affine segment distortion audit | [51601889952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601889952) | success | 2026-12-24T14:11:51Z |
| ECC full-window consensus independent holdout | [51601889798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601889798) | success | 2026-12-24T14:11:57Z |
| ECC missing boundary observations audit | [51601889787](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601889787) | success | 2026-12-24T14:11:50Z |
| ECC boundary discovery with spurious observations | [51601890019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601890019) | success | 2026-12-24T14:12:05Z |
| ECC math validation and experiments | [51601055704](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055704) | failure | 2026-12-24T14:18:54Z |
| ECC affine segment distortion audit | [51601055697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055697) | success | 2026-12-24T14:06:48Z |
| ECC missing boundary observations audit | [51601055736](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055736) | success | 2026-12-24T14:06:58Z |
| ECC boundary discovery with spurious observations | [51601055703](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055703) | success | 2026-12-24T14:06:59Z |
| ECC full-window consensus independent holdout | [51601055834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055834) | success | 2026-12-24T14:07:02Z |
| ECC full-window boundary consensus audit | [51601055798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51601055798) | success | 2026-12-24T14:07:06Z |
| ECC full-window boundary consensus audit | [51600446008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446008) | success | 2026-12-24T14:03:17Z |
| ECC boundary discovery with spurious observations | [51600446043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446043) | success | 2026-12-24T14:03:18Z |
| ECC full-window consensus independent holdout | [51600446066](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446066) | success | 2026-12-24T14:03:25Z |
| ECC missing boundary observations audit | [51600446035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51600446035) | success | 2026-12-24T14:03:20Z |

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

- JSON parse run=51613446205 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51613446205 name=ecc-source-seven-piece-visualization-51613446205
- JSON parse run=51613218699 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51613218699 name=ecc-source-seven-piece-visualization-51613218699
- JSON parse run=51612646144 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51612646144 name=ecc-source-seven-piece-visualization-51612646144
- JSON parse run=51611789964 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51611789964 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51611789964 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51611789964 name=ecc-seven-piece-quantization-robustness-51611789964
- JSON parse run=51611789964 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51611789964 name=ecc-source-seven-piece-visualization-51611789964
- JSON parse run=51611789964 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51611789964 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51611789964 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51611789964 name=ecc-trajectory-scale-audit-51611789964
- JSON parse run=51608888999 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51608888999 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51608888999 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51608888999 name=ecc-seven-piece-quantization-robustness-51608888999
- JSON parse run=51608888999 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51608888999 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51608888999 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51608888999 name=ecc-trajectory-scale-audit-51608888999
- JSON parse run=51608888999 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51608888999 name=ecc-source-seven-piece-visualization-51608888999
- JSON parse run=51602863667 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51602863667 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51602863667 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51602863667 name=ecc-seven-piece-quantization-robustness-51602863667
