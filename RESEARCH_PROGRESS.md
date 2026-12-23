# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 09:46 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**48**
- JSON 文件：**167**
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
| ECC missing boundary observations audit | [51299909519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909519) | success | 2026-12-23T09:38:32Z |
| ECC boundary discovery with spurious observations | [51299909418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909418) | success | 2026-12-23T09:38:50Z |
| ECC affine segment distortion audit | [51299909331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909331) | success | 2026-12-23T09:39:06Z |
| ECC full-window boundary consensus audit | [51299909438](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909438) | success | 2026-12-23T09:39:10Z |
| ECC full-window consensus independent holdout | [51299909414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909414) | success | 2026-12-23T09:39:20Z |
| ECC math validation and experiments | [51299909468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299909468) | in_progress | 2026-12-23T09:40:02Z |
| ECC missing boundary observations audit | [51299900944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299900944) | success | 2026-12-23T09:38:39Z |
| ECC affine segment distortion audit | [51299900930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299900930) | success | 2026-12-23T09:38:49Z |
| ECC full-window boundary consensus audit | [51299901195](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299901195) | success | 2026-12-23T09:39:12Z |
| ECC boundary discovery with spurious observations | [51299901164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299901164) | success | 2026-12-23T09:38:53Z |
| ECC full-window consensus independent holdout | [51299901005](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299901005) | success | 2026-12-23T09:39:20Z |
| ECC math validation and experiments | [51299900954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299900954) | in_progress | 2026-12-23T09:39:39Z |
| ECC missing boundary observations audit | [51299888503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888503) | success | 2026-12-23T09:38:33Z |
| ECC affine segment distortion audit | [51299888642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888642) | success | 2026-12-23T09:38:29Z |
| ECC boundary discovery with spurious observations | [51299888686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888686) | success | 2026-12-23T09:38:37Z |
| ECC full-window consensus independent holdout | [51299888479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888479) | success | 2026-12-23T09:38:50Z |
| ECC full-window boundary consensus audit | [51299888509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888509) | success | 2026-12-23T09:38:52Z |
| ECC math validation and experiments | [51299888512](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299888512) | in_progress | 2026-12-23T09:39:19Z |
| ECC full-window consensus independent holdout | [51299802652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299802652) | success | 2026-12-23T09:38:07Z |
| ECC full-window boundary consensus audit | [51299802114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299802114) | success | 2026-12-23T09:38:16Z |
| ECC boundary discovery with spurious observations | [51299802230](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299802230) | success | 2026-12-23T09:38:22Z |
| ECC missing boundary observations audit | [51299802117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299802117) | success | 2026-12-23T09:38:17Z |
| ECC affine segment distortion audit | [51299801964](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299801964) | success | 2026-12-23T09:38:12Z |
| ECC math validation and experiments | [51299802053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299802053) | in_progress | 2026-12-23T09:39:18Z |
| ECC full-window boundary consensus audit | [51299626269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626269) | success | 2026-12-23T09:37:58Z |
| ECC missing boundary observations audit | [51299626482](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626482) | success | 2026-12-23T09:37:52Z |
| ECC full-window consensus independent holdout | [51299626301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626301) | success | 2026-12-23T09:38:02Z |
| ECC math validation and experiments | [51299626496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626496) | in_progress | 2026-12-23T09:38:30Z |
| ECC affine segment distortion audit | [51299626447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626447) | success | 2026-12-23T09:37:34Z |
| ECC boundary discovery with spurious observations | [51299626544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299626544) | success | 2026-12-23T09:37:23Z |
| ECC boundary discovery with spurious observations | [51299617049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299617049) | success | 2026-12-23T09:37:11Z |
| ECC math validation and experiments | [51299617007](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299617007) | in_progress | 2026-12-23T09:38:06Z |
| ECC full-window boundary consensus audit | [51299616959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299616959) | success | 2026-12-23T09:37:56Z |
| ECC missing boundary observations audit | [51299617024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299617024) | success | 2026-12-23T09:37:35Z |
| ECC full-window consensus independent holdout | [51299617098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299617098) | success | 2026-12-23T09:37:53Z |
| ECC affine segment distortion audit | [51299617027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299617027) | success | 2026-12-23T09:37:34Z |
| ECC boundary discovery with spurious observations | [51299608425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608425) | success | 2026-12-23T09:37:12Z |
| ECC missing boundary observations audit | [51299608465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608465) | success | 2026-12-23T09:37:34Z |
| ECC full-window consensus independent holdout | [51299608422](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608422) | success | 2026-12-23T09:37:53Z |
| ECC full-window boundary consensus audit | [51299608443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608443) | success | 2026-12-23T09:37:40Z |
| ECC affine segment distortion audit | [51299608500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608500) | success | 2026-12-23T09:37:31Z |
| ECC math validation and experiments | [51299608474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299608474) | in_progress | 2026-12-23T09:37:37Z |
| ECC missing boundary observations audit | [51299601730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601730) | success | 2026-12-23T09:37:16Z |
| ECC full-window boundary consensus audit | [51299601147](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601147) | success | 2026-12-23T09:36:49Z |
| ECC affine segment distortion audit | [51299601077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601077) | success | 2026-12-23T09:37:09Z |
| ECC math validation and experiments | [51299601164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601164) | in_progress | 2026-12-23T09:37:09Z |
| ECC full-window consensus independent holdout | [51299601152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601152) | success | 2026-12-23T09:37:05Z |
| ECC boundary discovery with spurious observations | [51299601132](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299601132) | success | 2026-12-23T09:36:56Z |
| ECC missing boundary observations audit | [51299594178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299594178) | success | 2026-12-23T09:36:48Z |
| ECC affine segment distortion audit | [51299594040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299594040) | success | 2026-12-23T09:36:49Z |
| ECC full-window boundary consensus audit | [51299593974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299593974) | success | 2026-12-23T09:36:48Z |
| ECC full-window consensus independent holdout | [51299594061](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299594061) | success | 2026-12-23T09:37:04Z |
| ECC boundary discovery with spurious observations | [51299594111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299594111) | success | 2026-12-23T09:36:46Z |
| ECC math validation and experiments | [51299594404](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51299594404) | in_progress | 2026-12-23T09:45:10Z |
| ECC math validation and experiments | [51251648065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648065) | success | 2026-12-23T05:17:47Z |
| ECC full-window boundary consensus audit | [51251648176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648176) | success | 2026-12-23T04:58:51Z |
| ECC missing boundary observations audit | [51251648068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648068) | success | 2026-12-23T04:59:28Z |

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

- JSON parse run=51299909468 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299909468 name=ecc-source-seven-piece-visualization-51299909468
- JSON parse run=51299900954 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51299900954 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51299900954 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51299900954 name=ecc-trajectory-scale-audit-51299900954
- JSON parse run=51299900954 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299900954 name=ecc-source-seven-piece-visualization-51299900954
- JSON parse run=51299888512 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51299888512 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51299888512 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51299888512 name=ecc-trajectory-scale-audit-51299888512
- JSON parse run=51299888512 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299888512 name=ecc-source-seven-piece-visualization-51299888512
- JSON parse run=51299802053 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299802053 name=ecc-source-seven-piece-visualization-51299802053
- JSON parse run=51299626496 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299626496 name=ecc-source-seven-piece-visualization-51299626496
- JSON parse run=51299617007 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51299617007 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51299617007 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51299617007 name=ecc-trajectory-scale-audit-51299617007
- JSON parse run=51299617007 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299617007 name=ecc-source-seven-piece-visualization-51299617007
- JSON parse run=51299608474 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51299608474 name=ecc-source-seven-piece-visualization-51299608474
- JSON parse run=51299608474 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51299608474 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51299608474 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51299608474 name=ecc-trajectory-scale-audit-51299608474
