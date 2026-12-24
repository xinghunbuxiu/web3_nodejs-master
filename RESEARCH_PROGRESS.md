# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:17 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**49**
- JSON 文件：**125**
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
| ECC affine segment distortion audit | [51507429720](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429720) | success | 2026-12-24T04:15:44Z |
| ECC full-window boundary consensus audit | [51507429650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429650) | success | 2026-12-24T04:15:46Z |
| ECC full-window consensus independent holdout | [51507429645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429645) | success | 2026-12-24T04:16:04Z |
| ECC missing boundary observations audit | [51507429625](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429625) | success | 2026-12-24T04:15:57Z |
| ECC boundary discovery with spurious observations | [51507429575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429575) | success | 2026-12-24T04:15:54Z |
| ECC math validation and experiments | [51506447600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447600) | queued | 2026-12-24T04:08:33Z |
| ECC full-window boundary consensus audit | [51506447646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447646) | success | 2026-12-24T04:09:48Z |
| ECC boundary discovery with spurious observations | [51506447476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447476) | success | 2026-12-24T04:10:17Z |
| ECC full-window consensus independent holdout | [51506447469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447469) | success | 2026-12-24T04:10:59Z |
| ECC affine segment distortion audit | [51506447470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447470) | success | 2026-12-24T04:11:11Z |
| ECC missing boundary observations audit | [51506447483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447483) | success | 2026-12-24T04:10:51Z |
| ECC math validation and experiments | [51506422523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422523) | queued | 2026-12-24T04:08:22Z |
| ECC full-window boundary consensus audit | [51506422701](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422701) | success | 2026-12-24T04:09:04Z |
| ECC boundary discovery with spurious observations | [51506422552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422552) | success | 2026-12-24T04:09:54Z |
| ECC missing boundary observations audit | [51506422579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422579) | success | 2026-12-24T04:10:28Z |
| ECC full-window consensus independent holdout | [51506422584](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422584) | success | 2026-12-24T04:10:01Z |
| ECC affine segment distortion audit | [51506422570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422570) | success | 2026-12-24T04:11:00Z |
| ECC math validation and experiments | [51506417400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417400) | queued | 2026-12-24T04:08:20Z |
| ECC boundary discovery with spurious observations | [51506417288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417288) | success | 2026-12-24T04:08:53Z |
| ECC full-window boundary consensus audit | [51506417506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417506) | success | 2026-12-24T04:08:56Z |
| ECC full-window consensus independent holdout | [51506417497](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417497) | success | 2026-12-24T04:09:15Z |
| ECC missing boundary observations audit | [51506417426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417426) | success | 2026-12-24T04:10:03Z |
| ECC affine segment distortion audit | [51506417443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417443) | success | 2026-12-24T04:10:57Z |
| ECC boundary discovery with spurious observations | [51505627520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627520) | success | 2026-12-24T04:07:39Z |
| ECC affine segment distortion audit | [51505627514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627514) | success | 2026-12-24T04:06:18Z |
| ECC full-window boundary consensus audit | [51505627630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627630) | success | 2026-12-24T04:07:01Z |
| ECC full-window consensus independent holdout | [51505627507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627507) | success | 2026-12-24T04:07:02Z |
| ECC missing boundary observations audit | [51505627472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627472) | success | 2026-12-24T04:06:38Z |
| ECC math validation and experiments | [51505627516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627516) | queued | 2026-12-24T04:02:59Z |
| ECC missing boundary observations audit | [51505604044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604044) | success | 2026-12-24T04:05:55Z |
| ECC full-window boundary consensus audit | [51505604034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604034) | success | 2026-12-24T04:06:16Z |
| ECC affine segment distortion audit | [51505603983](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505603983) | success | 2026-12-24T04:06:17Z |
| ECC full-window consensus independent holdout | [51505604009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604009) | success | 2026-12-24T04:06:33Z |
| ECC boundary discovery with spurious observations | [51505604138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604138) | success | 2026-12-24T04:07:10Z |
| ECC math validation and experiments | [51505604162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604162) | in_progress | 2026-12-24T04:15:35Z |
| ECC missing boundary observations audit | [51505597889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597889) | success | 2026-12-24T04:05:18Z |
| ECC full-window consensus independent holdout | [51505597906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597906) | success | 2026-12-24T04:05:26Z |
| ECC full-window boundary consensus audit | [51505597967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597967) | success | 2026-12-24T04:05:35Z |
| ECC boundary discovery with spurious observations | [51505597856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597856) | success | 2026-12-24T04:05:37Z |
| ECC affine segment distortion audit | [51505597890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597890) | success | 2026-12-24T04:05:59Z |
| ECC math validation and experiments | [51505598277](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505598277) | in_progress | 2026-12-24T04:14:54Z |
| ECC boundary discovery with spurious observations | [51505590905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505590905) | success | 2026-12-24T04:05:01Z |
| ECC full-window boundary consensus audit | [51505591013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591013) | success | 2026-12-24T04:04:53Z |
| ECC full-window consensus independent holdout | [51505591030](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591030) | success | 2026-12-24T04:05:12Z |
| ECC affine segment distortion audit | [51505591020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591020) | success | 2026-12-24T04:05:31Z |
| ECC missing boundary observations audit | [51505591053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591053) | success | 2026-12-24T04:05:09Z |
| ECC math validation and experiments | [51505590985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505590985) | in_progress | 2026-12-24T04:14:18Z |
| ECC full-window consensus independent holdout | [51505584988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584988) | success | 2026-12-24T04:04:33Z |
| ECC boundary discovery with spurious observations | [51505584982](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584982) | success | 2026-12-24T04:04:41Z |
| ECC missing boundary observations audit | [51505585015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505585015) | success | 2026-12-24T04:04:54Z |
| ECC affine segment distortion audit | [51505584946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584946) | success | 2026-12-24T04:05:25Z |
| ECC full-window boundary consensus audit | [51505585024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505585024) | success | 2026-12-24T04:04:21Z |
| ECC math validation and experiments | [51505584937](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584937) | in_progress | 2026-12-24T04:13:58Z |
| ECC full-window consensus independent holdout | [51505564579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564579) | success | 2026-12-24T04:03:39Z |
| ECC missing boundary observations audit | [51505564642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564642) | success | 2026-12-24T04:04:34Z |
| ECC affine segment distortion audit | [51505564659](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564659) | success | 2026-12-24T04:05:24Z |
| ECC full-window boundary consensus audit | [51505564663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564663) | success | 2026-12-24T04:03:17Z |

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

- JSON parse run=51505627516 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505627516 name=ecc-source-seven-piece-visualization-51505627516
- JSON parse run=51505604162 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505604162 name=ecc-source-seven-piece-visualization-51505604162
- JSON parse run=51505598277 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505598277 name=ecc-source-seven-piece-visualization-51505598277
- JSON parse run=51505590985 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505590985 name=ecc-source-seven-piece-visualization-51505590985
- JSON parse run=51505584937 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505584937 name=ecc-source-seven-piece-visualization-51505584937
