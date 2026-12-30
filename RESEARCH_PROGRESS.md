# ECC 研究进展（自动汇总）

> 生成时间：2026-12-30 05:21 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**51**
- 成功运行：**42**
- JSON 文件：**225**
- 原始记录：**35769**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [52683895750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895750) | queued | 2026-12-30T05:21:01Z |
| ECC affine segment distortion audit | [52683895567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895567) | success | 2026-12-30T05:05:45Z |
| ECC full-window boundary consensus audit | [52683895737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895737) | success | 2026-12-30T05:05:48Z |
| ECC missing boundary observations audit | [52683895663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895663) | success | 2026-12-30T05:05:48Z |
| ECC boundary discovery with spurious observations | [52683895653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895653) | success | 2026-12-30T05:05:38Z |
| ECC full-window consensus independent holdout | [52683895733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683895733) | success | 2026-12-30T05:06:02Z |
| ECC full-window consensus independent holdout | [52683867535](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683867535) | success | 2026-12-30T05:05:46Z |
| ECC affine segment distortion audit | [52683867074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683867074) | success | 2026-12-30T05:05:28Z |
| ECC boundary discovery with spurious observations | [52683867146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683867146) | success | 2026-12-30T05:05:33Z |
| ECC full-window boundary consensus audit | [52683867267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683867267) | success | 2026-12-30T05:05:25Z |
| ECC missing boundary observations audit | [52683867292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683867292) | success | 2026-12-30T05:05:37Z |
| ECC math validation and experiments | [52683866985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683866985) | failure | 2026-12-30T05:19:33Z |
| ECC boundary discovery with spurious observations | [52683828258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828258) | success | 2026-12-30T05:05:08Z |
| ECC full-window boundary consensus audit | [52683828137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828137) | success | 2026-12-30T05:05:09Z |
| ECC missing boundary observations audit | [52683828341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828341) | success | 2026-12-30T05:05:15Z |
| ECC affine segment distortion audit | [52683828193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828193) | success | 2026-12-30T05:05:13Z |
| ECC full-window consensus independent holdout | [52683828579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828579) | success | 2026-12-30T05:05:32Z |
| ECC math validation and experiments | [52683828486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52683828486) | failure | 2026-12-30T05:20:55Z |
| ECC missing boundary observations audit | [52682826944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826944) | success | 2026-12-30T05:02:05Z |
| ECC full-window consensus independent holdout | [52682826568](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826568) | success | 2026-12-30T05:01:35Z |
| ECC full-window boundary consensus audit | [52682826494](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826494) | success | 2026-12-30T05:01:18Z |
| ECC boundary discovery with spurious observations | [52682826663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826663) | success | 2026-12-30T05:01:28Z |
| ECC affine segment distortion audit | [52682826510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826510) | success | 2026-12-30T05:01:25Z |
| ECC math validation and experiments | [52682826572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682826572) | in_progress | 2026-12-30T05:20:58Z |
| ECC math validation and experiments | [52682799182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799182) | failure | 2026-12-30T05:13:16Z |
| ECC missing boundary observations audit | [52682799133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799133) | success | 2026-12-30T05:00:18Z |
| ECC boundary discovery with spurious observations | [52682799222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799222) | success | 2026-12-30T05:00:40Z |
| ECC affine segment distortion audit | [52682799186](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799186) | success | 2026-12-30T05:00:31Z |
| ECC full-window consensus independent holdout | [52682799473](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799473) | success | 2026-12-30T05:00:51Z |
| ECC full-window boundary consensus audit | [52682799211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682799211) | success | 2026-12-30T05:00:09Z |
| ECC full-window boundary consensus audit | [52682652288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652288) | success | 2026-12-30T04:58:47Z |
| ECC missing boundary observations audit | [52682652293](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652293) | success | 2026-12-30T04:58:49Z |
| ECC boundary discovery with spurious observations | [52682652429](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652429) | success | 2026-12-30T04:58:48Z |
| ECC full-window consensus independent holdout | [52682652349](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652349) | success | 2026-12-30T04:59:19Z |
| ECC affine segment distortion audit | [52682652239](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652239) | success | 2026-12-30T04:59:09Z |
| ECC math validation and experiments | [52682652452](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682652452) | failure | 2026-12-30T05:19:15Z |
| ECC math validation and experiments | [52682573218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573218) | failure | 2026-12-30T05:10:35Z |
| ECC missing boundary observations audit | [52682573378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573378) | success | 2026-12-30T04:58:04Z |
| ECC affine segment distortion audit | [52682573212](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573212) | success | 2026-12-30T04:57:42Z |
| ECC full-window consensus independent holdout | [52682573238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573238) | success | 2026-12-30T04:57:49Z |
| ECC full-window boundary consensus audit | [52682573207](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573207) | success | 2026-12-30T04:57:34Z |
| ECC boundary discovery with spurious observations | [52682573264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682573264) | success | 2026-12-30T04:57:35Z |
| ECC math validation and experiments | [52682559711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559711) | failure | 2026-12-30T05:11:40Z |
| ECC full-window boundary consensus audit | [52682559616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559616) | success | 2026-12-30T04:56:40Z |
| ECC full-window consensus independent holdout | [52682559586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559586) | success | 2026-12-30T04:56:49Z |
| ECC affine segment distortion audit | [52682559575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559575) | success | 2026-12-30T04:56:31Z |
| ECC missing boundary observations audit | [52682559559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559559) | success | 2026-12-30T04:56:18Z |
| ECC boundary discovery with spurious observations | [52682559557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682559557) | success | 2026-12-30T04:56:26Z |
| ECC math validation and experiments | [52682547777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682547777) | failure | 2026-12-30T05:10:42Z |
| ECC full-window boundary consensus audit | [52682547797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682547797) | success | 2026-12-30T04:55:30Z |
| ECC boundary discovery with spurious observations | [52682547851](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52682547851) | success | 2026-12-30T04:55:34Z |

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

- JSON parse run=52683895750 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52683895750 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52683895750 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52683895750 name=ecc-seven-piece-quantization-robustness-52683895750
- JSON parse run=52683895750 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52683895750 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52683895750 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52683895750 name=ecc-trajectory-scale-audit-52683895750
- JSON parse run=52683866985 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52683866985 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52683866985 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52683866985 name=ecc-trajectory-scale-audit-52683866985
- JSON parse run=52683828486 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52683828486 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52683828486 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52683828486 name=ecc-trajectory-scale-audit-52683828486
- JSON parse run=52683828486 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52683828486 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52683828486 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52683828486 name=ecc-seven-piece-quantization-robustness-52683828486
- JSON parse run=52682826572 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52682826572 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52682826572 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52682826572 name=ecc-seven-piece-quantization-robustness-52682826572
- JSON parse run=52682799182 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52682799182 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=52682799182 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=52682799182 name=ecc-seven-piece-quantization-robustness-52682799182
- JSON parse run=52682799182 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52682799182 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
