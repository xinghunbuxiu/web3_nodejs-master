# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 15:35 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**49**
- JSON 文件：**264**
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
| ECC full-window consensus independent holdout | [51614283582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283582) | success | 2026-12-24T15:25:35Z |
| ECC math validation and experiments | [51614283577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283577) | in_progress | 2026-12-24T15:25:07Z |
| ECC affine segment distortion audit | [51614283067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283067) | success | 2026-12-24T15:25:14Z |
| ECC full-window boundary consensus audit | [51614283051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283051) | success | 2026-12-24T15:25:16Z |
| ECC boundary discovery with spurious observations | [51614283155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283155) | success | 2026-12-24T15:25:14Z |
| ECC missing boundary observations audit | [51614283107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283107) | success | 2026-12-24T15:25:16Z |
| ECC full-window consensus independent holdout | [51613889950](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889950) | success | 2026-12-24T15:23:11Z |
| ECC missing boundary observations audit | [51613890016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613890016) | success | 2026-12-24T15:22:56Z |
| ECC affine segment distortion audit | [51613889979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889979) | success | 2026-12-24T15:22:58Z |
| ECC boundary discovery with spurious observations | [51613889958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889958) | success | 2026-12-24T15:22:57Z |
| ECC full-window boundary consensus audit | [51613889968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889968) | success | 2026-12-24T15:22:59Z |
| ECC math validation and experiments | [51613889978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889978) | in_progress | 2026-12-24T15:33:21Z |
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
| ECC math validation and experiments | [51613218699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613218699) | failure | 2026-12-24T15:31:51Z |
| ECC missing boundary observations audit | [51612646048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646048) | success | 2026-12-24T15:15:39Z |
| ECC affine segment distortion audit | [51612646102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646102) | success | 2026-12-24T15:15:33Z |
| ECC boundary discovery with spurious observations | [51612646157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646157) | success | 2026-12-24T15:15:33Z |
| ECC full-window boundary consensus audit | [51612646275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646275) | success | 2026-12-24T15:15:40Z |
| ECC full-window consensus independent holdout | [51612646111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646111) | success | 2026-12-24T15:15:48Z |
| ECC math validation and experiments | [51612646144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51612646144) | success | 2026-12-24T15:30:30Z |
| ECC full-window boundary consensus audit | [51611790009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790009) | success | 2026-12-24T15:10:40Z |
| ECC missing boundary observations audit | [51611790041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790041) | success | 2026-12-24T15:10:41Z |
| ECC affine segment distortion audit | [51611789926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789926) | success | 2026-12-24T15:10:42Z |
| ECC full-window consensus independent holdout | [51611790042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611790042) | success | 2026-12-24T15:10:53Z |
| ECC boundary discovery with spurious observations | [51611789868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789868) | success | 2026-12-24T15:10:48Z |
| ECC math validation and experiments | [51611789964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51611789964) | success | 2026-12-24T15:23:35Z |
| ECC math validation and experiments | [51608888999](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888999) | success | 2026-12-24T15:07:56Z |
| ECC full-window boundary consensus audit | [51608888941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888941) | success | 2026-12-24T14:53:29Z |
| ECC boundary discovery with spurious observations | [51608889016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889016) | success | 2026-12-24T14:53:28Z |
| ECC missing boundary observations audit | [51608889189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889189) | success | 2026-12-24T14:53:30Z |
| ECC full-window consensus independent holdout | [51608889006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608889006) | success | 2026-12-24T14:53:31Z |
| ECC affine segment distortion audit | [51608888912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51608888912) | success | 2026-12-24T14:53:31Z |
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

- JSON parse run=51614283577 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51614283577 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51614283577 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51614283577 name=ecc-trajectory-scale-audit-51614283577
- JSON parse run=51614283577 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51614283577 name=ecc-source-seven-piece-visualization-51614283577
- JSON parse run=51613889978 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51613889978 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51613889978 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51613889978 name=ecc-seven-piece-quantization-robustness-51613889978
- JSON parse run=51613889978 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51613889978 name=ecc-source-seven-piece-visualization-51613889978
- JSON parse run=51613889978 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51613889978 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51613889978 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51613889978 name=ecc-trajectory-scale-audit-51613889978
- JSON parse run=51613446205 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51613446205 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51613446205 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51613446205 name=ecc-seven-piece-quantization-robustness-51613446205
- JSON parse run=51613446205 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51613446205 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51613446205 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51613446205 name=ecc-trajectory-scale-audit-51613446205
- JSON parse run=51613446205 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51613446205 name=ecc-source-seven-piece-visualization-51613446205
- JSON parse run=51613218699 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51613218699 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51613218699 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51613218699 name=ecc-seven-piece-quantization-robustness-51613218699
