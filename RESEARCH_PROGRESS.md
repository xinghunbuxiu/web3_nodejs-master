# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 01:52 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**221**
- 原始记录：**38769**
- 有效记录：**8552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2268 | 71.1% | 1.00 |
| 4 | 2540 | 91.7% | 1.00 |
| 5 | 2092 | 97.0% | 1.00 |
| 6 | 1652 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（7590/8552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（5977/6284）
- 错误排名中 score margin 为 0：**859/962**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**6000**
- 接受：**4278**；拒绝：**1722**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4278/4278）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1488 | 966 | 100.0% |
| 4 | 1848 | 1452 | 100.0% |
| 5 | 1440 | 1062 | 100.0% |
| 6 | 1224 | 798 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [52202687597](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687597) | success | 2026-12-28T01:32:15Z |
| ECC boundary discovery with spurious observations | [52202687568](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687568) | success | 2026-12-28T01:32:33Z |
| ECC missing boundary observations audit | [52202687613](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687613) | success | 2026-12-28T01:32:20Z |
| ECC full-window consensus independent holdout | [52202687724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687724) | success | 2026-12-28T01:32:47Z |
| ECC affine segment distortion audit | [52202687718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687718) | success | 2026-12-28T01:32:41Z |
| ECC math validation and experiments | [52202687570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202687570) | in_progress | 2026-12-28T01:50:15Z |
| ECC missing boundary observations audit | [52202680852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680852) | success | 2026-12-28T01:31:23Z |
| ECC full-window boundary consensus audit | [52202680790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680790) | success | 2026-12-28T01:31:23Z |
| ECC affine segment distortion audit | [52202680900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680900) | success | 2026-12-28T01:31:39Z |
| ECC boundary discovery with spurious observations | [52202680825](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680825) | success | 2026-12-28T01:31:35Z |
| ECC full-window consensus independent holdout | [52202680803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680803) | success | 2026-12-28T01:31:37Z |
| ECC math validation and experiments | [52202680847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202680847) | failure | 2026-12-28T01:45:26Z |
| ECC boundary discovery with spurious observations | [52202675358](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675358) | success | 2026-12-28T01:30:39Z |
| ECC missing boundary observations audit | [52202675449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675449) | success | 2026-12-28T01:30:40Z |
| ECC full-window consensus independent holdout | [52202675477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675477) | success | 2026-12-28T01:30:46Z |
| ECC affine segment distortion audit | [52202675435](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675435) | success | 2026-12-28T01:30:45Z |
| ECC full-window boundary consensus audit | [52202675511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675511) | success | 2026-12-28T01:30:39Z |
| ECC math validation and experiments | [52202675391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202675391) | failure | 2026-12-28T01:49:01Z |
| ECC boundary discovery with spurious observations | [52202555201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555201) | success | 2026-12-28T01:30:20Z |
| ECC full-window boundary consensus audit | [52202555140](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555140) | success | 2026-12-28T01:30:10Z |
| ECC full-window consensus independent holdout | [52202555133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555133) | success | 2026-12-28T01:30:20Z |
| ECC affine segment distortion audit | [52202555141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555141) | success | 2026-12-28T01:30:14Z |
| ECC missing boundary observations audit | [52202555179](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555179) | success | 2026-12-28T01:30:13Z |
| ECC math validation and experiments | [52202555160](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202555160) | failure | 2026-12-28T01:48:58Z |
| ECC math validation and experiments | [52202550981](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202550981) | failure | 2026-12-28T01:43:19Z |
| ECC missing boundary observations audit | [52202550928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202550928) | success | 2026-12-28T01:29:46Z |
| ECC boundary discovery with spurious observations | [52202550936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202550936) | success | 2026-12-28T01:30:18Z |
| ECC full-window boundary consensus audit | [52202551013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202551013) | success | 2026-12-28T01:29:57Z |
| ECC affine segment distortion audit | [52202551000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202551000) | success | 2026-12-28T01:29:56Z |
| ECC full-window consensus independent holdout | [52202550953](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202550953) | success | 2026-12-28T01:30:26Z |
| ECC affine segment distortion audit | [52202542413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542413) | success | 2026-12-28T01:29:39Z |
| ECC missing boundary observations audit | [52202542428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542428) | success | 2026-12-28T01:29:43Z |
| ECC full-window consensus independent holdout | [52202542389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542389) | success | 2026-12-28T01:30:10Z |
| ECC boundary discovery with spurious observations | [52202542416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542416) | success | 2026-12-28T01:29:59Z |
| ECC full-window boundary consensus audit | [52202542403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542403) | success | 2026-12-28T01:29:56Z |
| ECC math validation and experiments | [52202542404](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202542404) | failure | 2026-12-28T01:44:12Z |
| ECC boundary discovery with spurious observations | [52202538418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538418) | success | 2026-12-28T01:29:28Z |
| ECC full-window consensus independent holdout | [52202538523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538523) | success | 2026-12-28T01:29:38Z |
| ECC full-window boundary consensus audit | [52202538521](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538521) | success | 2026-12-28T01:29:38Z |
| ECC missing boundary observations audit | [52202538425](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538425) | success | 2026-12-28T01:29:31Z |
| ECC affine segment distortion audit | [52202538450](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538450) | success | 2026-12-28T01:29:35Z |
| ECC math validation and experiments | [52202538491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52202538491) | failure | 2026-12-28T01:45:38Z |
| ECC math validation and experiments | [52193707332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707332) | failure | 2026-12-28T00:49:41Z |
| ECC full-window boundary consensus audit | [52193707393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707393) | success | 2026-12-28T00:34:48Z |
| ECC affine segment distortion audit | [52193707275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707275) | success | 2026-12-28T00:34:47Z |
| ECC boundary discovery with spurious observations | [52193707300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707300) | success | 2026-12-28T00:34:33Z |
| ECC missing boundary observations audit | [52193707279](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707279) | success | 2026-12-28T00:34:38Z |
| ECC full-window consensus independent holdout | [52193707268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52193707268) | success | 2026-12-28T00:34:39Z |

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

- JSON parse run=52202687570 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52202687570 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52202687570 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52202687570 name=ecc-trajectory-scale-audit-52202687570
- JSON parse run=52202687570 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52202687570 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52202687570 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52202687570 name=ecc-seven-piece-quantization-robustness-52202687570
- JSON parse run=52202680847 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52202680847 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52202680847 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52202680847 name=ecc-seven-piece-quantization-robustness-52202680847
- JSON parse run=52202675391 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52202675391 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52202675391 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52202675391 name=ecc-seven-piece-quantization-robustness-52202675391
- JSON parse run=52202675391 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52202675391 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52202675391 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52202675391 name=ecc-trajectory-scale-audit-52202675391
- JSON parse run=52202555160 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52202555160 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52202555160 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52202555160 name=ecc-seven-piece-quantization-robustness-52202555160
- JSON parse run=52202555160 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52202555160 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52202555160 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52202555160 name=ecc-trajectory-scale-audit-52202555160
- JSON parse run=52202555160 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52202555160 name=ecc-source-seven-piece-visualization-52202555160
