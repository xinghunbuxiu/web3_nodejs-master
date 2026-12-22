# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 03:48 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**54**
- JSON 文件：**224**
- 原始记录：**42577**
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
| ECC affine segment distortion audit | [50965329502](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329502) | success | 2026-12-22T03:42:03Z |
| ECC math validation and experiments | [50965329442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329442) | in_progress | 2026-12-22T03:42:44Z |
| ECC full-window consensus independent holdout | [50965329397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329397) | success | 2026-12-22T03:42:39Z |
| ECC missing boundary observations audit | [50965329411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329411) | success | 2026-12-22T03:42:26Z |
| ECC boundary discovery with spurious observations | [50965329446](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329446) | success | 2026-12-22T03:42:32Z |
| ECC full-window boundary consensus audit | [50965329493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329493) | success | 2026-12-22T03:42:26Z |
| ECC affine segment distortion audit | [50965306951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306951) | success | 2026-12-22T03:41:48Z |
| ECC missing boundary observations audit | [50965307087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965307087) | success | 2026-12-22T03:41:58Z |
| ECC full-window consensus independent holdout | [50965306908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306908) | success | 2026-12-22T03:42:08Z |
| ECC math validation and experiments | [50965306898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306898) | in_progress | 2026-12-22T03:42:18Z |
| ECC boundary discovery with spurious observations | [50965306921](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306921) | success | 2026-12-22T03:42:16Z |
| ECC full-window boundary consensus audit | [50965306887](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306887) | success | 2026-12-22T03:42:26Z |
| ECC full-window boundary consensus audit | [50965281426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281426) | success | 2026-12-22T03:41:48Z |
| ECC math validation and experiments | [50965281339](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281339) | in_progress | 2026-12-22T03:41:56Z |
| ECC full-window consensus independent holdout | [50965281397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281397) | success | 2026-12-22T03:41:57Z |
| ECC missing boundary observations audit | [50965281396](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281396) | success | 2026-12-22T03:41:33Z |
| ECC affine segment distortion audit | [50965281330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281330) | success | 2026-12-22T03:41:44Z |
| ECC boundary discovery with spurious observations | [50965281453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281453) | success | 2026-12-22T03:41:58Z |
| ECC math validation and experiments | [50964627961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627961) | in_progress | 2026-12-22T03:38:09Z |
| ECC missing boundary observations audit | [50964627907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627907) | success | 2026-12-22T03:37:09Z |
| ECC full-window boundary consensus audit | [50964627980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627980) | success | 2026-12-22T03:37:10Z |
| ECC boundary discovery with spurious observations | [50964628605](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964628605) | success | 2026-12-22T03:37:50Z |
| ECC affine segment distortion audit | [50964627933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627933) | success | 2026-12-22T03:37:51Z |
| ECC full-window consensus independent holdout | [50964627992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627992) | success | 2026-12-22T03:37:44Z |
| ECC missing boundary observations audit | [50964555646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555646) | success | 2026-12-22T03:36:43Z |
| ECC affine segment distortion audit | [50964555716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555716) | success | 2026-12-22T03:36:44Z |
| ECC full-window boundary consensus audit | [50964555617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555617) | success | 2026-12-22T03:36:45Z |
| ECC full-window consensus independent holdout | [50964555591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555591) | success | 2026-12-22T03:36:41Z |
| ECC boundary discovery with spurious observations | [50964555690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555690) | success | 2026-12-22T03:36:45Z |
| ECC math validation and experiments | [50964555693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555693) | success | 2026-12-22T03:46:22Z |
| ECC affine segment distortion audit | [50964529610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529610) | success | 2026-12-22T03:36:23Z |
| ECC full-window consensus independent holdout | [50964529576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529576) | success | 2026-12-22T03:36:45Z |
| ECC missing boundary observations audit | [50964529733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529733) | success | 2026-12-22T03:36:26Z |
| ECC boundary discovery with spurious observations | [50964529828](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529828) | success | 2026-12-22T03:36:28Z |
| ECC full-window boundary consensus audit | [50964529640](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529640) | success | 2026-12-22T03:36:28Z |
| ECC math validation and experiments | [50964529855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529855) | in_progress | 2026-12-22T03:47:15Z |
| ECC full-window boundary consensus audit | [50963266220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266220) | success | 2026-12-22T03:27:55Z |
| ECC affine segment distortion audit | [50963266305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266305) | success | 2026-12-22T03:27:58Z |
| ECC boundary discovery with spurious observations | [50963266261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266261) | success | 2026-12-22T03:27:58Z |
| ECC missing boundary observations audit | [50963266225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266225) | success | 2026-12-22T03:28:00Z |
| ECC full-window consensus independent holdout | [50963266234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266234) | success | 2026-12-22T03:28:07Z |
| ECC math validation and experiments | [50963266309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266309) | success | 2026-12-22T03:38:33Z |
| ECC boundary discovery with spurious observations | [50962905072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962905072) | success | 2026-12-22T03:25:37Z |
| ECC missing boundary observations audit | [50962904965](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904965) | success | 2026-12-22T03:25:45Z |
| ECC affine segment distortion audit | [50962904979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904979) | success | 2026-12-22T03:25:36Z |
| ECC full-window consensus independent holdout | [50962904867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904867) | success | 2026-12-22T03:25:36Z |
| ECC full-window boundary consensus audit | [50962904952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904952) | success | 2026-12-22T03:25:36Z |
| ECC math validation and experiments | [50962904845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904845) | success | 2026-12-22T03:41:40Z |
| ECC boundary discovery with spurious observations | [50962665454](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665454) | success | 2026-12-22T03:24:06Z |
| ECC missing boundary observations audit | [50962665514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665514) | success | 2026-12-22T03:24:10Z |
| ECC full-window boundary consensus audit | [50962665477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665477) | success | 2026-12-22T03:24:12Z |
| ECC full-window consensus independent holdout | [50962665520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665520) | success | 2026-12-22T03:24:15Z |
| ECC affine segment distortion audit | [50962665461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665461) | success | 2026-12-22T03:23:57Z |
| ECC math validation and experiments | [50962665525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665525) | success | 2026-12-22T03:34:05Z |
| ECC boundary discovery with spurious observations | [50962652466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652466) | success | 2026-12-22T03:23:52Z |
| ECC affine segment distortion audit | [50962652583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652583) | success | 2026-12-22T03:23:55Z |
| ECC full-window boundary consensus audit | [50962652530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652530) | success | 2026-12-22T03:23:57Z |
| ECC missing boundary observations audit | [50962652451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652451) | success | 2026-12-22T03:24:00Z |
| ECC full-window consensus independent holdout | [50962652515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652515) | success | 2026-12-22T03:23:58Z |
| ECC math validation and experiments | [50962652670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652670) | failure | 2026-12-22T03:40:00Z |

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

- JSON parse run=50965329442 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50965329442 name=ecc-source-seven-piece-visualization-50965329442
- JSON parse run=50965306898 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50965306898 name=ecc-source-seven-piece-visualization-50965306898
- JSON parse run=50965281339 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50965281339 name=ecc-source-seven-piece-visualization-50965281339
- JSON parse run=50964627961 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50964627961 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50964627961 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50964627961 name=ecc-trajectory-scale-audit-50964627961
- JSON parse run=50964627961 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50964627961 name=ecc-source-seven-piece-visualization-50964627961
- JSON parse run=50964627961 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50964627961 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50964627961 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50964627961 name=ecc-seven-piece-quantization-robustness-50964627961
- JSON parse run=50964555693 seed-20270161.json: Extra data: line 473 column 2 (char 16712)
- JSON parse run=50964555693 seed-20270163.json: Extra data: line 473 column 2 (char 16714)
- JSON parse run=50964555693 seed-20270162.json: Extra data: line 473 column 2 (char 16716)
- Artifact contained no JSON run=50964555693 name=ecc-seven-piece-one-point-identifiability-50964555693
- JSON parse run=50964555693 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50964555693 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50964555693 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50964555693 name=ecc-seven-piece-quantization-robustness-50964555693
- JSON parse run=50964555693 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50964555693 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50964555693 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50964555693 name=ecc-trajectory-scale-audit-50964555693
- JSON parse run=50964555693 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50964555693 name=ecc-source-seven-piece-visualization-50964555693
