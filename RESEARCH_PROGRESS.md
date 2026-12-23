# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 05:08 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**47**
- JSON 文件：**201**
- 原始记录：**42769**
- 有效记录：**12552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3260 | 71.6% | 1.00 |
| 4 | 3772 | 91.7% | 1.00 |
| 5 | 3052 | 96.9% | 1.00 |
| 6 | 2468 | 97.9% | 1.00 |

- 总体 Top-1：**89.0%**（11166/12552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8833/9292）
- 错误排名中 score margin 为 0：**1239/1386**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**10000**
- 接受：**7130**；拒绝：**2870**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（7130/7130）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2480 | 1610 | 100.0% |
| 4 | 3080 | 2420 | 100.0% |
| 5 | 2400 | 1770 | 100.0% |
| 6 | 2040 | 1330 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51251648176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648176) | success | 2026-12-23T04:58:51Z |
| ECC missing boundary observations audit | [51251648068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648068) | success | 2026-12-23T04:59:28Z |
| ECC full-window consensus independent holdout | [51251648093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648093) | success | 2026-12-23T05:00:10Z |
| ECC boundary discovery with spurious observations | [51251648049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648049) | success | 2026-12-23T04:59:44Z |
| ECC affine segment distortion audit | [51251648158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648158) | success | 2026-12-23T04:59:48Z |
| ECC math validation and experiments | [51251648065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648065) | in_progress | 2026-12-23T05:01:38Z |
| ECC full-window boundary consensus audit | [51251643760](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643760) | success | 2026-12-23T04:58:30Z |
| ECC missing boundary observations audit | [51251643652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643652) | success | 2026-12-23T04:59:25Z |
| ECC boundary discovery with spurious observations | [51251643686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643686) | success | 2026-12-23T04:59:24Z |
| ECC affine segment distortion audit | [51251643699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643699) | success | 2026-12-23T04:59:22Z |
| ECC full-window consensus independent holdout | [51251643765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643765) | success | 2026-12-23T04:59:29Z |
| ECC math validation and experiments | [51251643617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643617) | in_progress | 2026-12-23T05:01:14Z |
| ECC boundary discovery with spurious observations | [51251597761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597761) | success | 2026-12-23T04:58:40Z |
| ECC full-window boundary consensus audit | [51251597900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597900) | success | 2026-12-23T04:58:26Z |
| ECC affine segment distortion audit | [51251597805](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597805) | success | 2026-12-23T04:59:25Z |
| ECC full-window consensus independent holdout | [51251597776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597776) | success | 2026-12-23T04:59:30Z |
| ECC missing boundary observations audit | [51251597759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597759) | success | 2026-12-23T04:59:22Z |
| ECC math validation and experiments | [51251597889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889) | in_progress | 2026-12-23T05:00:46Z |
| ECC affine segment distortion audit | [51251590977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590977) | success | 2026-12-23T04:59:02Z |
| ECC missing boundary observations audit | [51251590880](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590880) | success | 2026-12-23T04:59:05Z |
| ECC full-window boundary consensus audit | [51251590919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590919) | success | 2026-12-23T04:58:10Z |
| ECC boundary discovery with spurious observations | [51251590895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590895) | success | 2026-12-23T04:58:43Z |
| ECC full-window consensus independent holdout | [51251590967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590967) | success | 2026-12-23T04:59:27Z |
| ECC math validation and experiments | [51251590886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590886) | in_progress | 2026-12-23T05:00:14Z |
| ECC missing boundary observations audit | [51251584079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584079) | success | 2026-12-23T04:59:03Z |
| ECC affine segment distortion audit | [51251584051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584051) | success | 2026-12-23T04:58:18Z |
| ECC boundary discovery with spurious observations | [51251584052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584052) | success | 2026-12-23T04:58:18Z |
| ECC full-window boundary consensus audit | [51251584070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584070) | success | 2026-12-23T04:57:50Z |
| ECC full-window consensus independent holdout | [51251584014](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584014) | success | 2026-12-23T04:58:46Z |
| ECC math validation and experiments | [51251584073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584073) | in_progress | 2026-12-23T04:59:44Z |
| ECC missing boundary observations audit | [51251579264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579264) | success | 2026-12-23T04:57:59Z |
| ECC full-window boundary consensus audit | [51251579329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579329) | success | 2026-12-23T04:57:49Z |
| ECC boundary discovery with spurious observations | [51251579257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579257) | success | 2026-12-23T04:58:23Z |
| ECC math validation and experiments | [51251579330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579330) | in_progress | 2026-12-23T04:58:53Z |
| ECC affine segment distortion audit | [51251579249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579249) | success | 2026-12-23T04:58:05Z |
| ECC full-window consensus independent holdout | [51251579314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579314) | success | 2026-12-23T04:58:40Z |
| ECC math validation and experiments | [51251573945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573945) | in_progress | 2026-12-23T04:57:37Z |
| ECC affine segment distortion audit | [51251573924](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573924) | success | 2026-12-23T04:57:27Z |
| ECC missing boundary observations audit | [51251574005](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251574005) | success | 2026-12-23T04:57:29Z |
| ECC boundary discovery with spurious observations | [51251573938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573938) | success | 2026-12-23T04:57:37Z |
| ECC full-window boundary consensus audit | [51251573878](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573878) | success | 2026-12-23T04:57:44Z |
| ECC full-window consensus independent holdout | [51251573881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573881) | success | 2026-12-23T04:57:52Z |
| ECC boundary discovery with spurious observations | [51251141585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141585) | success | 2026-12-23T04:55:04Z |
| ECC full-window consensus independent holdout | [51251141634](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141634) | success | 2026-12-23T04:55:07Z |
| ECC missing boundary observations audit | [51251141612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141612) | success | 2026-12-23T04:55:07Z |
| ECC math validation and experiments | [51251141570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141570) | in_progress | 2026-12-23T05:06:48Z |
| ECC full-window boundary consensus audit | [51251141615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141615) | success | 2026-12-23T04:54:48Z |
| ECC affine segment distortion audit | [51251141614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141614) | success | 2026-12-23T04:54:52Z |
| ECC missing boundary observations audit | [51251116051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116051) | success | 2026-12-23T04:54:30Z |
| ECC affine segment distortion audit | [51251116053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116053) | success | 2026-12-23T04:54:53Z |
| ECC boundary discovery with spurious observations | [51251116045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116045) | success | 2026-12-23T04:54:45Z |
| ECC full-window consensus independent holdout | [51251116070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116070) | success | 2026-12-23T04:54:50Z |
| ECC full-window boundary consensus audit | [51251116122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116122) | success | 2026-12-23T04:54:51Z |
| ECC math validation and experiments | [51251116055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116055) | in_progress | 2026-12-23T05:06:01Z |
| ECC affine segment distortion audit | [51251106124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106124) | success | 2026-12-23T04:54:25Z |
| ECC full-window consensus independent holdout | [51251106162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106162) | success | 2026-12-23T04:54:37Z |
| ECC math validation and experiments | [51251106149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106149) | in_progress | 2026-12-23T04:55:17Z |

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

- JSON parse run=51251648065 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251648065 name=ecc-source-seven-piece-visualization-51251648065
- JSON parse run=51251643617 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251643617 name=ecc-source-seven-piece-visualization-51251643617
- JSON parse run=51251597889 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251597889 name=ecc-source-seven-piece-visualization-51251597889
- JSON parse run=51251590886 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251590886 name=ecc-source-seven-piece-visualization-51251590886
- JSON parse run=51251584073 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51251584073 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51251584073 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51251584073 name=ecc-seven-piece-quantization-robustness-51251584073
- JSON parse run=51251584073 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251584073 name=ecc-source-seven-piece-visualization-51251584073
- JSON parse run=51251584073 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51251584073 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51251584073 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51251584073 name=ecc-trajectory-scale-audit-51251584073
- JSON parse run=51251579330 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251579330 name=ecc-source-seven-piece-visualization-51251579330
- JSON parse run=51251573945 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51251573945 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51251573945 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51251573945 name=ecc-trajectory-scale-audit-51251573945
- JSON parse run=51251573945 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251573945 name=ecc-source-seven-piece-visualization-51251573945
- JSON parse run=51251573945 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51251573945 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51251573945 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51251573945 name=ecc-seven-piece-quantization-robustness-51251573945
