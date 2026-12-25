# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 10:16 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**194**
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
| ECC affine segment distortion audit | [51768356990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768356990) | success | 2026-12-25T10:11:15Z |
| ECC full-window consensus independent holdout | [51768357006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768357006) | success | 2026-12-25T10:11:30Z |
| ECC full-window boundary consensus audit | [51768357086](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768357086) | success | 2026-12-25T10:11:37Z |
| ECC missing boundary observations audit | [51768357008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768357008) | success | 2026-12-25T10:11:37Z |
| ECC boundary discovery with spurious observations | [51768356943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768356943) | success | 2026-12-25T10:11:52Z |
| ECC math validation and experiments | [51768357015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768357015) | in_progress | 2026-12-25T10:12:23Z |
| ECC boundary discovery with spurious observations | [51768236395](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236395) | success | 2026-12-25T10:10:57Z |
| ECC affine segment distortion audit | [51768236403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236403) | success | 2026-12-25T10:10:50Z |
| ECC missing boundary observations audit | [51768236447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236447) | success | 2026-12-25T10:11:11Z |
| ECC full-window boundary consensus audit | [51768236407](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236407) | success | 2026-12-25T10:11:11Z |
| ECC full-window consensus independent holdout | [51768236430](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236430) | success | 2026-12-25T10:11:25Z |
| ECC math validation and experiments | [51768236418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768236418) | in_progress | 2026-12-25T10:12:06Z |
| ECC affine segment distortion audit | [51768214435](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214435) | success | 2026-12-25T10:10:13Z |
| ECC math validation and experiments | [51768214266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214266) | in_progress | 2026-12-25T10:11:49Z |
| ECC missing boundary observations audit | [51768214107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214107) | success | 2026-12-25T10:10:17Z |
| ECC full-window boundary consensus audit | [51768214163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214163) | success | 2026-12-25T10:10:54Z |
| ECC boundary discovery with spurious observations | [51768214150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214150) | success | 2026-12-25T10:10:36Z |
| ECC full-window consensus independent holdout | [51768214169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768214169) | success | 2026-12-25T10:11:21Z |
| ECC missing boundary observations audit | [51768184756](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184756) | success | 2026-12-25T10:10:19Z |
| ECC boundary discovery with spurious observations | [51768184681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184681) | success | 2026-12-25T10:10:40Z |
| ECC affine segment distortion audit | [51768184740](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184740) | success | 2026-12-25T10:10:16Z |
| ECC full-window boundary consensus audit | [51768184625](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184625) | success | 2026-12-25T10:10:35Z |
| ECC full-window consensus independent holdout | [51768184695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184695) | success | 2026-12-25T10:11:13Z |
| ECC math validation and experiments | [51768184677](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768184677) | in_progress | 2026-12-25T10:11:28Z |
| ECC full-window consensus independent holdout | [51768180580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180580) | success | 2026-12-25T10:10:10Z |
| ECC affine segment distortion audit | [51768180485](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180485) | success | 2026-12-25T10:09:50Z |
| ECC full-window boundary consensus audit | [51768180479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180479) | success | 2026-12-25T10:09:55Z |
| ECC missing boundary observations audit | [51768180478](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180478) | success | 2026-12-25T10:09:58Z |
| ECC boundary discovery with spurious observations | [51768180506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180506) | success | 2026-12-25T10:10:18Z |
| ECC math validation and experiments | [51768180975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51768180975) | in_progress | 2026-12-25T10:10:48Z |
| ECC missing boundary observations audit | [51767647680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647680) | success | 2026-12-25T10:06:19Z |
| ECC affine segment distortion audit | [51767647540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647540) | success | 2026-12-25T10:05:56Z |
| ECC boundary discovery with spurious observations | [51767647594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647594) | success | 2026-12-25T10:05:51Z |
| ECC full-window boundary consensus audit | [51767647583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647583) | success | 2026-12-25T10:06:14Z |
| ECC full-window consensus independent holdout | [51767647612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647612) | success | 2026-12-25T10:06:26Z |
| ECC math validation and experiments | [51767647546](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767647546) | in_progress | 2026-12-25T10:15:00Z |
| ECC full-window boundary consensus audit | [51767548273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548273) | success | 2026-12-25T10:05:13Z |
| ECC boundary discovery with spurious observations | [51767548299](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548299) | success | 2026-12-25T10:05:13Z |
| ECC affine segment distortion audit | [51767548377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548377) | success | 2026-12-25T10:05:31Z |
| ECC missing boundary observations audit | [51767548297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548297) | success | 2026-12-25T10:05:28Z |
| ECC full-window consensus independent holdout | [51767548334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548334) | success | 2026-12-25T10:06:04Z |
| ECC math validation and experiments | [51767548289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767548289) | in_progress | 2026-12-25T10:06:27Z |
| ECC boundary discovery with spurious observations | [51767529619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529619) | success | 2026-12-25T10:04:56Z |
| ECC missing boundary observations audit | [51767529596](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529596) | success | 2026-12-25T10:05:18Z |
| ECC full-window boundary consensus audit | [51767529600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529600) | success | 2026-12-25T10:05:13Z |
| ECC affine segment distortion audit | [51767529610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529610) | success | 2026-12-25T10:05:07Z |
| ECC full-window consensus independent holdout | [51767529592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529592) | success | 2026-12-25T10:05:40Z |
| ECC math validation and experiments | [51767529672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767529672) | in_progress | 2026-12-25T10:05:47Z |
| ECC boundary discovery with spurious observations | [51767503295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503295) | success | 2026-12-25T10:04:52Z |
| ECC affine segment distortion audit | [51767503312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503312) | success | 2026-12-25T10:04:46Z |
| ECC full-window consensus independent holdout | [51767503042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503042) | success | 2026-12-25T10:04:56Z |
| ECC full-window boundary consensus audit | [51767503026](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503026) | success | 2026-12-25T10:04:53Z |
| ECC missing boundary observations audit | [51767503237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503237) | success | 2026-12-25T10:05:17Z |
| ECC math validation and experiments | [51767503117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51767503117) | failure | 2026-12-25T10:13:59Z |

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

- JSON parse run=51768357015 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51768357015 name=ecc-source-seven-piece-visualization-51768357015
- JSON parse run=51768236418 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51768236418 name=ecc-source-seven-piece-visualization-51768236418
- JSON parse run=51768214266 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51768214266 name=ecc-source-seven-piece-visualization-51768214266
- JSON parse run=51768184677 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51768184677 name=ecc-source-seven-piece-visualization-51768184677
- JSON parse run=51768180975 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51768180975 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51768180975 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51768180975 name=ecc-trajectory-scale-audit-51768180975
- JSON parse run=51768180975 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51768180975 name=ecc-source-seven-piece-visualization-51768180975
- JSON parse run=51767647546 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51767647546 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51767647546 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51767647546 name=ecc-seven-piece-quantization-robustness-51767647546
- JSON parse run=51767647546 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51767647546 name=ecc-source-seven-piece-visualization-51767647546
- JSON parse run=51767647546 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51767647546 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51767647546 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51767647546 name=ecc-trajectory-scale-audit-51767647546
- JSON parse run=51767548289 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51767548289 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51767548289 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51767548289 name=ecc-seven-piece-quantization-robustness-51767548289
- JSON parse run=51767548289 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51767548289 name=ecc-source-seven-piece-visualization-51767548289
