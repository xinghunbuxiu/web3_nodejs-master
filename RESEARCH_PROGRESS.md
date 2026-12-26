# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 04:16 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**49**
- JSON 文件：**250**
- 原始记录：**40769**
- 有效记录：**10552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2764 | 71.4% | 1.00 |
| 4 | 3156 | 91.7% | 1.00 |
| 5 | 2572 | 97.0% | 1.00 |
| 6 | 2060 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（9378/10552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（7405/7788）
- 错误排名中 score margin 为 0：**1049/1174**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**8000**
- 接受：**5704**；拒绝：**2296**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（5704/5704）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1984 | 1288 | 100.0% |
| 4 | 2464 | 1936 | 100.0% |
| 5 | 1920 | 1416 | 100.0% |
| 6 | 1632 | 1064 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [51894313697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313697) | success | 2026-12-26T04:05:33Z |
| ECC full-window boundary consensus audit | [51894313675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313675) | success | 2026-12-26T04:05:34Z |
| ECC boundary discovery with spurious observations | [51894313641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313641) | success | 2026-12-26T04:05:41Z |
| ECC full-window consensus independent holdout | [51894313626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313626) | success | 2026-12-26T04:05:39Z |
| ECC math validation and experiments | [51894313653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313653) | in_progress | 2026-12-26T04:05:40Z |
| ECC missing boundary observations audit | [51894313672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894313672) | success | 2026-12-26T04:05:45Z |
| ECC affine segment distortion audit | [51894266592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266592) | success | 2026-12-26T04:05:02Z |
| ECC boundary discovery with spurious observations | [51894266595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266595) | success | 2026-12-26T04:05:03Z |
| ECC missing boundary observations audit | [51894266643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266643) | success | 2026-12-26T04:05:01Z |
| ECC full-window consensus independent holdout | [51894266589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266589) | success | 2026-12-26T04:05:12Z |
| ECC full-window boundary consensus audit | [51894266619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266619) | success | 2026-12-26T04:05:07Z |
| ECC math validation and experiments | [51894266645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894266645) | success | 2026-12-26T04:14:21Z |
| ECC math validation and experiments | [51894190593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190593) | in_progress | 2026-12-26T04:04:09Z |
| ECC boundary discovery with spurious observations | [51894190536](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190536) | success | 2026-12-26T04:04:21Z |
| ECC affine segment distortion audit | [51894190566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190566) | success | 2026-12-26T04:04:22Z |
| ECC full-window boundary consensus audit | [51894190582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190582) | success | 2026-12-26T04:04:20Z |
| ECC missing boundary observations audit | [51894190571](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190571) | success | 2026-12-26T04:04:23Z |
| ECC full-window consensus independent holdout | [51894190589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51894190589) | success | 2026-12-26T04:04:33Z |
| ECC boundary discovery with spurious observations | [51893747515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747515) | success | 2026-12-26T04:00:36Z |
| ECC missing boundary observations audit | [51893747435](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747435) | success | 2026-12-26T04:00:40Z |
| ECC full-window boundary consensus audit | [51893747407](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747407) | success | 2026-12-26T04:00:25Z |
| ECC affine segment distortion audit | [51893747465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747465) | success | 2026-12-26T04:00:26Z |
| ECC full-window consensus independent holdout | [51893747415](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747415) | success | 2026-12-26T04:00:35Z |
| ECC math validation and experiments | [51893747401](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893747401) | failure | 2026-12-26T04:12:05Z |
| ECC full-window boundary consensus audit | [51893707289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707289) | success | 2026-12-26T04:00:02Z |
| ECC missing boundary observations audit | [51893707275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707275) | success | 2026-12-26T04:00:04Z |
| ECC affine segment distortion audit | [51893707281](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707281) | success | 2026-12-26T04:00:12Z |
| ECC boundary discovery with spurious observations | [51893707295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707295) | success | 2026-12-26T04:00:19Z |
| ECC full-window consensus independent holdout | [51893707305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707305) | success | 2026-12-26T04:00:23Z |
| ECC math validation and experiments | [51893707267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893707267) | in_progress | 2026-12-26T04:14:47Z |
| ECC full-window boundary consensus audit | [51893687718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687718) | success | 2026-12-26T03:59:47Z |
| ECC affine segment distortion audit | [51893687705](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687705) | success | 2026-12-26T03:59:56Z |
| ECC boundary discovery with spurious observations | [51893687681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687681) | success | 2026-12-26T03:59:57Z |
| ECC full-window consensus independent holdout | [51893687663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687663) | success | 2026-12-26T04:00:02Z |
| ECC missing boundary observations audit | [51893687688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687688) | success | 2026-12-26T04:00:03Z |
| ECC math validation and experiments | [51893687675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893687675) | success | 2026-12-26T04:09:16Z |
| ECC full-window boundary consensus audit | [51893674341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674341) | success | 2026-12-26T03:59:40Z |
| ECC boundary discovery with spurious observations | [51893674306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674306) | success | 2026-12-26T03:59:40Z |
| ECC affine segment distortion audit | [51893674340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674340) | success | 2026-12-26T03:59:37Z |
| ECC missing boundary observations audit | [51893674320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674320) | success | 2026-12-26T03:59:38Z |
| ECC full-window consensus independent holdout | [51893674459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674459) | success | 2026-12-26T03:59:57Z |
| ECC math validation and experiments | [51893674292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51893674292) | success | 2026-12-26T04:11:08Z |
| ECC math validation and experiments | [51804710782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710782) | success | 2026-12-25T15:20:04Z |
| ECC boundary discovery with spurious observations | [51804710860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710860) | success | 2026-12-25T15:09:14Z |
| ECC full-window boundary consensus audit | [51804710799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710799) | success | 2026-12-25T15:09:16Z |
| ECC missing boundary observations audit | [51804710948](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710948) | success | 2026-12-25T15:09:16Z |
| ECC full-window consensus independent holdout | [51804710789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710789) | success | 2026-12-25T15:09:27Z |
| ECC affine segment distortion audit | [51804710790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710790) | success | 2026-12-25T15:09:09Z |
| ECC affine segment distortion audit | [51799897854](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897854) | success | 2026-12-25T14:30:11Z |
| ECC missing boundary observations audit | [51799897848](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897848) | success | 2026-12-25T14:30:16Z |
| ECC boundary discovery with spurious observations | [51799897920](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897920) | success | 2026-12-25T14:30:15Z |
| ECC full-window boundary consensus audit | [51799897868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897868) | success | 2026-12-25T14:30:13Z |
| ECC full-window consensus independent holdout | [51799897859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897859) | success | 2026-12-25T14:30:25Z |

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

- JSON parse run=51894313653 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51894313653 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51894313653 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51894313653 name=ecc-trajectory-scale-audit-51894313653
- JSON parse run=51894313653 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51894313653 name=ecc-source-seven-piece-visualization-51894313653
- JSON parse run=51894266645 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51894266645 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51894266645 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51894266645 name=ecc-trajectory-scale-audit-51894266645
- JSON parse run=51894266645 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51894266645 name=ecc-source-seven-piece-visualization-51894266645
- JSON parse run=51894266645 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51894266645 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51894266645 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51894266645 name=ecc-seven-piece-quantization-robustness-51894266645
- JSON parse run=51894190593 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51894190593 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51894190593 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51894190593 name=ecc-seven-piece-quantization-robustness-51894190593
- JSON parse run=51894190593 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51894190593 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51894190593 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51894190593 name=ecc-trajectory-scale-audit-51894190593
- JSON parse run=51894190593 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51894190593 name=ecc-source-seven-piece-visualization-51894190593
- JSON parse run=51893747401 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51893747401 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51893747401 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51893747401 name=ecc-seven-piece-quantization-robustness-51893747401
