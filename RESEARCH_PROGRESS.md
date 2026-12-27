# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 12:40 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**252**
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
| ECC full-window boundary consensus audit | [52107854515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854515) | success | 2026-12-27T12:23:29Z |
| ECC boundary discovery with spurious observations | [52107854553](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854553) | success | 2026-12-27T12:23:09Z |
| ECC missing boundary observations audit | [52107854509](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854509) | success | 2026-12-27T12:23:15Z |
| ECC full-window consensus independent holdout | [52107854502](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854502) | success | 2026-12-27T12:23:15Z |
| ECC affine segment distortion audit | [52107854678](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854678) | success | 2026-12-27T12:23:18Z |
| ECC math validation and experiments | [52107854524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107854524) | failure | 2026-12-27T12:35:08Z |
| ECC full-window boundary consensus audit | [52107803310](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803310) | success | 2026-12-27T12:22:58Z |
| ECC missing boundary observations audit | [52107803239](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803239) | success | 2026-12-27T12:22:46Z |
| ECC full-window consensus independent holdout | [52107803245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803245) | success | 2026-12-27T12:22:44Z |
| ECC boundary discovery with spurious observations | [52107803232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803232) | success | 2026-12-27T12:22:43Z |
| ECC affine segment distortion audit | [52107803373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803373) | success | 2026-12-27T12:23:02Z |
| ECC math validation and experiments | [52107803316](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107803316) | in_progress | 2026-12-27T12:39:23Z |
| ECC full-window consensus independent holdout | [52107797773](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107797773) | success | 2026-12-27T12:22:30Z |
| ECC boundary discovery with spurious observations | [52107797802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107797802) | success | 2026-12-27T12:22:34Z |
| ECC missing boundary observations audit | [52107797785](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107797785) | success | 2026-12-27T12:22:35Z |
| ECC full-window boundary consensus audit | [52107798054](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107798054) | success | 2026-12-27T12:22:46Z |
| ECC affine segment distortion audit | [52107797911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107797911) | success | 2026-12-27T12:22:49Z |
| ECC math validation and experiments | [52107798022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107798022) | failure | 2026-12-27T12:37:07Z |
| ECC boundary discovery with spurious observations | [52107793138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793138) | success | 2026-12-27T12:22:25Z |
| ECC missing boundary observations audit | [52107793152](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793152) | success | 2026-12-27T12:22:29Z |
| ECC full-window consensus independent holdout | [52107793185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793185) | success | 2026-12-27T12:22:30Z |
| ECC full-window boundary consensus audit | [52107793176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793176) | success | 2026-12-27T12:22:45Z |
| ECC affine segment distortion audit | [52107793137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793137) | success | 2026-12-27T12:22:45Z |
| ECC math validation and experiments | [52107793188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107793188) | in_progress | 2026-12-27T12:38:23Z |
| ECC boundary discovery with spurious observations | [52107786717](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786717) | success | 2026-12-27T12:22:12Z |
| ECC full-window boundary consensus audit | [52107786645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786645) | success | 2026-12-27T12:22:16Z |
| ECC affine segment distortion audit | [52107786785](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786785) | success | 2026-12-27T12:22:13Z |
| ECC missing boundary observations audit | [52107786657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786657) | success | 2026-12-27T12:22:26Z |
| ECC full-window consensus independent holdout | [52107786760](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786760) | success | 2026-12-27T12:22:23Z |
| ECC math validation and experiments | [52107786641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107786641) | failure | 2026-12-27T12:37:57Z |
| ECC affine segment distortion audit | [52107387224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387224) | success | 2026-12-27T12:19:02Z |
| ECC boundary discovery with spurious observations | [52107387283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387283) | success | 2026-12-27T12:19:24Z |
| ECC full-window consensus independent holdout | [52107387492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387492) | success | 2026-12-27T12:19:15Z |
| ECC full-window boundary consensus audit | [52107387206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387206) | success | 2026-12-27T12:19:15Z |
| ECC missing boundary observations audit | [52107387266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387266) | success | 2026-12-27T12:19:17Z |
| ECC math validation and experiments | [52107387295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107387295) | failure | 2026-12-27T12:34:37Z |
| ECC affine segment distortion audit | [52107335912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335912) | success | 2026-12-27T12:18:36Z |
| ECC full-window consensus independent holdout | [52107335856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335856) | success | 2026-12-27T12:19:02Z |
| ECC missing boundary observations audit | [52107335865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335865) | success | 2026-12-27T12:18:29Z |
| ECC full-window boundary consensus audit | [52107335855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335855) | success | 2026-12-27T12:18:47Z |
| ECC boundary discovery with spurious observations | [52107335882](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335882) | success | 2026-12-27T12:19:09Z |
| ECC math validation and experiments | [52107335931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107335931) | failure | 2026-12-27T12:31:48Z |
| ECC boundary discovery with spurious observations | [52107328649](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328649) | success | 2026-12-27T12:19:05Z |
| ECC missing boundary observations audit | [52107328656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328656) | success | 2026-12-27T12:18:32Z |
| ECC affine segment distortion audit | [52107328727](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328727) | success | 2026-12-27T12:18:43Z |
| ECC full-window boundary consensus audit | [52107328655](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328655) | success | 2026-12-27T12:18:52Z |
| ECC full-window consensus independent holdout | [52107328778](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328778) | success | 2026-12-27T12:18:45Z |
| ECC math validation and experiments | [52107328814](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52107328814) | failure | 2026-12-27T12:31:15Z |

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

- JSON parse run=52107854524 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52107854524 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52107854524 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52107854524 name=ecc-seven-piece-quantization-robustness-52107854524
- JSON parse run=52107854524 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52107854524 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52107854524 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52107854524 name=ecc-trajectory-scale-audit-52107854524
- JSON parse run=52107854524 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52107854524 name=ecc-source-seven-piece-visualization-52107854524
- JSON parse run=52107803316 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52107803316 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52107803316 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52107803316 name=ecc-seven-piece-quantization-robustness-52107803316
- JSON parse run=52107798022 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52107798022 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52107798022 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52107798022 name=ecc-seven-piece-quantization-robustness-52107798022
- JSON parse run=52107798022 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52107798022 name=ecc-source-seven-piece-visualization-52107798022
- JSON parse run=52107798022 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52107798022 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52107798022 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52107798022 name=ecc-trajectory-scale-audit-52107798022
- JSON parse run=52107793188 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52107793188 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52107793188 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52107793188 name=ecc-trajectory-scale-audit-52107793188
- JSON parse run=52107793188 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52107793188 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
