# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 03:26 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**209**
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
| ECC boundary discovery with spurious observations | [51235937090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937090) | success | 2026-12-23T03:16:45Z |
| ECC full-window boundary consensus audit | [51235937130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937130) | success | 2026-12-23T03:17:05Z |
| ECC affine segment distortion audit | [51235937107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937107) | success | 2026-12-23T03:17:02Z |
| ECC missing boundary observations audit | [51235937122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937122) | success | 2026-12-23T03:17:04Z |
| ECC full-window consensus independent holdout | [51235937151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937151) | success | 2026-12-23T03:16:55Z |
| ECC math validation and experiments | [51235937129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937129) | in_progress | 2026-12-23T03:18:01Z |
| ECC affine segment distortion audit | [51235927890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927890) | success | 2026-12-23T03:16:27Z |
| ECC full-window boundary consensus audit | [51235927891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927891) | success | 2026-12-23T03:16:45Z |
| ECC missing boundary observations audit | [51235927951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927951) | success | 2026-12-23T03:16:51Z |
| ECC boundary discovery with spurious observations | [51235927993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927993) | success | 2026-12-23T03:16:51Z |
| ECC full-window consensus independent holdout | [51235927922](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927922) | success | 2026-12-23T03:16:42Z |
| ECC math validation and experiments | [51235928035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235928035) | in_progress | 2026-12-23T03:17:43Z |
| ECC boundary discovery with spurious observations | [51235918492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918492) | success | 2026-12-23T03:16:21Z |
| ECC affine segment distortion audit | [51235918503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918503) | success | 2026-12-23T03:16:17Z |
| ECC full-window boundary consensus audit | [51235918412](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918412) | success | 2026-12-23T03:16:35Z |
| ECC full-window consensus independent holdout | [51235918532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918532) | success | 2026-12-23T03:16:34Z |
| ECC missing boundary observations audit | [51235918388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918388) | success | 2026-12-23T03:16:40Z |
| ECC math validation and experiments | [51235918450](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918450) | in_progress | 2026-12-23T03:17:23Z |
| ECC boundary discovery with spurious observations | [51235791332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791332) | success | 2026-12-23T03:16:19Z |
| ECC affine segment distortion audit | [51235791313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791313) | success | 2026-12-23T03:16:03Z |
| ECC full-window boundary consensus audit | [51235791312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791312) | success | 2026-12-23T03:16:07Z |
| ECC full-window consensus independent holdout | [51235791339](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791339) | success | 2026-12-23T03:16:31Z |
| ECC missing boundary observations audit | [51235791391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791391) | success | 2026-12-23T03:16:40Z |
| ECC math validation and experiments | [51235791321](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235791321) | in_progress | 2026-12-23T03:17:18Z |
| ECC missing boundary observations audit | [51235760702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760702) | success | 2026-12-23T03:16:23Z |
| ECC affine segment distortion audit | [51235760788](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760788) | success | 2026-12-23T03:15:48Z |
| ECC boundary discovery with spurious observations | [51235760751](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760751) | success | 2026-12-23T03:16:02Z |
| ECC full-window consensus independent holdout | [51235760845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760845) | success | 2026-12-23T03:16:04Z |
| ECC full-window boundary consensus audit | [51235760728](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760728) | success | 2026-12-23T03:16:08Z |
| ECC math validation and experiments | [51235760878](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235760878) | in_progress | 2026-12-23T03:16:57Z |
| ECC boundary discovery with spurious observations | [51235753408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753408) | success | 2026-12-23T03:15:30Z |
| ECC full-window consensus independent holdout | [51235753273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753273) | success | 2026-12-23T03:15:54Z |
| ECC missing boundary observations audit | [51235753344](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753344) | success | 2026-12-23T03:16:17Z |
| ECC affine segment distortion audit | [51235753340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753340) | success | 2026-12-23T03:15:45Z |
| ECC full-window boundary consensus audit | [51235753257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753257) | success | 2026-12-23T03:15:48Z |
| ECC math validation and experiments | [51235753245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235753245) | in_progress | 2026-12-23T03:24:38Z |
| ECC boundary discovery with spurious observations | [51235747113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747113) | success | 2026-12-23T03:15:21Z |
| ECC math validation and experiments | [51235747079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747079) | in_progress | 2026-12-23T03:16:01Z |
| ECC missing boundary observations audit | [51235747124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747124) | success | 2026-12-23T03:15:52Z |
| ECC full-window consensus independent holdout | [51235747217](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747217) | success | 2026-12-23T03:15:57Z |
| ECC affine segment distortion audit | [51235747099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747099) | success | 2026-12-23T03:15:28Z |
| ECC full-window boundary consensus audit | [51235747117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235747117) | success | 2026-12-23T03:15:43Z |
| ECC full-window consensus independent holdout | [51235741851](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741851) | success | 2026-12-23T03:15:33Z |
| ECC math validation and experiments | [51235741757](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741757) | in_progress | 2026-12-23T03:15:05Z |
| ECC boundary discovery with spurious observations | [51235741699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741699) | success | 2026-12-23T03:15:06Z |
| ECC full-window boundary consensus audit | [51235741725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741725) | success | 2026-12-23T03:15:11Z |
| ECC affine segment distortion audit | [51235741708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741708) | success | 2026-12-23T03:15:03Z |
| ECC missing boundary observations audit | [51235741722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235741722) | success | 2026-12-23T03:15:08Z |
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
| ECC math validation and experiments | [51233410722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233410722) | failure | 2026-12-23T03:19:06Z |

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

- JSON parse run=51235937129 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51235937129 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51235937129 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51235937129 name=ecc-trajectory-scale-audit-51235937129
- JSON parse run=51235937129 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51235937129 name=ecc-source-seven-piece-visualization-51235937129
- JSON parse run=51235928035 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51235928035 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51235928035 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51235928035 name=ecc-trajectory-scale-audit-51235928035
- JSON parse run=51235928035 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51235928035 name=ecc-source-seven-piece-visualization-51235928035
- JSON parse run=51235918450 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51235918450 name=ecc-source-seven-piece-visualization-51235918450
- JSON parse run=51235791321 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51235791321 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51235791321 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51235791321 name=ecc-trajectory-scale-audit-51235791321
- JSON parse run=51235791321 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51235791321 name=ecc-source-seven-piece-visualization-51235791321
- JSON parse run=51235760878 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51235760878 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51235760878 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51235760878 name=ecc-trajectory-scale-audit-51235760878
- JSON parse run=51235760878 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51235760878 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51235760878 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51235760878 name=ecc-seven-piece-quantization-robustness-51235760878
- JSON parse run=51235760878 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51235760878 name=ecc-source-seven-piece-visualization-51235760878
