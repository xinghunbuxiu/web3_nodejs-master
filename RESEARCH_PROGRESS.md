# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 00:45 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**171**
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
| ECC full-window boundary consensus audit | [52193707393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707393) | success | 2026-12-28T00:34:48Z |
| ECC affine segment distortion audit | [52193707275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707275) | success | 2026-12-28T00:34:47Z |
| ECC boundary discovery with spurious observations | [52193707300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707300) | success | 2026-12-28T00:34:33Z |
| ECC missing boundary observations audit | [52193707279](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707279) | success | 2026-12-28T00:34:38Z |
| ECC full-window consensus independent holdout | [52193707268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707268) | success | 2026-12-28T00:34:39Z |
| ECC math validation and experiments | [52193707332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707332) | in_progress | 2026-12-28T00:39:19Z |
| ECC full-window consensus independent holdout | [52193701911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193701911) | success | 2026-12-28T00:33:44Z |
| ECC full-window boundary consensus audit | [52193702119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193702119) | success | 2026-12-28T00:33:18Z |
| ECC missing boundary observations audit | [52193701998](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193701998) | success | 2026-12-28T00:33:00Z |
| ECC boundary discovery with spurious observations | [52193701867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193701867) | success | 2026-12-28T00:33:09Z |
| ECC affine segment distortion audit | [52193701781](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193701781) | success | 2026-12-28T00:32:58Z |
| ECC math validation and experiments | [52193701885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193701885) | in_progress | 2026-12-28T00:38:15Z |
| ECC affine segment distortion audit | [52193691802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691802) | success | 2026-12-28T00:31:27Z |
| ECC full-window boundary consensus audit | [52193691820](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691820) | success | 2026-12-28T00:31:32Z |
| ECC boundary discovery with spurious observations | [52193691837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691837) | success | 2026-12-28T00:31:31Z |
| ECC full-window consensus independent holdout | [52193691763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691763) | success | 2026-12-28T00:31:44Z |
| ECC missing boundary observations audit | [52193691808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691808) | success | 2026-12-28T00:31:40Z |
| ECC math validation and experiments | [52193691822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193691822) | in_progress | 2026-12-28T00:37:23Z |
| ECC boundary discovery with spurious observations | [52193687647](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687647) | success | 2026-12-28T00:30:27Z |
| ECC full-window consensus independent holdout | [52193687642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687642) | success | 2026-12-28T00:30:38Z |
| ECC affine segment distortion audit | [52193687606](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687606) | success | 2026-12-28T00:30:10Z |
| ECC missing boundary observations audit | [52193687648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687648) | success | 2026-12-28T00:30:22Z |
| ECC full-window boundary consensus audit | [52193687665](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687665) | success | 2026-12-28T00:31:02Z |
| ECC math validation and experiments | [52193687621](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193687621) | in_progress | 2026-12-28T00:36:20Z |
| ECC full-window boundary consensus audit | [52193408185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408185) | success | 2026-12-28T00:28:54Z |
| ECC full-window consensus independent holdout | [52193408174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408174) | success | 2026-12-28T00:29:10Z |
| ECC affine segment distortion audit | [52193408178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408178) | success | 2026-12-28T00:28:56Z |
| ECC missing boundary observations audit | [52193408169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408169) | success | 2026-12-28T00:29:32Z |
| ECC boundary discovery with spurious observations | [52193408150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408150) | success | 2026-12-28T00:28:47Z |
| ECC math validation and experiments | [52193408193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193408193) | in_progress | 2026-12-28T00:34:22Z |
| ECC missing boundary observations audit | [52193400787](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400787) | success | 2026-12-28T00:27:36Z |
| ECC affine segment distortion audit | [52193400734](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400734) | success | 2026-12-28T00:27:47Z |
| ECC full-window consensus independent holdout | [52193400749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400749) | success | 2026-12-28T00:27:48Z |
| ECC full-window boundary consensus audit | [52193400741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400741) | success | 2026-12-28T00:27:43Z |
| ECC boundary discovery with spurious observations | [52193400790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400790) | success | 2026-12-28T00:27:59Z |
| ECC math validation and experiments | [52193400826](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193400826) | failure | 2026-12-28T00:43:51Z |
| ECC missing boundary observations audit | [52193375326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375326) | success | 2026-12-28T00:26:30Z |
| ECC affine segment distortion audit | [52193375324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375324) | success | 2026-12-28T00:26:31Z |
| ECC full-window consensus independent holdout | [52193375309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375309) | success | 2026-12-28T00:26:37Z |
| ECC full-window boundary consensus audit | [52193375274](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375274) | success | 2026-12-28T00:26:20Z |
| ECC boundary discovery with spurious observations | [52193375273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375273) | success | 2026-12-28T00:26:47Z |
| ECC math validation and experiments | [52193375270](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193375270) | failure | 2026-12-28T00:43:09Z |
| ECC missing boundary observations audit | [52193370769](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370769) | success | 2026-12-28T00:25:33Z |
| ECC boundary discovery with spurious observations | [52193370892](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370892) | success | 2026-12-28T00:25:27Z |
| ECC full-window boundary consensus audit | [52193370863](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370863) | success | 2026-12-28T00:25:30Z |
| ECC affine segment distortion audit | [52193370854](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370854) | success | 2026-12-28T00:25:34Z |
| ECC full-window consensus independent holdout | [52193370767](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370767) | success | 2026-12-28T00:25:39Z |
| ECC math validation and experiments | [52193370805](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193370805) | in_progress | 2026-12-28T00:44:37Z |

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

- JSON parse run=52193707332 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52193707332 name=ecc-source-seven-piece-visualization-52193707332
- JSON parse run=52193701885 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52193701885 name=ecc-source-seven-piece-visualization-52193701885
- JSON parse run=52193691822 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52193691822 name=ecc-source-seven-piece-visualization-52193691822
- JSON parse run=52193687621 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52193687621 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52193687621 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52193687621 name=ecc-seven-piece-quantization-robustness-52193687621
- JSON parse run=52193687621 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52193687621 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52193687621 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52193687621 name=ecc-trajectory-scale-audit-52193687621
- JSON parse run=52193687621 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52193687621 name=ecc-source-seven-piece-visualization-52193687621
- JSON parse run=52193408193 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52193408193 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52193408193 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52193408193 name=ecc-trajectory-scale-audit-52193408193
- JSON parse run=52193408193 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52193408193 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52193408193 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52193408193 name=ecc-seven-piece-quantization-robustness-52193408193
- JSON parse run=52193408193 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52193408193 name=ecc-source-seven-piece-visualization-52193408193
- JSON parse run=52193400826 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52193400826 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52193400826 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52193400826 name=ecc-seven-piece-quantization-robustness-52193400826
