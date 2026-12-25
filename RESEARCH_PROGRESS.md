# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 04:56 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**51**
- JSON 文件：**289**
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
| ECC math validation and experiments | [51726682041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726682041) | in_progress | 2026-12-25T04:45:56Z |
| ECC boundary discovery with spurious observations | [51726681993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726681993) | success | 2026-12-25T04:45:37Z |
| ECC missing boundary observations audit | [51726681961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726681961) | success | 2026-12-25T04:45:50Z |
| ECC full-window consensus independent holdout | [51726681950](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726681950) | success | 2026-12-25T04:45:53Z |
| ECC affine segment distortion audit | [51726682024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726682024) | success | 2026-12-25T04:45:38Z |
| ECC full-window boundary consensus audit | [51726681978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726681978) | success | 2026-12-25T04:46:07Z |
| ECC full-window boundary consensus audit | [51726669243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669243) | success | 2026-12-25T04:45:37Z |
| ECC full-window consensus independent holdout | [51726669301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669301) | success | 2026-12-25T04:45:44Z |
| ECC affine segment distortion audit | [51726669249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669249) | success | 2026-12-25T04:45:35Z |
| ECC missing boundary observations audit | [51726669519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669519) | success | 2026-12-25T04:45:36Z |
| ECC boundary discovery with spurious observations | [51726669270](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669270) | success | 2026-12-25T04:45:34Z |
| ECC math validation and experiments | [51726669216](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726669216) | in_progress | 2026-12-25T04:45:27Z |
| ECC full-window consensus independent holdout | [51726034802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034802) | success | 2026-12-25T04:40:35Z |
| ECC missing boundary observations audit | [51726034202](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034202) | success | 2026-12-25T04:40:29Z |
| ECC full-window boundary consensus audit | [51726034111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034111) | success | 2026-12-25T04:40:25Z |
| ECC boundary discovery with spurious observations | [51726034193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034193) | success | 2026-12-25T04:40:27Z |
| ECC affine segment distortion audit | [51726034141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034141) | success | 2026-12-25T04:40:27Z |
| ECC math validation and experiments | [51726034130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51726034130) | success | 2026-12-25T04:53:03Z |
| ECC affine segment distortion audit | [51725956034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956034) | success | 2026-12-25T04:39:46Z |
| ECC full-window boundary consensus audit | [51725956039](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956039) | success | 2026-12-25T04:39:47Z |
| ECC missing boundary observations audit | [51725956092](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956092) | success | 2026-12-25T04:39:46Z |
| ECC full-window consensus independent holdout | [51725956053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956053) | success | 2026-12-25T04:40:01Z |
| ECC boundary discovery with spurious observations | [51725956047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956047) | success | 2026-12-25T04:39:55Z |
| ECC math validation and experiments | [51725956022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51725956022) | in_progress | 2026-12-25T04:54:31Z |
| ECC missing boundary observations audit | [51724308067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308067) | success | 2026-12-25T04:26:29Z |
| ECC affine segment distortion audit | [51724308087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308087) | success | 2026-12-25T04:26:27Z |
| ECC full-window consensus independent holdout | [51724308058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308058) | success | 2026-12-25T04:26:35Z |
| ECC boundary discovery with spurious observations | [51724308094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308094) | success | 2026-12-25T04:26:36Z |
| ECC full-window boundary consensus audit | [51724308088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308088) | success | 2026-12-25T04:26:38Z |
| ECC math validation and experiments | [51724308080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51724308080) | success | 2026-12-25T04:36:03Z |
| ECC full-window boundary consensus audit | [51723232990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232990) | success | 2026-12-25T04:17:47Z |
| ECC boundary discovery with spurious observations | [51723233031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723233031) | success | 2026-12-25T04:17:47Z |
| ECC affine segment distortion audit | [51723232961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232961) | success | 2026-12-25T04:17:43Z |
| ECC missing boundary observations audit | [51723232989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232989) | success | 2026-12-25T04:17:51Z |
| ECC full-window consensus independent holdout | [51723232987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232987) | success | 2026-12-25T04:17:51Z |
| ECC math validation and experiments | [51723232993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51723232993) | success | 2026-12-25T04:34:04Z |
| ECC full-window consensus independent holdout | [51717979962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979962) | success | 2026-12-25T03:35:43Z |
| ECC missing boundary observations audit | [51717980116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717980116) | success | 2026-12-25T03:35:35Z |
| ECC full-window boundary consensus audit | [51717979961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979961) | success | 2026-12-25T03:35:37Z |
| ECC math validation and experiments | [51717979917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979917) | success | 2026-12-25T03:48:11Z |
| ECC affine segment distortion audit | [51717979874](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979874) | success | 2026-12-25T03:35:14Z |
| ECC boundary discovery with spurious observations | [51717979879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717979879) | success | 2026-12-25T03:35:35Z |
| ECC affine segment distortion audit | [51717973031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973031) | success | 2026-12-25T03:35:14Z |
| ECC boundary discovery with spurious observations | [51717972989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972989) | success | 2026-12-25T03:35:15Z |
| ECC missing boundary observations audit | [51717972994](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972994) | success | 2026-12-25T03:35:15Z |
| ECC full-window boundary consensus audit | [51717973010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973010) | success | 2026-12-25T03:35:13Z |
| ECC full-window consensus independent holdout | [51717973086](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717973086) | success | 2026-12-25T03:35:34Z |
| ECC math validation and experiments | [51717972986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51717972986) | success | 2026-12-25T03:46:40Z |
| ECC math validation and experiments | [51714183929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714183929) | failure | 2026-12-25T03:17:23Z |
| ECC affine segment distortion audit | [51714184081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184081) | success | 2026-12-25T03:05:51Z |
| ECC full-window consensus independent holdout | [51714184052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184052) | success | 2026-12-25T03:06:00Z |
| ECC boundary discovery with spurious observations | [51714184011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184011) | success | 2026-12-25T03:05:57Z |
| ECC missing boundary observations audit | [51714184024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184024) | success | 2026-12-25T03:05:54Z |
| ECC full-window boundary consensus audit | [51714184051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714184051) | success | 2026-12-25T03:05:34Z |
| ECC math validation and experiments | [51714178730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51714178730) | success | 2026-12-25T03:17:16Z |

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

- JSON parse run=51726682041 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51726682041 name=ecc-source-seven-piece-visualization-51726682041
- JSON parse run=51726669216 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51726669216 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51726669216 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51726669216 name=ecc-trajectory-scale-audit-51726669216
- JSON parse run=51726669216 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51726669216 name=ecc-source-seven-piece-visualization-51726669216
- JSON parse run=51726669216 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51726669216 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51726669216 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51726669216 name=ecc-seven-piece-quantization-robustness-51726669216
- JSON parse run=51726034130 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51726034130 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51726034130 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51726034130 name=ecc-seven-piece-quantization-robustness-51726034130
- JSON parse run=51726034130 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51726034130 name=ecc-source-seven-piece-visualization-51726034130
- JSON parse run=51726034130 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51726034130 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51726034130 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51726034130 name=ecc-trajectory-scale-audit-51726034130
- JSON parse run=51725956022 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51725956022 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51725956022 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51725956022 name=ecc-seven-piece-quantization-robustness-51725956022
- JSON parse run=51725956022 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51725956022 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51725956022 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51725956022 name=ecc-trajectory-scale-audit-51725956022
