# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 16:16 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**50**
- JSON 文件：**250**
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
| ECC affine segment distortion audit | [51620927069](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927069) | success | 2026-12-24T16:05:01Z |
| ECC missing boundary observations audit | [51620927010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927010) | success | 2026-12-24T16:05:01Z |
| ECC full-window boundary consensus audit | [51620927097](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927097) | success | 2026-12-24T16:05:02Z |
| ECC boundary discovery with spurious observations | [51620927063](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927063) | success | 2026-12-24T16:05:17Z |
| ECC full-window consensus independent holdout | [51620927070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927070) | success | 2026-12-24T16:05:08Z |
| ECC math validation and experiments | [51620927240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620927240) | in_progress | 2026-12-24T16:14:15Z |
| ECC full-window consensus independent holdout | [51620574624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574624) | success | 2026-12-24T16:03:15Z |
| ECC boundary discovery with spurious observations | [51620574636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574636) | success | 2026-12-24T16:03:12Z |
| ECC affine segment distortion audit | [51620574726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574726) | success | 2026-12-24T16:02:55Z |
| ECC math validation and experiments | [51620574622](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574622) | in_progress | 2026-12-24T16:02:54Z |
| ECC missing boundary observations audit | [51620574654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574654) | success | 2026-12-24T16:02:57Z |
| ECC full-window boundary consensus audit | [51620574761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620574761) | success | 2026-12-24T16:02:57Z |
| ECC boundary discovery with spurious observations | [51620235031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235031) | success | 2026-12-24T16:01:03Z |
| ECC affine segment distortion audit | [51620234936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234936) | success | 2026-12-24T16:01:04Z |
| ECC missing boundary observations audit | [51620235101](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235101) | success | 2026-12-24T16:00:58Z |
| ECC full-window boundary consensus audit | [51620235044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620235044) | success | 2026-12-24T16:00:58Z |
| ECC full-window consensus independent holdout | [51620234972](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234972) | success | 2026-12-24T16:01:03Z |
| ECC math validation and experiments | [51620234949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620234949) | success | 2026-12-24T16:14:23Z |
| ECC missing boundary observations audit | [51620019243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019243) | success | 2026-12-24T15:59:39Z |
| ECC affine segment distortion audit | [51620019186](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019186) | success | 2026-12-24T15:59:39Z |
| ECC boundary discovery with spurious observations | [51620019244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019244) | success | 2026-12-24T15:59:43Z |
| ECC full-window boundary consensus audit | [51620019304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019304) | success | 2026-12-24T15:59:46Z |
| ECC full-window consensus independent holdout | [51620019287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019287) | success | 2026-12-24T15:59:48Z |
| ECC math validation and experiments | [51620019223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51620019223) | in_progress | 2026-12-24T16:14:27Z |
| ECC full-window boundary consensus audit | [51618984823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984823) | success | 2026-12-24T15:53:15Z |
| ECC affine segment distortion audit | [51618984782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984782) | success | 2026-12-24T15:53:21Z |
| ECC boundary discovery with spurious observations | [51618984726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984726) | success | 2026-12-24T15:53:21Z |
| ECC full-window consensus independent holdout | [51618984743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984743) | success | 2026-12-24T15:53:27Z |
| ECC missing boundary observations audit | [51618984763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984763) | success | 2026-12-24T15:53:18Z |
| ECC math validation and experiments | [51618984737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618984737) | success | 2026-12-24T16:08:58Z |
| ECC math validation and experiments | [51618494503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494503) | success | 2026-12-24T16:02:38Z |
| ECC full-window consensus independent holdout | [51618494428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494428) | success | 2026-12-24T15:50:28Z |
| ECC boundary discovery with spurious observations | [51618494375](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494375) | success | 2026-12-24T15:50:24Z |
| ECC full-window boundary consensus audit | [51618494425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494425) | success | 2026-12-24T15:50:22Z |
| ECC affine segment distortion audit | [51618494436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494436) | success | 2026-12-24T15:50:23Z |
| ECC missing boundary observations audit | [51618494333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618494333) | success | 2026-12-24T15:50:22Z |
| ECC full-window boundary consensus audit | [51618226255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226255) | success | 2026-12-24T15:48:42Z |
| ECC affine segment distortion audit | [51618226488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226488) | success | 2026-12-24T15:48:43Z |
| ECC math validation and experiments | [51618226237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226237) | success | 2026-12-24T16:04:45Z |
| ECC boundary discovery with spurious observations | [51618226289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226289) | success | 2026-12-24T15:48:44Z |
| ECC full-window consensus independent holdout | [51618226317](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226317) | success | 2026-12-24T15:48:53Z |
| ECC missing boundary observations audit | [51618226436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51618226436) | success | 2026-12-24T15:48:42Z |
| ECC full-window consensus independent holdout | [51614283582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283582) | success | 2026-12-24T15:25:35Z |
| ECC affine segment distortion audit | [51614283067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283067) | success | 2026-12-24T15:25:14Z |
| ECC full-window boundary consensus audit | [51614283051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283051) | success | 2026-12-24T15:25:16Z |
| ECC boundary discovery with spurious observations | [51614283155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283155) | success | 2026-12-24T15:25:14Z |
| ECC missing boundary observations audit | [51614283107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283107) | success | 2026-12-24T15:25:16Z |
| ECC math validation and experiments | [51614283577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51614283577) | success | 2026-12-24T15:37:25Z |
| ECC full-window consensus independent holdout | [51613889950](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889950) | success | 2026-12-24T15:23:11Z |
| ECC missing boundary observations audit | [51613890016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613890016) | success | 2026-12-24T15:22:56Z |
| ECC affine segment distortion audit | [51613889979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889979) | success | 2026-12-24T15:22:58Z |
| ECC boundary discovery with spurious observations | [51613889958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889958) | success | 2026-12-24T15:22:57Z |
| ECC full-window boundary consensus audit | [51613889968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51613889968) | success | 2026-12-24T15:22:59Z |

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

- JSON parse run=51620927240 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51620927240 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51620927240 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51620927240 name=ecc-seven-piece-quantization-robustness-51620927240
- JSON parse run=51620927240 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51620927240 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51620927240 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51620927240 name=ecc-trajectory-scale-audit-51620927240
- JSON parse run=51620927240 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51620927240 name=ecc-source-seven-piece-visualization-51620927240
- JSON parse run=51620574622 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51620574622 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51620574622 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51620574622 name=ecc-trajectory-scale-audit-51620574622
- JSON parse run=51620574622 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51620574622 name=ecc-source-seven-piece-visualization-51620574622
- JSON parse run=51620234949 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51620234949 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51620234949 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51620234949 name=ecc-trajectory-scale-audit-51620234949
- JSON parse run=51620234949 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51620234949 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51620234949 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51620234949 name=ecc-seven-piece-quantization-robustness-51620234949
- JSON parse run=51620234949 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51620234949 name=ecc-source-seven-piece-visualization-51620234949
- JSON parse run=51620019223 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51620019223 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51620019223 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51620019223 name=ecc-seven-piece-quantization-robustness-51620019223
