# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 07:06 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**49**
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
| ECC affine segment distortion audit | [51530649384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649384) | success | 2026-12-24T06:53:35Z |
| ECC math validation and experiments | [51530649410](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649410) | in_progress | 2026-12-24T06:54:11Z |
| ECC boundary discovery with spurious observations | [51530649370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649370) | success | 2026-12-24T06:54:14Z |
| ECC full-window boundary consensus audit | [51530649401](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649401) | success | 2026-12-24T06:53:56Z |
| ECC full-window consensus independent holdout | [51530649484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649484) | success | 2026-12-24T06:54:02Z |
| ECC missing boundary observations audit | [51530649351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530649351) | success | 2026-12-24T06:54:04Z |
| ECC missing boundary observations audit | [51530410614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410614) | success | 2026-12-24T06:52:02Z |
| ECC boundary discovery with spurious observations | [51530410608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410608) | success | 2026-12-24T06:52:02Z |
| ECC affine segment distortion audit | [51530410681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410681) | success | 2026-12-24T06:52:04Z |
| ECC full-window boundary consensus audit | [51530410567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410567) | success | 2026-12-24T06:52:10Z |
| ECC full-window consensus independent holdout | [51530410613](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410613) | success | 2026-12-24T06:52:24Z |
| ECC math validation and experiments | [51530410633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51530410633) | success | 2026-12-24T07:04:28Z |
| ECC boundary discovery with spurious observations | [51529998891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998891) | success | 2026-12-24T06:50:31Z |
| ECC full-window consensus independent holdout | [51529998813](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998813) | success | 2026-12-24T06:50:37Z |
| ECC missing boundary observations audit | [51529998864](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998864) | success | 2026-12-24T06:50:45Z |
| ECC affine segment distortion audit | [51529998875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998875) | success | 2026-12-24T06:51:11Z |
| ECC full-window boundary consensus audit | [51529998876](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998876) | success | 2026-12-24T06:50:05Z |
| ECC math validation and experiments | [51529998961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529998961) | in_progress | 2026-12-24T07:04:41Z |
| ECC full-window consensus independent holdout | [51529985904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985904) | success | 2026-12-24T06:50:14Z |
| ECC boundary discovery with spurious observations | [51529985620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985620) | success | 2026-12-24T06:50:42Z |
| ECC affine segment distortion audit | [51529985676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985676) | success | 2026-12-24T06:49:22Z |
| ECC full-window boundary consensus audit | [51529985619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985619) | success | 2026-12-24T06:50:05Z |
| ECC missing boundary observations audit | [51529985657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985657) | success | 2026-12-24T06:50:05Z |
| ECC math validation and experiments | [51529985680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529985680) | failure | 2026-12-24T07:01:12Z |
| ECC math validation and experiments | [51529765504](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765504) | failure | 2026-12-24T07:00:53Z |
| ECC missing boundary observations audit | [51529765527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765527) | success | 2026-12-24T06:48:19Z |
| ECC full-window boundary consensus audit | [51529765448](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765448) | success | 2026-12-24T06:48:10Z |
| ECC affine segment distortion audit | [51529765421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765421) | success | 2026-12-24T06:47:48Z |
| ECC full-window consensus independent holdout | [51529765576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765576) | success | 2026-12-24T06:48:01Z |
| ECC boundary discovery with spurious observations | [51529765540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529765540) | success | 2026-12-24T06:47:58Z |
| ECC math validation and experiments | [51529548175](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548175) | failure | 2026-12-24T06:59:36Z |
| ECC missing boundary observations audit | [51529548195](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548195) | success | 2026-12-24T06:46:40Z |
| ECC affine segment distortion audit | [51529548296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548296) | success | 2026-12-24T06:46:40Z |
| ECC full-window consensus independent holdout | [51529548098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548098) | success | 2026-12-24T06:46:34Z |
| ECC boundary discovery with spurious observations | [51529548028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548028) | success | 2026-12-24T06:46:29Z |
| ECC full-window boundary consensus audit | [51529548130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529548130) | success | 2026-12-24T06:46:52Z |
| ECC math validation and experiments | [51529349744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349744) | success | 2026-12-24T06:59:32Z |
| ECC full-window boundary consensus audit | [51529349754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349754) | success | 2026-12-24T06:45:08Z |
| ECC full-window consensus independent holdout | [51529349779](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349779) | success | 2026-12-24T06:45:55Z |
| ECC boundary discovery with spurious observations | [51529349807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349807) | success | 2026-12-24T06:45:19Z |
| ECC missing boundary observations audit | [51529349723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349723) | success | 2026-12-24T06:45:33Z |
| ECC affine segment distortion audit | [51529349717](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529349717) | success | 2026-12-24T06:46:01Z |
| ECC math validation and experiments | [51529343628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343628) | failure | 2026-12-24T06:59:36Z |
| ECC full-window consensus independent holdout | [51529343533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343533) | success | 2026-12-24T06:45:07Z |
| ECC affine segment distortion audit | [51529343537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343537) | success | 2026-12-24T06:45:07Z |
| ECC missing boundary observations audit | [51529343524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343524) | success | 2026-12-24T06:45:08Z |
| ECC boundary discovery with spurious observations | [51529343547](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343547) | success | 2026-12-24T06:45:06Z |
| ECC full-window boundary consensus audit | [51529343543](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529343543) | success | 2026-12-24T06:45:04Z |
| ECC math validation and experiments | [51529000312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000312) | success | 2026-12-24T06:55:53Z |
| ECC boundary discovery with spurious observations | [51529000315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000315) | success | 2026-12-24T06:43:15Z |
| ECC full-window consensus independent holdout | [51529000308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000308) | success | 2026-12-24T06:43:43Z |
| ECC full-window boundary consensus audit | [51529000371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000371) | success | 2026-12-24T06:43:39Z |
| ECC missing boundary observations audit | [51529000330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000330) | success | 2026-12-24T06:43:17Z |
| ECC affine segment distortion audit | [51529000383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51529000383) | success | 2026-12-24T06:43:24Z |
| ECC math validation and experiments | [51528996102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51528996102) | success | 2026-12-24T06:57:54Z |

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

- JSON parse run=51530649410 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51530649410 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51530649410 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51530649410 name=ecc-seven-piece-quantization-robustness-51530649410
- JSON parse run=51530649410 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51530649410 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51530649410 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51530649410 name=ecc-trajectory-scale-audit-51530649410
- JSON parse run=51530649410 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51530649410 name=ecc-source-seven-piece-visualization-51530649410
- JSON parse run=51530410633 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51530410633 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51530410633 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51530410633 name=ecc-seven-piece-quantization-robustness-51530410633
- JSON parse run=51530410633 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51530410633 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51530410633 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51530410633 name=ecc-trajectory-scale-audit-51530410633
- JSON parse run=51530410633 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51530410633 name=ecc-source-seven-piece-visualization-51530410633
- JSON parse run=51529998961 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51529998961 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51529998961 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51529998961 name=ecc-seven-piece-quantization-robustness-51529998961
- JSON parse run=51529998961 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51529998961 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51529998961 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51529998961 name=ecc-trajectory-scale-audit-51529998961
- JSON parse run=51529998961 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51529998961 name=ecc-source-seven-piece-visualization-51529998961
