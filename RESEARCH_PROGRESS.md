# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 07:54 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**48**
- JSON 文件：**209**
- 原始记录：**41769**
- 有效记录：**11552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3012 | 71.5% | 1.00 |
| 4 | 3464 | 91.7% | 1.00 |
| 5 | 2812 | 96.9% | 1.00 |
| 6 | 2264 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（10272/11552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8119/8540）
- 错误排名中 score margin 为 0：**1144/1280**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**9000**
- 接受：**6417**；拒绝：**2583**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（6417/6417）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2232 | 1449 | 100.0% |
| 4 | 2772 | 2178 | 100.0% |
| 5 | 2160 | 1593 | 100.0% |
| 6 | 1836 | 1197 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [51003708214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708214) | success | 2026-12-22T07:48:13Z |
| ECC full-window consensus independent holdout | [51003708315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708315) | success | 2026-12-22T07:48:26Z |
| ECC missing boundary observations audit | [51003708559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708559) | success | 2026-12-22T07:48:24Z |
| ECC full-window boundary consensus audit | [51003708236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708236) | success | 2026-12-22T07:48:20Z |
| ECC boundary discovery with spurious observations | [51003708242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708242) | success | 2026-12-22T07:48:16Z |
| ECC math validation and experiments | [51003708300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003708300) | in_progress | 2026-12-22T07:48:38Z |
| ECC math validation and experiments | [51003692134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692134) | in_progress | 2026-12-22T07:47:58Z |
| ECC boundary discovery with spurious observations | [51003692144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692144) | success | 2026-12-22T07:47:59Z |
| ECC full-window boundary consensus audit | [51003692072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692072) | success | 2026-12-22T07:48:05Z |
| ECC full-window consensus independent holdout | [51003692188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692188) | success | 2026-12-22T07:48:07Z |
| ECC missing boundary observations audit | [51003692246](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692246) | success | 2026-12-22T07:47:55Z |
| ECC affine segment distortion audit | [51003692226](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003692226) | success | 2026-12-22T07:47:56Z |
| ECC full-window boundary consensus audit | [51003182346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182346) | success | 2026-12-22T07:45:09Z |
| ECC missing boundary observations audit | [51003182259](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182259) | success | 2026-12-22T07:45:29Z |
| ECC boundary discovery with spurious observations | [51003182265](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182265) | success | 2026-12-22T07:45:28Z |
| ECC full-window consensus independent holdout | [51003182352](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182352) | success | 2026-12-22T07:45:42Z |
| ECC affine segment distortion audit | [51003182292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182292) | success | 2026-12-22T07:45:50Z |
| ECC math validation and experiments | [51003182298](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003182298) | in_progress | 2026-12-22T07:46:02Z |
| ECC affine segment distortion audit | [51003159992](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159992) | success | 2026-12-22T07:45:45Z |
| ECC missing boundary observations audit | [51003159684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159684) | success | 2026-12-22T07:45:41Z |
| ECC full-window consensus independent holdout | [51003159751](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159751) | success | 2026-12-22T07:45:00Z |
| ECC boundary discovery with spurious observations | [51003159676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159676) | success | 2026-12-22T07:45:04Z |
| ECC math validation and experiments | [51003159651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159651) | in_progress | 2026-12-22T07:45:56Z |
| ECC full-window boundary consensus audit | [51003159745](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003159745) | success | 2026-12-22T07:44:58Z |
| ECC affine segment distortion audit | [51003145648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145648) | success | 2026-12-22T07:45:20Z |
| ECC full-window consensus independent holdout | [51003145619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145619) | success | 2026-12-22T07:45:11Z |
| ECC full-window boundary consensus audit | [51003145554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145554) | success | 2026-12-22T07:45:05Z |
| ECC boundary discovery with spurious observations | [51003145614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145614) | success | 2026-12-22T07:44:50Z |
| ECC math validation and experiments | [51003145574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145574) | in_progress | 2026-12-22T07:45:34Z |
| ECC missing boundary observations audit | [51003145661](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003145661) | success | 2026-12-22T07:45:37Z |
| ECC missing boundary observations audit | [51003123362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123362) | success | 2026-12-22T07:44:30Z |
| ECC affine segment distortion audit | [51003123257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123257) | success | 2026-12-22T07:44:31Z |
| ECC full-window boundary consensus audit | [51003123243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123243) | success | 2026-12-22T07:44:36Z |
| ECC math validation and experiments | [51003123264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123264) | in_progress | 2026-12-22T07:44:42Z |
| ECC boundary discovery with spurious observations | [51003123281](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123281) | success | 2026-12-22T07:44:31Z |
| ECC full-window consensus independent holdout | [51003123276](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51003123276) | success | 2026-12-22T07:44:49Z |
| ECC affine segment distortion audit | [51002618393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618393) | success | 2026-12-22T07:41:30Z |
| ECC missing boundary observations audit | [51002618289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618289) | success | 2026-12-22T07:41:33Z |
| ECC full-window consensus independent holdout | [51002618304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618304) | success | 2026-12-22T07:41:34Z |
| ECC boundary discovery with spurious observations | [51002618275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618275) | success | 2026-12-22T07:41:32Z |
| ECC full-window boundary consensus audit | [51002618400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618400) | success | 2026-12-22T07:41:34Z |
| ECC math validation and experiments | [51002618337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51002618337) | in_progress | 2026-12-22T07:52:13Z |
| ECC affine segment distortion audit | [50999489511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489511) | success | 2026-12-22T07:23:04Z |
| ECC full-window boundary consensus audit | [50999489518](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489518) | success | 2026-12-22T07:23:21Z |
| ECC full-window consensus independent holdout | [50999489423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489423) | success | 2026-12-22T07:23:10Z |
| ECC missing boundary observations audit | [50999489517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489517) | success | 2026-12-22T07:23:05Z |
| ECC boundary discovery with spurious observations | [50999489455](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489455) | success | 2026-12-22T07:23:14Z |
| ECC math validation and experiments | [50999489498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999489498) | success | 2026-12-22T07:34:24Z |
| ECC missing boundary observations audit | [50999373350](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373350) | success | 2026-12-22T07:22:29Z |
| ECC affine segment distortion audit | [50999373318](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373318) | success | 2026-12-22T07:22:36Z |
| ECC full-window boundary consensus audit | [50999373399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373399) | success | 2026-12-22T07:22:26Z |
| ECC boundary discovery with spurious observations | [50999373398](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373398) | success | 2026-12-22T07:22:38Z |
| ECC full-window consensus independent holdout | [50999373405](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373405) | success | 2026-12-22T07:22:30Z |
| ECC math validation and experiments | [50999373434](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999373434) | failure | 2026-12-22T07:35:53Z |
| ECC full-window boundary consensus audit | [50999292833](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292833) | success | 2026-12-22T07:22:08Z |
| ECC full-window consensus independent holdout | [50999292775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50999292775) | success | 2026-12-22T07:22:05Z |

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

- JSON parse run=51003708300 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003708300 name=ecc-source-seven-piece-visualization-51003708300
- JSON parse run=51003692134 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003692134 name=ecc-source-seven-piece-visualization-51003692134
- JSON parse run=51003182298 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003182298 name=ecc-source-seven-piece-visualization-51003182298
- JSON parse run=51003159651 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51003159651 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51003159651 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51003159651 name=ecc-seven-piece-quantization-robustness-51003159651
- JSON parse run=51003159651 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51003159651 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51003159651 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51003159651 name=ecc-trajectory-scale-audit-51003159651
- JSON parse run=51003159651 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003159651 name=ecc-source-seven-piece-visualization-51003159651
- JSON parse run=51003145574 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003145574 name=ecc-source-seven-piece-visualization-51003145574
- JSON parse run=51003145574 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51003145574 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51003145574 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51003145574 name=ecc-trajectory-scale-audit-51003145574
- JSON parse run=51003145574 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51003145574 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51003145574 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51003145574 name=ecc-seven-piece-quantization-robustness-51003145574
- JSON parse run=51003123264 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51003123264 name=ecc-source-seven-piece-visualization-51003123264
- JSON parse run=51003123264 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51003123264 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
