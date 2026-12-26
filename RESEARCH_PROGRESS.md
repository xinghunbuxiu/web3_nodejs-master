# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 15:01 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**51**
- 成功运行：**45**
- JSON 文件：**232**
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
| ECC full-window boundary consensus audit | [51964235683](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235683) | success | 2026-12-26T14:55:02Z |
| ECC missing boundary observations audit | [51964235737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235737) | success | 2026-12-26T14:55:02Z |
| ECC boundary discovery with spurious observations | [51964235680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235680) | success | 2026-12-26T14:55:02Z |
| ECC math validation and experiments | [51964235675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235675) | in_progress | 2026-12-26T14:54:48Z |
| ECC full-window consensus independent holdout | [51964235765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235765) | success | 2026-12-26T14:55:13Z |
| ECC affine segment distortion audit | [51964235742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51964235742) | success | 2026-12-26T14:55:08Z |
| ECC full-window boundary consensus audit | [51963754942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754942) | success | 2026-12-26T14:50:46Z |
| ECC missing boundary observations audit | [51963754956](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754956) | success | 2026-12-26T14:50:49Z |
| ECC boundary discovery with spurious observations | [51963755222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963755222) | success | 2026-12-26T14:50:46Z |
| ECC math validation and experiments | [51963754944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754944) | in_progress | 2026-12-26T14:50:34Z |
| ECC full-window consensus independent holdout | [51963754969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754969) | success | 2026-12-26T14:50:57Z |
| ECC affine segment distortion audit | [51963754951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963754951) | success | 2026-12-26T14:50:54Z |
| ECC missing boundary observations audit | [51963382361](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382361) | success | 2026-12-26T14:47:27Z |
| ECC affine segment distortion audit | [51963382306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382306) | success | 2026-12-26T14:47:30Z |
| ECC boundary discovery with spurious observations | [51963382258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382258) | success | 2026-12-26T14:47:27Z |
| ECC full-window boundary consensus audit | [51963382319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382319) | success | 2026-12-26T14:47:34Z |
| ECC full-window consensus independent holdout | [51963382287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382287) | success | 2026-12-26T14:47:50Z |
| ECC math validation and experiments | [51963382370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963382370) | success | 2026-12-26T14:59:25Z |
| ECC missing boundary observations audit | [51963360110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360110) | success | 2026-12-26T14:47:21Z |
| ECC full-window boundary consensus audit | [51963360135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360135) | success | 2026-12-26T14:47:21Z |
| ECC affine segment distortion audit | [51963360148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360148) | success | 2026-12-26T14:47:18Z |
| ECC boundary discovery with spurious observations | [51963360177](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360177) | success | 2026-12-26T14:47:21Z |
| ECC full-window consensus independent holdout | [51963360140](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360140) | success | 2026-12-26T14:47:27Z |
| ECC math validation and experiments | [51963360170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51963360170) | in_progress | 2026-12-26T14:59:59Z |
| ECC missing boundary observations audit | [51961059255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059255) | success | 2026-12-26T14:27:17Z |
| ECC affine segment distortion audit | [51961059445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059445) | success | 2026-12-26T14:27:22Z |
| ECC boundary discovery with spurious observations | [51961059252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059252) | success | 2026-12-26T14:27:27Z |
| ECC full-window consensus independent holdout | [51961059261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059261) | success | 2026-12-26T14:27:39Z |
| ECC full-window boundary consensus audit | [51961059391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059391) | success | 2026-12-26T14:27:48Z |
| ECC math validation and experiments | [51961059276](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961059276) | failure | 2026-12-26T14:43:57Z |
| ECC affine segment distortion audit | [51961049750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049750) | success | 2026-12-26T14:27:04Z |
| ECC missing boundary observations audit | [51961049746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049746) | success | 2026-12-26T14:27:04Z |
| ECC full-window boundary consensus audit | [51961049802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049802) | success | 2026-12-26T14:27:09Z |
| ECC boundary discovery with spurious observations | [51961049837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049837) | success | 2026-12-26T14:27:23Z |
| ECC full-window consensus independent holdout | [51961049765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049765) | success | 2026-12-26T14:27:33Z |
| ECC math validation and experiments | [51961049846](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961049846) | success | 2026-12-26T14:43:07Z |
| ECC boundary discovery with spurious observations | [51961045575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045575) | success | 2026-12-26T14:27:06Z |
| ECC affine segment distortion audit | [51961045582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045582) | success | 2026-12-26T14:27:00Z |
| ECC missing boundary observations audit | [51961045555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045555) | success | 2026-12-26T14:27:09Z |
| ECC full-window boundary consensus audit | [51961045533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045533) | success | 2026-12-26T14:27:12Z |
| ECC full-window consensus independent holdout | [51961045570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045570) | success | 2026-12-26T14:27:14Z |
| ECC math validation and experiments | [51961045567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51961045567) | failure | 2026-12-26T14:44:29Z |
| ECC missing boundary observations audit | [51960267639](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267639) | success | 2026-12-26T14:20:26Z |
| ECC full-window boundary consensus audit | [51960267628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267628) | success | 2026-12-26T14:20:24Z |
| ECC full-window consensus independent holdout | [51960267648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267648) | success | 2026-12-26T14:20:39Z |
| ECC boundary discovery with spurious observations | [51960267690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267690) | success | 2026-12-26T14:20:47Z |
| ECC affine segment distortion audit | [51960267838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267838) | success | 2026-12-26T14:20:53Z |
| ECC math validation and experiments | [51960267638](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51960267638) | failure | 2026-12-26T14:31:13Z |
| ECC boundary discovery with spurious observations | [51959974750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959974750) | success | 2026-12-26T14:17:47Z |
| ECC full-window boundary consensus audit | [51959974782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959974782) | success | 2026-12-26T14:17:54Z |
| ECC affine segment distortion audit | [51959974759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959974759) | success | 2026-12-26T14:17:51Z |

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

- JSON parse run=51964235675 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51964235675 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51964235675 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51964235675 name=ecc-trajectory-scale-audit-51964235675
- JSON parse run=51964235675 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51964235675 name=ecc-source-seven-piece-visualization-51964235675
- JSON parse run=51963754944 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51963754944 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51963754944 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51963754944 name=ecc-seven-piece-quantization-robustness-51963754944
- JSON parse run=51963754944 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51963754944 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51963754944 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51963754944 name=ecc-trajectory-scale-audit-51963754944
- JSON parse run=51963754944 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51963754944 name=ecc-source-seven-piece-visualization-51963754944
- JSON parse run=51963382370 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51963382370 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51963382370 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51963382370 name=ecc-trajectory-scale-audit-51963382370
- JSON parse run=51963382370 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51963382370 name=ecc-source-seven-piece-visualization-51963382370
- JSON parse run=51963382370 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51963382370 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51963382370 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51963382370 name=ecc-seven-piece-quantization-robustness-51963382370
- JSON parse run=51963360170 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51963360170 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51963360170 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51963360170 name=ecc-seven-piece-quantization-robustness-51963360170
