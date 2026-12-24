# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 03:07 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**48**
- JSON 文件：**116**
- 原始记录：**21521**
- 有效记录：**4552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1276 | 70.0% | 1.00 |
| 4 | 1308 | 91.4% | 1.00 |
| 5 | 1132 | 97.3% | 1.00 |
| 6 | 836 | 98.4% | 1.00 |

- 总体 Top-1：**88.2%**（4014/4552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.3%**（3121/3276）
- 错误排名中 score margin 为 0：**479/538**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**2000**
- 接受：**1426**；拒绝：**574**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（1426/1426）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 496 | 322 | 100.0% |
| 4 | 616 | 484 | 100.0% |
| 5 | 480 | 354 | 100.0% |
| 6 | 408 | 266 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51495840134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840134) | queued | 2026-12-24T02:56:07Z |
| ECC full-window boundary consensus audit | [51495840157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840157) | success | 2026-12-24T03:03:48Z |
| ECC full-window consensus independent holdout | [51495840150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840150) | success | 2026-12-24T03:03:58Z |
| ECC boundary discovery with spurious observations | [51495840036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840036) | success | 2026-12-24T03:04:20Z |
| ECC missing boundary observations audit | [51495840022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840022) | success | 2026-12-24T03:03:26Z |
| ECC affine segment distortion audit | [51495840144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840144) | success | 2026-12-24T03:03:38Z |
| ECC math validation and experiments | [51495815353](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815353) | queued | 2026-12-24T02:55:56Z |
| ECC missing boundary observations audit | [51495815228](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815228) | success | 2026-12-24T03:02:58Z |
| ECC boundary discovery with spurious observations | [51495815286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815286) | success | 2026-12-24T03:03:02Z |
| ECC full-window consensus independent holdout | [51495815297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815297) | success | 2026-12-24T03:03:05Z |
| ECC affine segment distortion audit | [51495815354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815354) | success | 2026-12-24T03:03:20Z |
| ECC full-window boundary consensus audit | [51495815383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815383) | success | 2026-12-24T03:03:30Z |
| ECC math validation and experiments | [51495810511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810511) | queued | 2026-12-24T02:55:54Z |
| ECC full-window boundary consensus audit | [51495810338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810338) | success | 2026-12-24T03:02:05Z |
| ECC boundary discovery with spurious observations | [51495810347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810347) | success | 2026-12-24T03:02:17Z |
| ECC affine segment distortion audit | [51495810416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810416) | success | 2026-12-24T03:02:17Z |
| ECC full-window consensus independent holdout | [51495810466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810466) | success | 2026-12-24T03:02:23Z |
| ECC missing boundary observations audit | [51495810414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810414) | success | 2026-12-24T03:02:36Z |
| ECC math validation and experiments | [51495805229](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805229) | queued | 2026-12-24T02:55:52Z |
| ECC full-window consensus independent holdout | [51495805267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805267) | success | 2026-12-24T03:01:12Z |
| ECC affine segment distortion audit | [51495805278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805278) | success | 2026-12-24T03:01:56Z |
| ECC boundary discovery with spurious observations | [51495805324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805324) | success | 2026-12-24T03:01:49Z |
| ECC full-window boundary consensus audit | [51495805206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805206) | success | 2026-12-24T03:01:13Z |
| ECC missing boundary observations audit | [51495805244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805244) | success | 2026-12-24T03:02:09Z |
| ECC math validation and experiments | [51495799561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799561) | queued | 2026-12-24T02:55:50Z |
| ECC missing boundary observations audit | [51495799565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799565) | success | 2026-12-24T03:00:16Z |
| ECC full-window consensus independent holdout | [51495799533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799533) | success | 2026-12-24T03:00:58Z |
| ECC full-window boundary consensus audit | [51495799600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799600) | success | 2026-12-24T03:00:39Z |
| ECC boundary discovery with spurious observations | [51495799574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799574) | success | 2026-12-24T03:00:29Z |
| ECC affine segment distortion audit | [51495799514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799514) | success | 2026-12-24T03:00:35Z |
| ECC math validation and experiments | [51495760264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760264) | queued | 2026-12-24T02:55:33Z |
| ECC full-window boundary consensus audit | [51495760256](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760256) | success | 2026-12-24T02:59:06Z |
| ECC missing boundary observations audit | [51495760296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760296) | success | 2026-12-24T02:59:35Z |
| ECC boundary discovery with spurious observations | [51495760252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760252) | success | 2026-12-24T02:59:24Z |
| ECC full-window consensus independent holdout | [51495760268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760268) | success | 2026-12-24T02:59:48Z |
| ECC affine segment distortion audit | [51495760249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760249) | success | 2026-12-24T02:59:56Z |
| ECC math validation and experiments | [51495754850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754850) | queued | 2026-12-24T02:55:31Z |
| ECC full-window consensus independent holdout | [51495754852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754852) | success | 2026-12-24T02:58:15Z |
| ECC affine segment distortion audit | [51495754860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754860) | success | 2026-12-24T02:58:56Z |
| ECC full-window boundary consensus audit | [51495754873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754873) | success | 2026-12-24T02:58:50Z |
| ECC boundary discovery with spurious observations | [51495754820](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754820) | success | 2026-12-24T02:59:05Z |
| ECC missing boundary observations audit | [51495754875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754875) | success | 2026-12-24T02:58:18Z |
| ECC missing boundary observations audit | [51495530023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530023) | success | 2026-12-24T02:57:18Z |
| ECC affine segment distortion audit | [51495529936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495529936) | success | 2026-12-24T02:57:02Z |
| ECC boundary discovery with spurious observations | [51495530162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530162) | success | 2026-12-24T02:57:44Z |
| ECC full-window boundary consensus audit | [51495530057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530057) | success | 2026-12-24T02:57:55Z |
| ECC full-window consensus independent holdout | [51495530077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530077) | success | 2026-12-24T02:57:46Z |
| ECC math validation and experiments | [51495529979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495529979) | in_progress | 2026-12-24T03:07:12Z |
| ECC missing boundary observations audit | [51495483928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483928) | success | 2026-12-24T02:56:33Z |
| ECC full-window boundary consensus audit | [51495484011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484011) | success | 2026-12-24T02:56:25Z |
| ECC affine segment distortion audit | [51495484131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484131) | success | 2026-12-24T02:56:44Z |
| ECC boundary discovery with spurious observations | [51495484041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484041) | success | 2026-12-24T02:56:54Z |
| ECC full-window consensus independent holdout | [51495483995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483995) | success | 2026-12-24T02:57:00Z |
| ECC math validation and experiments | [51495483959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483959) | in_progress | 2026-12-24T03:06:37Z |
| ECC affine segment distortion audit | [51495454118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454118) | success | 2026-12-24T02:55:50Z |
| ECC full-window boundary consensus audit | [51495454113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454113) | success | 2026-12-24T02:56:09Z |
| ECC boundary discovery with spurious observations | [51495454135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454135) | success | 2026-12-24T02:56:05Z |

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

- JSON parse run=51495529979 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51495529979 name=ecc-source-seven-piece-visualization-51495529979
- JSON parse run=51495483959 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51495483959 name=ecc-source-seven-piece-visualization-51495483959
