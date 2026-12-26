# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 07:01 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**51**
- JSON 文件：**308**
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
| ECC math validation and experiments | [51911411864](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411864) | queued | 2026-12-26T06:59:23Z |
| ECC affine segment distortion audit | [51911411850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411850) | success | 2026-12-26T06:49:15Z |
| ECC missing boundary observations audit | [51911411894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411894) | success | 2026-12-26T06:49:15Z |
| ECC boundary discovery with spurious observations | [51911411813](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411813) | success | 2026-12-26T06:49:12Z |
| ECC full-window boundary consensus audit | [51911411862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411862) | success | 2026-12-26T06:49:30Z |
| ECC full-window consensus independent holdout | [51911411883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911411883) | success | 2026-12-26T06:49:36Z |
| ECC full-window boundary consensus audit | [51911408008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408008) | success | 2026-12-26T06:48:56Z |
| ECC missing boundary observations audit | [51911408021](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408021) | success | 2026-12-26T06:49:04Z |
| ECC affine segment distortion audit | [51911408061](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408061) | success | 2026-12-26T06:49:01Z |
| ECC boundary discovery with spurious observations | [51911408026](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408026) | success | 2026-12-26T06:49:05Z |
| ECC full-window consensus independent holdout | [51911408037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408037) | success | 2026-12-26T06:49:11Z |
| ECC math validation and experiments | [51911408010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911408010) | in_progress | 2026-12-26T06:59:17Z |
| ECC full-window consensus independent holdout | [51911335560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335560) | success | 2026-12-26T06:48:21Z |
| ECC boundary discovery with spurious observations | [51911335557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335557) | success | 2026-12-26T06:48:29Z |
| ECC full-window boundary consensus audit | [51911335565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335565) | success | 2026-12-26T06:48:18Z |
| ECC missing boundary observations audit | [51911335573](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335573) | success | 2026-12-26T06:48:16Z |
| ECC affine segment distortion audit | [51911335577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335577) | success | 2026-12-26T06:48:13Z |
| ECC math validation and experiments | [51911335549](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911335549) | success | 2026-12-26T06:58:55Z |
| ECC affine segment distortion audit | [51911229771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229771) | success | 2026-12-26T06:47:17Z |
| ECC boundary discovery with spurious observations | [51911229769](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229769) | success | 2026-12-26T06:47:23Z |
| ECC full-window consensus independent holdout | [51911229796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229796) | success | 2026-12-26T06:47:28Z |
| ECC full-window boundary consensus audit | [51911229819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229819) | success | 2026-12-26T06:47:29Z |
| ECC missing boundary observations audit | [51911229765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229765) | success | 2026-12-26T06:47:19Z |
| ECC math validation and experiments | [51911229855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51911229855) | in_progress | 2026-12-26T06:57:59Z |
| ECC full-window consensus independent holdout | [51909056735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056735) | success | 2026-12-26T06:26:50Z |
| ECC boundary discovery with spurious observations | [51909056734](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056734) | success | 2026-12-26T06:26:41Z |
| ECC affine segment distortion audit | [51909056777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056777) | success | 2026-12-26T06:26:39Z |
| ECC missing boundary observations audit | [51909056870](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056870) | success | 2026-12-26T06:26:39Z |
| ECC full-window boundary consensus audit | [51909056768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056768) | success | 2026-12-26T06:26:39Z |
| ECC math validation and experiments | [51909056786](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51909056786) | success | 2026-12-26T06:42:28Z |
| ECC missing boundary observations audit | [51902287252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287252) | success | 2026-12-26T05:21:35Z |
| ECC full-window boundary consensus audit | [51902287243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287243) | success | 2026-12-26T05:21:40Z |
| ECC boundary discovery with spurious observations | [51902287280](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287280) | success | 2026-12-26T05:21:40Z |
| ECC affine segment distortion audit | [51902287260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287260) | success | 2026-12-26T05:21:37Z |
| ECC full-window consensus independent holdout | [51902287246](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287246) | success | 2026-12-26T05:21:44Z |
| ECC math validation and experiments | [51902287608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902287608) | success | 2026-12-26T05:31:42Z |
| ECC full-window consensus independent holdout | [51902178231](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178231) | success | 2026-12-26T05:20:44Z |
| ECC boundary discovery with spurious observations | [51902178269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178269) | success | 2026-12-26T05:20:39Z |
| ECC missing boundary observations audit | [51902178265](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178265) | success | 2026-12-26T05:20:37Z |
| ECC full-window boundary consensus audit | [51902178280](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178280) | success | 2026-12-26T05:20:40Z |
| ECC affine segment distortion audit | [51902178210](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178210) | success | 2026-12-26T05:20:38Z |
| ECC math validation and experiments | [51902178344](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51902178344) | failure | 2026-12-26T05:33:06Z |
| ECC math validation and experiments | [51897381049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897381049) | success | 2026-12-26T04:50:26Z |
| ECC boundary discovery with spurious observations | [51897380962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897380962) | success | 2026-12-26T04:34:35Z |
| ECC missing boundary observations audit | [51897381000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897381000) | success | 2026-12-26T04:34:32Z |
| ECC full-window boundary consensus audit | [51897380973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897380973) | success | 2026-12-26T04:34:33Z |
| ECC full-window consensus independent holdout | [51897381043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897381043) | success | 2026-12-26T04:34:40Z |
| ECC affine segment distortion audit | [51897380970](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51897380970) | success | 2026-12-26T04:34:40Z |
| ECC math validation and experiments | [51896550324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550324) | success | 2026-12-26T04:43:48Z |
| ECC affine segment distortion audit | [51896550365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550365) | success | 2026-12-26T04:26:35Z |
| ECC missing boundary observations audit | [51896550375](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550375) | success | 2026-12-26T04:26:36Z |
| ECC boundary discovery with spurious observations | [51896550381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550381) | success | 2026-12-26T04:26:37Z |
| ECC full-window boundary consensus audit | [51896550346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550346) | success | 2026-12-26T04:26:49Z |
| ECC full-window consensus independent holdout | [51896550338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896550338) | success | 2026-12-26T04:26:49Z |
| ECC math validation and experiments | [51896423373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51896423373) | success | 2026-12-26T04:41:27Z |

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

- JSON parse run=51911411864 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51911411864 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51911411864 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51911411864 name=ecc-trajectory-scale-audit-51911411864
- JSON parse run=51911411864 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51911411864 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51911411864 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51911411864 name=ecc-seven-piece-quantization-robustness-51911411864
- JSON parse run=51911411864 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51911411864 name=ecc-source-seven-piece-visualization-51911411864
- JSON parse run=51911408010 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51911408010 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51911408010 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51911408010 name=ecc-seven-piece-quantization-robustness-51911408010
- JSON parse run=51911408010 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51911408010 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51911408010 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51911408010 name=ecc-trajectory-scale-audit-51911408010
- JSON parse run=51911408010 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51911408010 name=ecc-source-seven-piece-visualization-51911408010
- JSON parse run=51911335549 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51911335549 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51911335549 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51911335549 name=ecc-seven-piece-quantization-robustness-51911335549
- JSON parse run=51911335549 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51911335549 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51911335549 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51911335549 name=ecc-trajectory-scale-audit-51911335549
- JSON parse run=51911335549 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51911335549 name=ecc-source-seven-piece-visualization-51911335549
