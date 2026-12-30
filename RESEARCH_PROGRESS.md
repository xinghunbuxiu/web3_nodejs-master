# ECC 研究进展（自动汇总）

> 生成时间：2026-12-30 03:47 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**47**
- 成功运行：**40**
- JSON 文件：**199**
- 原始记录：**36769**
- 有效记录：**6552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1772 | 70.7% | 1.00 |
| 4 | 1924 | 91.6% | 1.00 |
| 5 | 1612 | 97.1% | 1.00 |
| 6 | 1244 | 98.2% | 1.00 |

- 总体 Top-1：**88.6%**（5802/6552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（4549/4780）
- 错误排名中 score margin 为 0：**669/750**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**4000**
- 接受：**2852**；拒绝：**1148**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2852/2852）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 992 | 644 | 100.0% |
| 4 | 1232 | 968 | 100.0% |
| 5 | 960 | 708 | 100.0% |
| 6 | 816 | 532 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [52672226482](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226482) | success | 2026-12-30T03:36:15Z |
| ECC full-window boundary consensus audit | [52672226391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226391) | success | 2026-12-30T03:36:33Z |
| ECC affine segment distortion audit | [52672226389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226389) | success | 2026-12-30T03:36:34Z |
| ECC full-window consensus independent holdout | [52672226388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226388) | success | 2026-12-30T03:36:32Z |
| ECC boundary discovery with spurious observations | [52672226375](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226375) | success | 2026-12-30T03:36:30Z |
| ECC math validation and experiments | [52672226314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672226314) | in_progress | 2026-12-30T03:46:52Z |
| ECC boundary discovery with spurious observations | [52672222269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672222269) | success | 2026-12-30T03:36:07Z |
| ECC missing boundary observations audit | [52672222259](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672222259) | success | 2026-12-30T03:36:08Z |
| ECC affine segment distortion audit | [52672222264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672222264) | success | 2026-12-30T03:36:18Z |
| ECC full-window consensus independent holdout | [52672222268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672222268) | success | 2026-12-30T03:36:37Z |
| ECC full-window boundary consensus audit | [52672222263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672222263) | success | 2026-12-30T03:36:20Z |
| ECC full-window consensus independent holdout | [52672021072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672021072) | success | 2026-12-30T03:34:46Z |
| ECC full-window boundary consensus audit | [52672020997](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672020997) | success | 2026-12-30T03:34:56Z |
| ECC missing boundary observations audit | [52672020988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672020988) | success | 2026-12-30T03:35:09Z |
| ECC boundary discovery with spurious observations | [52672021018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672021018) | success | 2026-12-30T03:35:17Z |
| ECC affine segment distortion audit | [52672021244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672021244) | success | 2026-12-30T03:35:37Z |
| ECC math validation and experiments | [52672021079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52672021079) | failure | 2026-12-30T03:46:48Z |
| ECC full-window boundary consensus audit | [52671976726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671976726) | success | 2026-12-30T03:34:41Z |
| ECC full-window consensus independent holdout | [52671976735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671976735) | success | 2026-12-30T03:34:49Z |
| ECC boundary discovery with spurious observations | [52671976773](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671976773) | success | 2026-12-30T03:34:25Z |
| ECC missing boundary observations audit | [52671977125](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671977125) | success | 2026-12-30T03:35:01Z |
| ECC affine segment distortion audit | [52671976925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671976925) | success | 2026-12-30T03:35:06Z |
| ECC math validation and experiments | [52671976823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671976823) | in_progress | 2026-12-30T03:46:48Z |
| ECC full-window consensus independent holdout | [52671971459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971459) | success | 2026-12-30T03:34:45Z |
| ECC affine segment distortion audit | [52671971409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971409) | success | 2026-12-30T03:34:46Z |
| ECC boundary discovery with spurious observations | [52671971463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971463) | success | 2026-12-30T03:34:43Z |
| ECC missing boundary observations audit | [52671971392](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971392) | success | 2026-12-30T03:34:35Z |
| ECC full-window boundary consensus audit | [52671971436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971436) | success | 2026-12-30T03:34:33Z |
| ECC math validation and experiments | [52671971431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671971431) | failure | 2026-12-30T03:46:45Z |
| ECC missing boundary observations audit | [52671968516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968516) | success | 2026-12-30T03:34:30Z |
| ECC full-window consensus independent holdout | [52671968501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968501) | success | 2026-12-30T03:34:27Z |
| ECC full-window boundary consensus audit | [52671968591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968591) | success | 2026-12-30T03:34:16Z |
| ECC boundary discovery with spurious observations | [52671968504](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968504) | success | 2026-12-30T03:34:16Z |
| ECC affine segment distortion audit | [52671968623](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968623) | success | 2026-12-30T03:34:18Z |
| ECC math validation and experiments | [52671968522](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52671968522) | failure | 2026-12-30T03:43:55Z |
| ECC affine segment distortion audit | [52287457147](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457147) | success | 2026-12-28T11:43:46Z |
| ECC boundary discovery with spurious observations | [52287457284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457284) | success | 2026-12-28T11:43:51Z |
| ECC missing boundary observations audit | [52287457168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457168) | success | 2026-12-28T11:43:30Z |
| ECC math validation and experiments | [52287457070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457070) | failure | 2026-12-28T11:57:53Z |
| ECC full-window consensus independent holdout | [52287457080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457080) | success | 2026-12-28T11:43:32Z |
| ECC full-window boundary consensus audit | [52287457238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287457238) | success | 2026-12-28T11:43:36Z |
| ECC math validation and experiments | [52287447023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447023) | failure | 2026-12-28T11:56:59Z |
| ECC boundary discovery with spurious observations | [52287447025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447025) | success | 2026-12-28T11:42:17Z |
| ECC affine segment distortion audit | [52287446992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287446992) | success | 2026-12-28T11:42:24Z |
| ECC missing boundary observations audit | [52287447068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447068) | success | 2026-12-28T11:42:38Z |
| ECC full-window consensus independent holdout | [52287446980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287446980) | success | 2026-12-28T11:42:36Z |
| ECC full-window boundary consensus audit | [52287447015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52287447015) | success | 2026-12-28T11:42:31Z |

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

- JSON parse run=52672226314 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52672226314 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52672226314 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52672226314 name=ecc-seven-piece-quantization-robustness-52672226314
- JSON parse run=52672226314 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52672226314 name=ecc-source-seven-piece-visualization-52672226314
- JSON parse run=52672021079 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52672021079 name=ecc-source-seven-piece-visualization-52672021079
- JSON parse run=52672021079 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52672021079 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52672021079 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52672021079 name=ecc-seven-piece-quantization-robustness-52672021079
- JSON parse run=52671976823 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52671976823 name=ecc-source-seven-piece-visualization-52671976823
- JSON parse run=52671976823 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52671976823 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52671976823 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52671976823 name=ecc-seven-piece-quantization-robustness-52671976823
- JSON parse run=52671971431 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52671971431 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52671971431 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52671971431 name=ecc-trajectory-scale-audit-52671971431
- JSON parse run=52671971431 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52671971431 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52671971431 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52671971431 name=ecc-seven-piece-quantization-robustness-52671971431
- JSON parse run=52671968522 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52671968522 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52671968522 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52671968522 name=ecc-seven-piece-quantization-robustness-52671968522
