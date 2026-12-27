# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 14:52 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**286**
- 原始记录：**39769**
- 有效记录：**9552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2516 | 71.3% | 1.00 |
| 4 | 2848 | 91.7% | 1.00 |
| 5 | 2332 | 97.0% | 1.00 |
| 6 | 1856 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（8484/9552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（6691/7036）
- 错误排名中 score margin 为 0：**954/1068**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**7000**
- 接受：**4991**；拒绝：**2009**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4991/4991）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1736 | 1127 | 100.0% |
| 4 | 2156 | 1694 | 100.0% |
| 5 | 1680 | 1239 | 100.0% |
| 6 | 1428 | 931 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [52124073103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124073103) | success | 2026-12-27T14:39:02Z |
| ECC full-window consensus independent holdout | [52124073104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124073104) | success | 2026-12-27T14:39:11Z |
| ECC boundary discovery with spurious observations | [52124073128](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124073128) | success | 2026-12-27T14:39:18Z |
| ECC missing boundary observations audit | [52124073025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124073025) | success | 2026-12-27T14:38:52Z |
| ECC full-window boundary consensus audit | [52124072996](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124072996) | success | 2026-12-27T14:39:08Z |
| ECC math validation and experiments | [52124073021](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52124073021) | in_progress | 2026-12-27T14:50:35Z |
| ECC boundary discovery with spurious observations | [52123883416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883416) | success | 2026-12-27T14:37:41Z |
| ECC missing boundary observations audit | [52123883418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883418) | success | 2026-12-27T14:38:01Z |
| ECC affine segment distortion audit | [52123883434](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883434) | success | 2026-12-27T14:37:49Z |
| ECC full-window consensus independent holdout | [52123883537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883537) | success | 2026-12-27T14:38:23Z |
| ECC full-window boundary consensus audit | [52123883447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883447) | success | 2026-12-27T14:38:12Z |
| ECC math validation and experiments | [52123883412](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123883412) | in_progress | 2026-12-27T14:48:24Z |
| ECC affine segment distortion audit | [52123878188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878188) | success | 2026-12-27T14:37:43Z |
| ECC missing boundary observations audit | [52123878158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878158) | success | 2026-12-27T14:37:28Z |
| ECC boundary discovery with spurious observations | [52123878363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878363) | success | 2026-12-27T14:37:27Z |
| ECC full-window boundary consensus audit | [52123878152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878152) | success | 2026-12-27T14:37:48Z |
| ECC full-window consensus independent holdout | [52123878211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878211) | success | 2026-12-27T14:38:19Z |
| ECC math validation and experiments | [52123878262](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123878262) | failure | 2026-12-27T14:50:35Z |
| ECC boundary discovery with spurious observations | [52123874026](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123874026) | success | 2026-12-27T14:37:29Z |
| ECC affine segment distortion audit | [52123873867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123873867) | success | 2026-12-27T14:37:30Z |
| ECC missing boundary observations audit | [52123873869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123873869) | success | 2026-12-27T14:37:27Z |
| ECC full-window consensus independent holdout | [52123873857](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123873857) | success | 2026-12-27T14:37:54Z |
| ECC full-window boundary consensus audit | [52123873870](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123873870) | success | 2026-12-27T14:37:50Z |
| ECC math validation and experiments | [52123873814](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123873814) | failure | 2026-12-27T14:48:27Z |
| ECC boundary discovery with spurious observations | [52123869225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869225) | success | 2026-12-27T14:37:10Z |
| ECC full-window boundary consensus audit | [52123869285](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869285) | success | 2026-12-27T14:37:12Z |
| ECC affine segment distortion audit | [52123869231](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869231) | success | 2026-12-27T14:37:06Z |
| ECC missing boundary observations audit | [52123869166](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869166) | success | 2026-12-27T14:37:07Z |
| ECC full-window consensus independent holdout | [52123869210](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869210) | success | 2026-12-27T14:37:18Z |
| ECC math validation and experiments | [52123869112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123869112) | failure | 2026-12-27T14:47:08Z |
| ECC missing boundary observations audit | [52123518606](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518606) | success | 2026-12-27T14:34:33Z |
| ECC boundary discovery with spurious observations | [52123518550](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518550) | success | 2026-12-27T14:34:30Z |
| ECC full-window boundary consensus audit | [52123518529](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518529) | success | 2026-12-27T14:34:37Z |
| ECC affine segment distortion audit | [52123518533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518533) | success | 2026-12-27T14:34:52Z |
| ECC full-window consensus independent holdout | [52123518594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518594) | success | 2026-12-27T14:35:11Z |
| ECC math validation and experiments | [52123518624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123518624) | in_progress | 2026-12-27T14:36:29Z |
| ECC boundary discovery with spurious observations | [52123512124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512124) | success | 2026-12-27T14:34:30Z |
| ECC missing boundary observations audit | [52123512116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512116) | success | 2026-12-27T14:34:25Z |
| ECC full-window consensus independent holdout | [52123512113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512113) | success | 2026-12-27T14:34:59Z |
| ECC full-window boundary consensus audit | [52123512160](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512160) | success | 2026-12-27T14:34:37Z |
| ECC affine segment distortion audit | [52123512109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512109) | success | 2026-12-27T14:34:48Z |
| ECC math validation and experiments | [52123512148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123512148) | queued | 2026-12-27T14:50:36Z |
| ECC missing boundary observations audit | [52123507605](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507605) | success | 2026-12-27T14:34:25Z |
| ECC full-window boundary consensus audit | [52123507625](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507625) | success | 2026-12-27T14:34:26Z |
| ECC boundary discovery with spurious observations | [52123507585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507585) | success | 2026-12-27T14:34:24Z |
| ECC full-window consensus independent holdout | [52123507528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507528) | success | 2026-12-27T14:34:59Z |
| ECC affine segment distortion audit | [52123507641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507641) | success | 2026-12-27T14:34:50Z |
| ECC math validation and experiments | [52123507576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123507576) | failure | 2026-12-27T14:47:05Z |
| ECC missing boundary observations audit | [52123502633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502633) | success | 2026-12-27T14:34:31Z |
| ECC full-window boundary consensus audit | [52123502626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502626) | success | 2026-12-27T14:34:28Z |
| ECC affine segment distortion audit | [52123502610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502610) | success | 2026-12-27T14:34:24Z |
| ECC boundary discovery with spurious observations | [52123502638](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502638) | success | 2026-12-27T14:34:24Z |
| ECC full-window consensus independent holdout | [52123502598](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502598) | success | 2026-12-27T14:34:49Z |
| ECC math validation and experiments | [52123502591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52123502591) | failure | 2026-12-27T14:47:31Z |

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

- JSON parse run=52124073021 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52124073021 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52124073021 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52124073021 name=ecc-trajectory-scale-audit-52124073021
- JSON parse run=52124073021 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52124073021 name=ecc-source-seven-piece-visualization-52124073021
- JSON parse run=52124073021 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52124073021 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52124073021 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52124073021 name=ecc-seven-piece-quantization-robustness-52124073021
- JSON parse run=52123883412 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52123883412 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52123883412 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52123883412 name=ecc-seven-piece-quantization-robustness-52123883412
- JSON parse run=52123883412 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52123883412 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52123883412 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52123883412 name=ecc-trajectory-scale-audit-52123883412
- JSON parse run=52123878262 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52123878262 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52123878262 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52123878262 name=ecc-seven-piece-quantization-robustness-52123878262
- JSON parse run=52123878262 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52123878262 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52123878262 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52123878262 name=ecc-trajectory-scale-audit-52123878262
- JSON parse run=52123878262 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52123878262 name=ecc-source-seven-piece-visualization-52123878262
- JSON parse run=52123873814 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52123873814 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
