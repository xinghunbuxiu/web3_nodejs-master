# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 09:51 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**47**
- JSON 文件：**119**
- 原始记录：**24521**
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
| ECC math validation and experiments | [51301969464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969464) | queued | 2026-12-23T09:49:06Z |
| ECC full-window boundary consensus audit | [51301969433](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969433) | success | 2026-12-23T09:50:15Z |
| ECC boundary discovery with spurious observations | [51301969416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969416) | success | 2026-12-23T09:49:58Z |
| ECC full-window consensus independent holdout | [51301969590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969590) | success | 2026-12-23T09:50:30Z |
| ECC affine segment distortion audit | [51301969563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969563) | success | 2026-12-23T09:50:46Z |
| ECC missing boundary observations audit | [51301969432](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301969432) | success | 2026-12-23T09:50:50Z |
| ECC math validation and experiments | [51301957868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301957868) | queued | 2026-12-23T09:49:02Z |
| ECC affine segment distortion audit | [51301957919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301957919) | success | 2026-12-23T09:50:18Z |
| ECC full-window boundary consensus audit | [51301958000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301958000) | success | 2026-12-23T09:50:03Z |
| ECC boundary discovery with spurious observations | [51301958071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301958071) | success | 2026-12-23T09:49:59Z |
| ECC missing boundary observations audit | [51301957881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301957881) | success | 2026-12-23T09:50:11Z |
| ECC full-window consensus independent holdout | [51301957939](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301957939) | success | 2026-12-23T09:50:25Z |
| ECC math validation and experiments | [51301921988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301921988) | queued | 2026-12-23T09:48:51Z |
| ECC missing boundary observations audit | [51301922000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301922000) | success | 2026-12-23T09:49:44Z |
| ECC boundary discovery with spurious observations | [51301922029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301922029) | success | 2026-12-23T09:49:36Z |
| ECC affine segment distortion audit | [51301921944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301921944) | success | 2026-12-23T09:50:02Z |
| ECC full-window boundary consensus audit | [51301922004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301922004) | success | 2026-12-23T09:50:13Z |
| ECC full-window consensus independent holdout | [51301921891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301921891) | success | 2026-12-23T09:50:13Z |
| ECC full-window boundary consensus audit | [51301908299](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908299) | success | 2026-12-23T09:49:23Z |
| ECC missing boundary observations audit | [51301908474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908474) | success | 2026-12-23T09:49:38Z |
| ECC math validation and experiments | [51301908335](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908335) | queued | 2026-12-23T09:48:46Z |
| ECC affine segment distortion audit | [51301908200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908200) | success | 2026-12-23T09:49:27Z |
| ECC boundary discovery with spurious observations | [51301908287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908287) | success | 2026-12-23T09:49:27Z |
| ECC full-window consensus independent holdout | [51301908346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301908346) | success | 2026-12-23T09:49:56Z |
| ECC math validation and experiments | [51301882182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882182) | queued | 2026-12-23T09:48:38Z |
| ECC missing boundary observations audit | [51301882106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882106) | success | 2026-12-23T09:49:14Z |
| ECC boundary discovery with spurious observations | [51301882101](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882101) | success | 2026-12-23T09:49:01Z |
| ECC full-window boundary consensus audit | [51301882083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882083) | success | 2026-12-23T09:48:59Z |
| ECC full-window consensus independent holdout | [51301882157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882157) | success | 2026-12-23T09:49:09Z |
| ECC affine segment distortion audit | [51301882085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301882085) | success | 2026-12-23T09:49:13Z |
| ECC affine segment distortion audit | [51301565733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565733) | success | 2026-12-23T09:48:36Z |
| ECC full-window boundary consensus audit | [51301565764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565764) | success | 2026-12-23T09:48:36Z |
| ECC math validation and experiments | [51301565747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565747) | in_progress | 2026-12-23T09:50:56Z |
| ECC full-window consensus independent holdout | [51301565809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565809) | success | 2026-12-23T09:48:13Z |
| ECC boundary discovery with spurious observations | [51301565696](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565696) | success | 2026-12-23T09:48:49Z |
| ECC missing boundary observations audit | [51301565693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301565693) | success | 2026-12-23T09:48:53Z |
| ECC boundary discovery with spurious observations | [51301558588](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558588) | success | 2026-12-23T09:48:31Z |
| ECC missing boundary observations audit | [51301558615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558615) | success | 2026-12-23T09:48:38Z |
| ECC full-window boundary consensus audit | [51301558554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558554) | success | 2026-12-23T09:48:33Z |
| ECC full-window consensus independent holdout | [51301558592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558592) | success | 2026-12-23T09:47:58Z |
| ECC affine segment distortion audit | [51301558601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558601) | success | 2026-12-23T09:48:23Z |
| ECC math validation and experiments | [51301558636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301558636) | in_progress | 2026-12-23T09:50:37Z |
| ECC boundary discovery with spurious observations | [51301547250](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547250) | success | 2026-12-23T09:47:15Z |
| ECC missing boundary observations audit | [51301547242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547242) | success | 2026-12-23T09:47:18Z |
| ECC affine segment distortion audit | [51301547144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547144) | success | 2026-12-23T09:47:11Z |
| ECC full-window boundary consensus audit | [51301547240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547240) | success | 2026-12-23T09:47:37Z |
| ECC full-window consensus independent holdout | [51301547239](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547239) | success | 2026-12-23T09:47:47Z |
| ECC math validation and experiments | [51301547137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301547137) | in_progress | 2026-12-23T09:49:25Z |
| ECC math validation and experiments | [51301421777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421777) | in_progress | 2026-12-23T09:48:34Z |
| ECC full-window consensus independent holdout | [51301421619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421619) | success | 2026-12-23T09:46:59Z |
| ECC full-window boundary consensus audit | [51301421653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421653) | success | 2026-12-23T09:47:34Z |
| ECC affine segment distortion audit | [51301421781](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421781) | success | 2026-12-23T09:46:54Z |
| ECC boundary discovery with spurious observations | [51301421785](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421785) | success | 2026-12-23T09:46:41Z |
| ECC missing boundary observations audit | [51301421782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301421782) | success | 2026-12-23T09:47:13Z |
| ECC math validation and experiments | [51301415408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301415408) | in_progress | 2026-12-23T09:46:45Z |
| ECC full-window boundary consensus audit | [51301415435](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301415435) | success | 2026-12-23T09:46:30Z |
| ECC affine segment distortion audit | [51301415378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51301415378) | success | 2026-12-23T09:46:29Z |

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

- JSON parse run=51301565747 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51301565747 name=ecc-source-seven-piece-visualization-51301565747
- JSON parse run=51301558636 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51301558636 name=ecc-source-seven-piece-visualization-51301558636
- JSON parse run=51301547137 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51301547137 name=ecc-source-seven-piece-visualization-51301547137
- JSON parse run=51301421777 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51301421777 name=ecc-source-seven-piece-visualization-51301421777
- JSON parse run=51301415408 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51301415408 name=ecc-source-seven-piece-visualization-51301415408
