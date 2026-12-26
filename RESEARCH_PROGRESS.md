# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 14:16 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**49**
- JSON 文件：**230**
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
| ECC affine segment distortion audit | [51959473303](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473303) | success | 2026-12-26T14:13:24Z |
| ECC missing boundary observations audit | [51959473286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473286) | success | 2026-12-26T14:13:25Z |
| ECC boundary discovery with spurious observations | [51959473264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473264) | success | 2026-12-26T14:13:28Z |
| ECC full-window boundary consensus audit | [51959473260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473260) | success | 2026-12-26T14:13:27Z |
| ECC math validation and experiments | [51959473300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473300) | in_progress | 2026-12-26T14:13:27Z |
| ECC full-window consensus independent holdout | [51959473312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51959473312) | success | 2026-12-26T14:13:38Z |
| ECC affine segment distortion audit | [51958958110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958110) | success | 2026-12-26T14:08:58Z |
| ECC boundary discovery with spurious observations | [51958958096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958096) | success | 2026-12-26T14:09:11Z |
| ECC full-window boundary consensus audit | [51958958121](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958121) | success | 2026-12-26T14:09:16Z |
| ECC math validation and experiments | [51958958092](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958092) | in_progress | 2026-12-26T14:09:01Z |
| ECC full-window consensus independent holdout | [51958958102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958102) | success | 2026-12-26T14:09:04Z |
| ECC missing boundary observations audit | [51958958120](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958958120) | success | 2026-12-26T14:09:04Z |
| ECC full-window consensus independent holdout | [51958646260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646260) | success | 2026-12-26T14:06:27Z |
| ECC full-window boundary consensus audit | [51958646363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646363) | success | 2026-12-26T14:06:22Z |
| ECC boundary discovery with spurious observations | [51958646325](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646325) | success | 2026-12-26T14:06:22Z |
| ECC affine segment distortion audit | [51958646248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646248) | success | 2026-12-26T14:06:29Z |
| ECC missing boundary observations audit | [51958646312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646312) | success | 2026-12-26T14:06:24Z |
| ECC math validation and experiments | [51958646275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51958646275) | in_progress | 2026-12-26T14:14:31Z |
| ECC boundary discovery with spurious observations | [51957388662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388662) | success | 2026-12-26T13:55:20Z |
| ECC full-window boundary consensus audit | [51957388663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388663) | success | 2026-12-26T13:55:32Z |
| ECC missing boundary observations audit | [51957388807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388807) | success | 2026-12-26T13:55:31Z |
| ECC full-window consensus independent holdout | [51957388701](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388701) | success | 2026-12-26T13:55:22Z |
| ECC affine segment distortion audit | [51957388863](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388863) | success | 2026-12-26T13:55:18Z |
| ECC math validation and experiments | [51957388659](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51957388659) | success | 2026-12-26T14:04:28Z |
| ECC full-window boundary consensus audit | [51953937610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937610) | success | 2026-12-26T13:24:27Z |
| ECC full-window consensus independent holdout | [51953937522](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937522) | success | 2026-12-26T13:24:19Z |
| ECC boundary discovery with spurious observations | [51953937533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937533) | success | 2026-12-26T13:24:25Z |
| ECC affine segment distortion audit | [51953937516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937516) | success | 2026-12-26T13:24:10Z |
| ECC missing boundary observations audit | [51953937506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937506) | success | 2026-12-26T13:24:10Z |
| ECC math validation and experiments | [51953937524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953937524) | success | 2026-12-26T13:41:24Z |
| ECC full-window consensus independent holdout | [51953933195](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933195) | success | 2026-12-26T13:24:26Z |
| ECC boundary discovery with spurious observations | [51953933113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933113) | success | 2026-12-26T13:24:15Z |
| ECC affine segment distortion audit | [51953933176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933176) | success | 2026-12-26T13:24:14Z |
| ECC full-window boundary consensus audit | [51953933409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933409) | success | 2026-12-26T13:24:14Z |
| ECC missing boundary observations audit | [51953933119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933119) | success | 2026-12-26T13:24:14Z |
| ECC math validation and experiments | [51953933253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51953933253) | success | 2026-12-26T13:35:44Z |
| ECC full-window boundary consensus audit | [51950438783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438783) | success | 2026-12-26T12:53:09Z |
| ECC boundary discovery with spurious observations | [51950438785](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438785) | success | 2026-12-26T12:53:17Z |
| ECC missing boundary observations audit | [51950438723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438723) | success | 2026-12-26T12:53:22Z |
| ECC affine segment distortion audit | [51950438746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438746) | success | 2026-12-26T12:53:09Z |
| ECC full-window consensus independent holdout | [51950438747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438747) | success | 2026-12-26T12:53:13Z |
| ECC math validation and experiments | [51950438688](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950438688) | failure | 2026-12-26T13:02:19Z |
| ECC full-window boundary consensus audit | [51950401330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401330) | success | 2026-12-26T12:52:47Z |
| ECC full-window consensus independent holdout | [51950401331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401331) | success | 2026-12-26T12:52:57Z |
| ECC affine segment distortion audit | [51950401354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401354) | success | 2026-12-26T12:52:46Z |
| ECC missing boundary observations audit | [51950401365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401365) | success | 2026-12-26T12:52:48Z |
| ECC boundary discovery with spurious observations | [51950401320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401320) | success | 2026-12-26T12:52:50Z |
| ECC math validation and experiments | [51950401383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51950401383) | success | 2026-12-26T13:09:33Z |
| ECC full-window boundary consensus audit | [51949995218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995218) | success | 2026-12-26T12:49:12Z |
| ECC full-window consensus independent holdout | [51949995184](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995184) | success | 2026-12-26T12:49:18Z |
| ECC missing boundary observations audit | [51949995160](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995160) | success | 2026-12-26T12:49:12Z |
| ECC boundary discovery with spurious observations | [51949995148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995148) | success | 2026-12-26T12:49:08Z |
| ECC affine segment distortion audit | [51949995137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51949995137) | success | 2026-12-26T12:49:07Z |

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

- JSON parse run=51959473300 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51959473300 name=ecc-source-seven-piece-visualization-51959473300
- JSON parse run=51958958092 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51958958092 name=ecc-source-seven-piece-visualization-51958958092
- JSON parse run=51958646275 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51958646275 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51958646275 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51958646275 name=ecc-seven-piece-quantization-robustness-51958646275
- JSON parse run=51958646275 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51958646275 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51958646275 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51958646275 name=ecc-trajectory-scale-audit-51958646275
- JSON parse run=51958646275 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51958646275 name=ecc-source-seven-piece-visualization-51958646275
- JSON parse run=51957388659 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51957388659 name=ecc-source-seven-piece-visualization-51957388659
- JSON parse run=51957388659 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51957388659 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51957388659 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51957388659 name=ecc-trajectory-scale-audit-51957388659
- JSON parse run=51957388659 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51957388659 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51957388659 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51957388659 name=ecc-seven-piece-quantization-robustness-51957388659
- JSON parse run=51953937524 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51953937524 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51953937524 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51953937524 name=ecc-seven-piece-quantization-robustness-51953937524
- JSON parse run=51953937524 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51953937524 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
