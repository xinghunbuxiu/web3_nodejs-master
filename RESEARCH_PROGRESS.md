# ECC 研究进展（自动汇总）

> 生成时间：2026-12-30 04:52 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**52**
- 成功运行：**43**
- JSON 文件：**220**
- 原始记录：**37769**
- 有效记录：**7552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2020 | 70.9% | 1.00 |
| 4 | 2232 | 91.6% | 1.00 |
| 5 | 1852 | 97.1% | 1.00 |
| 6 | 1448 | 98.1% | 1.00 |

- 总体 Top-1：**88.7%**（6696/7552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（5263/5532）
- 错误排名中 score margin 为 0：**764/856**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**5000**
- 接受：**3565**；拒绝：**1435**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（3565/3565）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1240 | 805 | 100.0% |
| 4 | 1540 | 1210 | 100.0% |
| 5 | 1200 | 885 | 100.0% |
| 6 | 1020 | 665 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC boundary discovery with spurious observations | [52679907034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679907034) | success | 2026-12-30T04:35:02Z |
| ECC full-window consensus independent holdout | [52679906966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679906966) | success | 2026-12-30T04:35:30Z |
| ECC full-window boundary consensus audit | [52679906987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679906987) | success | 2026-12-30T04:35:15Z |
| ECC missing boundary observations audit | [52679906938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679906938) | success | 2026-12-30T04:35:14Z |
| ECC affine segment distortion audit | [52679906979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679906979) | success | 2026-12-30T04:35:11Z |
| ECC math validation and experiments | [52679907047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679907047) | failure | 2026-12-30T04:50:27Z |
| ECC full-window consensus independent holdout | [52679901135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901135) | success | 2026-12-30T04:34:37Z |
| ECC full-window boundary consensus audit | [52679901073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901073) | success | 2026-12-30T04:34:24Z |
| ECC missing boundary observations audit | [52679901214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901214) | success | 2026-12-30T04:34:22Z |
| ECC affine segment distortion audit | [52679901130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901130) | success | 2026-12-30T04:34:26Z |
| ECC boundary discovery with spurious observations | [52679901140](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901140) | success | 2026-12-30T04:34:47Z |
| ECC math validation and experiments | [52679901204](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679901204) | in_progress | 2026-12-30T04:37:49Z |
| ECC boundary discovery with spurious observations | [52679648347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648347) | success | 2026-12-30T04:33:13Z |
| ECC full-window consensus independent holdout | [52679648319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648319) | success | 2026-12-30T04:33:23Z |
| ECC affine segment distortion audit | [52679648340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648340) | success | 2026-12-30T04:33:06Z |
| ECC missing boundary observations audit | [52679648445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648445) | success | 2026-12-30T04:33:08Z |
| ECC full-window boundary consensus audit | [52679648360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648360) | success | 2026-12-30T04:33:10Z |
| ECC math validation and experiments | [52679648402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679648402) | failure | 2026-12-30T04:47:18Z |
| ECC full-window consensus independent holdout | [52679556193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556193) | success | 2026-12-30T04:32:34Z |
| ECC boundary discovery with spurious observations | [52679556196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556196) | success | 2026-12-30T04:32:25Z |
| ECC affine segment distortion audit | [52679556222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556222) | success | 2026-12-30T04:32:08Z |
| ECC full-window boundary consensus audit | [52679556271](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556271) | success | 2026-12-30T04:32:20Z |
| ECC missing boundary observations audit | [52679556273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556273) | success | 2026-12-30T04:32:19Z |
| ECC math validation and experiments | [52679556189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679556189) | in_progress | 2026-12-30T04:50:27Z |
| ECC affine segment distortion audit | [52679307540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307540) | success | 2026-12-30T04:31:23Z |
| ECC full-window consensus independent holdout | [52679307537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307537) | success | 2026-12-30T04:31:25Z |
| ECC full-window boundary consensus audit | [52679307410](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307410) | success | 2026-12-30T04:31:21Z |
| ECC boundary discovery with spurious observations | [52679307439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307439) | success | 2026-12-30T04:31:23Z |
| ECC missing boundary observations audit | [52679307457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307457) | success | 2026-12-30T04:31:28Z |
| ECC math validation and experiments | [52679307554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679307554) | failure | 2026-12-30T04:46:19Z |
| ECC full-window consensus independent holdout | [52679259567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259567) | success | 2026-12-30T04:30:56Z |
| ECC missing boundary observations audit | [52679259569](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259569) | success | 2026-12-30T04:30:31Z |
| ECC boundary discovery with spurious observations | [52679259554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259554) | success | 2026-12-30T04:30:38Z |
| ECC full-window boundary consensus audit | [52679259532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259532) | success | 2026-12-30T04:30:41Z |
| ECC affine segment distortion audit | [52679259546](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259546) | success | 2026-12-30T04:30:44Z |
| ECC math validation and experiments | [52679259583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679259583) | failure | 2026-12-30T04:49:46Z |
| ECC full-window boundary consensus audit | [52679247918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247918) | success | 2026-12-30T04:30:13Z |
| ECC boundary discovery with spurious observations | [52679247889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247889) | success | 2026-12-30T04:30:01Z |
| ECC affine segment distortion audit | [52679247919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247919) | success | 2026-12-30T04:29:53Z |
| ECC missing boundary observations audit | [52679247871](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247871) | success | 2026-12-30T04:29:56Z |
| ECC full-window consensus independent holdout | [52679247845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247845) | success | 2026-12-30T04:30:23Z |
| ECC math validation and experiments | [52679247857](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679247857) | failure | 2026-12-30T04:43:54Z |
| ECC missing boundary observations audit | [52679243197](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243197) | success | 2026-12-30T04:29:46Z |
| ECC full-window boundary consensus audit | [52679243145](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243145) | success | 2026-12-30T04:30:15Z |
| ECC boundary discovery with spurious observations | [52679243158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243158) | success | 2026-12-30T04:29:57Z |
| ECC full-window consensus independent holdout | [52679243260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243260) | success | 2026-12-30T04:30:06Z |
| ECC affine segment distortion audit | [52679243200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243200) | success | 2026-12-30T04:29:35Z |
| ECC math validation and experiments | [52679243341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679243341) | failure | 2026-12-30T04:48:09Z |
| ECC math validation and experiments | [52679238095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679238095) | failure | 2026-12-30T04:39:56Z |
| ECC affine segment distortion audit | [52679238003](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679238003) | success | 2026-12-30T04:29:34Z |
| ECC full-window boundary consensus audit | [52679238024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679238024) | success | 2026-12-30T04:29:44Z |
| ECC boundary discovery with spurious observations | [52679238039](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52679238039) | success | 2026-12-30T04:29:46Z |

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

- JSON parse run=52679907047 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52679907047 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52679907047 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52679907047 name=ecc-seven-piece-quantization-robustness-52679907047
- JSON parse run=52679907047 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52679907047 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52679907047 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52679907047 name=ecc-trajectory-scale-audit-52679907047
- JSON parse run=52679901204 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52679901204 name=ecc-source-seven-piece-visualization-52679901204
- JSON parse run=52679901204 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52679901204 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52679901204 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52679901204 name=ecc-trajectory-scale-audit-52679901204
- JSON parse run=52679648402 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52679648402 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52679648402 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52679648402 name=ecc-seven-piece-quantization-robustness-52679648402
- JSON parse run=52679648402 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52679648402 name=ecc-source-seven-piece-visualization-52679648402
- JSON parse run=52679556189 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52679556189 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52679556189 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52679556189 name=ecc-seven-piece-quantization-robustness-52679556189
- JSON parse run=52679556189 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52679556189 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52679556189 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52679556189 name=ecc-trajectory-scale-audit-52679556189
- JSON parse run=52679307554 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52679307554 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
