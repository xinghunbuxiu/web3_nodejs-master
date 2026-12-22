# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 05:02 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**59**
- 成功运行：**53**
- JSON 文件：**287**
- 原始记录：**42865**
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
| ECC full-window boundary consensus audit | [50975320125](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320125) | success | 2026-12-22T04:49:36Z |
| ECC boundary discovery with spurious observations | [50975320154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320154) | success | 2026-12-22T04:49:23Z |
| ECC affine segment distortion audit | [50975320194](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320194) | success | 2026-12-22T04:49:47Z |
| ECC missing boundary observations audit | [50975320155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320155) | success | 2026-12-22T04:49:35Z |
| ECC full-window consensus independent holdout | [50975320173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320173) | success | 2026-12-22T04:49:57Z |
| ECC math validation and experiments | [50975320161](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975320161) | in_progress | 2026-12-22T04:50:01Z |
| ECC missing boundary observations audit | [50975306657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306657) | success | 2026-12-22T04:49:10Z |
| ECC affine segment distortion audit | [50975306713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306713) | success | 2026-12-22T04:49:11Z |
| ECC full-window boundary consensus audit | [50975306663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306663) | success | 2026-12-22T04:49:17Z |
| ECC full-window consensus independent holdout | [50975306706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306706) | success | 2026-12-22T04:49:41Z |
| ECC boundary discovery with spurious observations | [50975306669](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306669) | success | 2026-12-22T04:49:14Z |
| ECC math validation and experiments | [50975306624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975306624) | in_progress | 2026-12-22T05:00:14Z |
| ECC full-window consensus independent holdout | [50975179899](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975179899) | success | 2026-12-22T04:48:44Z |
| ECC full-window boundary consensus audit | [50975180031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975180031) | success | 2026-12-22T04:48:39Z |
| ECC affine segment distortion audit | [50975179949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975179949) | success | 2026-12-22T04:48:54Z |
| ECC boundary discovery with spurious observations | [50975179909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975179909) | success | 2026-12-22T04:48:51Z |
| ECC missing boundary observations audit | [50975179933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975179933) | success | 2026-12-22T04:48:47Z |
| ECC math validation and experiments | [50975179881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975179881) | success | 2026-12-22T04:59:10Z |
| ECC math validation and experiments | [50975171750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975171750) | in_progress | 2026-12-22T04:48:15Z |
| ECC missing boundary observations audit | [50975171835](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975171835) | success | 2026-12-22T04:48:22Z |
| ECC full-window consensus independent holdout | [50975171900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975171900) | success | 2026-12-22T04:48:31Z |
| ECC affine segment distortion audit | [50975172202](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975172202) | success | 2026-12-22T04:48:38Z |
| ECC boundary discovery with spurious observations | [50975171864](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975171864) | success | 2026-12-22T04:48:22Z |
| ECC full-window boundary consensus audit | [50975171935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50975171935) | success | 2026-12-22T04:48:24Z |
| ECC affine segment distortion audit | [50967350862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350862) | success | 2026-12-22T03:55:49Z |
| ECC missing boundary observations audit | [50967350657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350657) | success | 2026-12-22T03:55:51Z |
| ECC boundary discovery with spurious observations | [50967350808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350808) | success | 2026-12-22T03:55:40Z |
| ECC full-window boundary consensus audit | [50967350716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350716) | success | 2026-12-22T03:55:39Z |
| ECC full-window consensus independent holdout | [50967350665](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350665) | success | 2026-12-22T03:55:56Z |
| ECC math validation and experiments | [50967350534](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50967350534) | success | 2026-12-22T04:05:48Z |
| ECC affine segment distortion audit | [50965329502](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329502) | success | 2026-12-22T03:42:03Z |
| ECC full-window consensus independent holdout | [50965329397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329397) | success | 2026-12-22T03:42:39Z |
| ECC missing boundary observations audit | [50965329411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329411) | success | 2026-12-22T03:42:26Z |
| ECC boundary discovery with spurious observations | [50965329446](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329446) | success | 2026-12-22T03:42:32Z |
| ECC full-window boundary consensus audit | [50965329493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329493) | success | 2026-12-22T03:42:26Z |
| ECC math validation and experiments | [50965329442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965329442) | success | 2026-12-22T03:54:49Z |
| ECC affine segment distortion audit | [50965306951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306951) | success | 2026-12-22T03:41:48Z |
| ECC missing boundary observations audit | [50965307087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965307087) | success | 2026-12-22T03:41:58Z |
| ECC full-window consensus independent holdout | [50965306908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306908) | success | 2026-12-22T03:42:08Z |
| ECC boundary discovery with spurious observations | [50965306921](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306921) | success | 2026-12-22T03:42:16Z |
| ECC full-window boundary consensus audit | [50965306887](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306887) | success | 2026-12-22T03:42:26Z |
| ECC math validation and experiments | [50965306898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965306898) | failure | 2026-12-22T03:54:51Z |
| ECC full-window boundary consensus audit | [50965281426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281426) | success | 2026-12-22T03:41:48Z |
| ECC full-window consensus independent holdout | [50965281397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281397) | success | 2026-12-22T03:41:57Z |
| ECC missing boundary observations audit | [50965281396](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281396) | success | 2026-12-22T03:41:33Z |
| ECC affine segment distortion audit | [50965281330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281330) | success | 2026-12-22T03:41:44Z |
| ECC boundary discovery with spurious observations | [50965281453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281453) | success | 2026-12-22T03:41:58Z |
| ECC math validation and experiments | [50965281339](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50965281339) | failure | 2026-12-22T03:57:08Z |
| ECC missing boundary observations audit | [50964627907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627907) | success | 2026-12-22T03:37:09Z |
| ECC full-window boundary consensus audit | [50964627980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627980) | success | 2026-12-22T03:37:10Z |
| ECC boundary discovery with spurious observations | [50964628605](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964628605) | success | 2026-12-22T03:37:50Z |
| ECC affine segment distortion audit | [50964627933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627933) | success | 2026-12-22T03:37:51Z |
| ECC full-window consensus independent holdout | [50964627992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627992) | success | 2026-12-22T03:37:44Z |
| ECC math validation and experiments | [50964627961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964627961) | failure | 2026-12-22T03:49:26Z |
| ECC math validation and experiments | [50964555693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555693) | success | 2026-12-22T03:46:22Z |
| ECC missing boundary observations audit | [50964555646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555646) | success | 2026-12-22T03:36:43Z |
| ECC affine segment distortion audit | [50964555716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555716) | success | 2026-12-22T03:36:44Z |
| ECC full-window boundary consensus audit | [50964555617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555617) | success | 2026-12-22T03:36:45Z |
| ECC full-window consensus independent holdout | [50964555591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555591) | success | 2026-12-22T03:36:41Z |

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

- JSON parse run=50975320161 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50975320161 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50975320161 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50975320161 name=ecc-trajectory-scale-audit-50975320161
- JSON parse run=50975320161 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50975320161 name=ecc-source-seven-piece-visualization-50975320161
- JSON parse run=50975306624 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50975306624 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50975306624 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50975306624 name=ecc-seven-piece-quantization-robustness-50975306624
- JSON parse run=50975306624 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50975306624 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50975306624 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50975306624 name=ecc-trajectory-scale-audit-50975306624
- JSON parse run=50975306624 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50975306624 name=ecc-source-seven-piece-visualization-50975306624
- JSON parse run=50975179881 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50975179881 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50975179881 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50975179881 name=ecc-seven-piece-quantization-robustness-50975179881
- JSON parse run=50975179881 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50975179881 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50975179881 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50975179881 name=ecc-trajectory-scale-audit-50975179881
- JSON parse run=50975179881 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50975179881 name=ecc-source-seven-piece-visualization-50975179881
- JSON parse run=50975171750 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50975171750 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50975171750 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50975171750 name=ecc-seven-piece-quantization-robustness-50975171750
