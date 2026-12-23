# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 04:55 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**36**
- JSON 文件：**155**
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
| ECC full-window boundary consensus audit | [51251116122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116122) | queued | 2026-12-23T04:54:03Z |
| ECC missing boundary observations audit | [51251116051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116051) | queued | 2026-12-23T04:54:03Z |
| ECC full-window consensus independent holdout | [51251116070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116070) | queued | 2026-12-23T04:54:03Z |
| ECC affine segment distortion audit | [51251116053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116053) | queued | 2026-12-23T04:54:03Z |
| ECC boundary discovery with spurious observations | [51251116045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116045) | queued | 2026-12-23T04:54:03Z |
| ECC math validation and experiments | [51251116055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116055) | queued | 2026-12-23T04:54:03Z |
| ECC missing boundary observations audit | [51251106279](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106279) | queued | 2026-12-23T04:53:59Z |
| ECC full-window boundary consensus audit | [51251106218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106218) | queued | 2026-12-23T04:53:59Z |
| ECC affine segment distortion audit | [51251106124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106124) | in_progress | 2026-12-23T04:54:09Z |
| ECC math validation and experiments | [51251106149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106149) | queued | 2026-12-23T04:53:59Z |
| ECC full-window consensus independent holdout | [51251106162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106162) | in_progress | 2026-12-23T04:54:09Z |
| ECC boundary discovery with spurious observations | [51251106203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106203) | in_progress | 2026-12-23T04:54:07Z |
| ECC math validation and experiments | [51251049823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049823) | queued | 2026-12-23T04:53:36Z |
| ECC full-window consensus independent holdout | [51251049800](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049800) | in_progress | 2026-12-23T04:53:54Z |
| ECC missing boundary observations audit | [51251049816](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049816) | in_progress | 2026-12-23T04:53:58Z |
| ECC boundary discovery with spurious observations | [51251049806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049806) | in_progress | 2026-12-23T04:53:58Z |
| ECC affine segment distortion audit | [51251049794](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049794) | success | 2026-12-23T04:54:02Z |
| ECC full-window boundary consensus audit | [51251049811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251049811) | success | 2026-12-23T04:54:04Z |
| ECC math validation and experiments | [51250994702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994702) | queued | 2026-12-23T04:53:14Z |
| ECC boundary discovery with spurious observations | [51250994771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994771) | success | 2026-12-23T04:53:48Z |
| ECC full-window boundary consensus audit | [51250994746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994746) | success | 2026-12-23T04:53:49Z |
| ECC affine segment distortion audit | [51250994712](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994712) | success | 2026-12-23T04:53:54Z |
| ECC missing boundary observations audit | [51250994778](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994778) | success | 2026-12-23T04:53:56Z |
| ECC full-window consensus independent holdout | [51250994743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250994743) | in_progress | 2026-12-23T04:53:52Z |
| ECC boundary discovery with spurious observations | [51250986720](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986720) | success | 2026-12-23T04:53:44Z |
| ECC affine segment distortion audit | [51250986725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986725) | success | 2026-12-23T04:53:32Z |
| ECC missing boundary observations audit | [51250986838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986838) | success | 2026-12-23T04:53:51Z |
| ECC full-window boundary consensus audit | [51250986708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986708) | success | 2026-12-23T04:53:49Z |
| ECC math validation and experiments | [51250986713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986713) | in_progress | 2026-12-23T04:53:55Z |
| ECC full-window consensus independent holdout | [51250986855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250986855) | success | 2026-12-23T04:54:08Z |
| ECC full-window boundary consensus audit | [51250979788](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979788) | success | 2026-12-23T04:53:34Z |
| ECC missing boundary observations audit | [51250979620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979620) | success | 2026-12-23T04:53:45Z |
| ECC full-window consensus independent holdout | [51250979555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979555) | success | 2026-12-23T04:53:40Z |
| ECC math validation and experiments | [51250979604](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979604) | in_progress | 2026-12-23T04:53:31Z |
| ECC boundary discovery with spurious observations | [51250979590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979590) | success | 2026-12-23T04:53:35Z |
| ECC affine segment distortion audit | [51250979583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51250979583) | success | 2026-12-23T04:53:29Z |
| ECC affine segment distortion audit | [51248781539](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781539) | success | 2026-12-23T04:39:30Z |
| ECC boundary discovery with spurious observations | [51248781475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781475) | success | 2026-12-23T04:39:36Z |
| ECC full-window consensus independent holdout | [51248781460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781460) | success | 2026-12-23T04:39:28Z |
| ECC full-window boundary consensus audit | [51248781436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781436) | success | 2026-12-23T04:39:29Z |
| ECC missing boundary observations audit | [51248781463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781463) | success | 2026-12-23T04:39:04Z |
| ECC math validation and experiments | [51248781459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248781459) | in_progress | 2026-12-23T04:54:06Z |
| ECC boundary discovery with spurious observations | [51248774935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774935) | success | 2026-12-23T04:39:14Z |
| ECC full-window consensus independent holdout | [51248774932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774932) | success | 2026-12-23T04:39:22Z |
| ECC missing boundary observations audit | [51248774881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774881) | success | 2026-12-23T04:38:56Z |
| ECC full-window boundary consensus audit | [51248774926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774926) | success | 2026-12-23T04:39:08Z |
| ECC affine segment distortion audit | [51248774910](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774910) | success | 2026-12-23T04:38:59Z |
| ECC math validation and experiments | [51248774925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248774925) | failure | 2026-12-23T04:47:56Z |
| ECC affine segment distortion audit | [51248768139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768139) | success | 2026-12-23T04:38:47Z |
| ECC full-window boundary consensus audit | [51248768146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768146) | success | 2026-12-23T04:38:52Z |
| ECC missing boundary observations audit | [51248768136](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768136) | success | 2026-12-23T04:38:48Z |
| ECC full-window consensus independent holdout | [51248768149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768149) | success | 2026-12-23T04:38:52Z |
| ECC boundary discovery with spurious observations | [51248768117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768117) | success | 2026-12-23T04:38:46Z |
| ECC math validation and experiments | [51248768135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248768135) | success | 2026-12-23T04:51:30Z |
| ECC missing boundary observations audit | [51248442592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442592) | success | 2026-12-23T04:36:46Z |
| ECC full-window consensus independent holdout | [51248442599](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442599) | success | 2026-12-23T04:36:52Z |
| ECC boundary discovery with spurious observations | [51248442457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442457) | success | 2026-12-23T04:37:05Z |
| ECC full-window boundary consensus audit | [51248442537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51248442537) | success | 2026-12-23T04:36:49Z |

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

- JSON parse run=51250994702 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51250994702 name=ecc-source-seven-piece-visualization-51250994702
- JSON parse run=51250986713 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51250986713 name=ecc-source-seven-piece-visualization-51250986713
- JSON parse run=51250979604 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51250979604 name=ecc-source-seven-piece-visualization-51250979604
- JSON parse run=51248781459 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248781459 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248781459 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248781459 name=ecc-seven-piece-quantization-robustness-51248781459
- JSON parse run=51248781459 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51248781459 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51248781459 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51248781459 name=ecc-trajectory-scale-audit-51248781459
- JSON parse run=51248781459 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51248781459 name=ecc-source-seven-piece-visualization-51248781459
- JSON parse run=51248774925 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248774925 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248774925 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248774925 name=ecc-seven-piece-quantization-robustness-51248774925
- JSON parse run=51248774925 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51248774925 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51248774925 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51248774925 name=ecc-trajectory-scale-audit-51248774925
- JSON parse run=51248774925 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51248774925 name=ecc-source-seven-piece-visualization-51248774925
- JSON parse run=51248768135 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51248768135 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51248768135 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51248768135 name=ecc-seven-piece-quantization-robustness-51248768135
