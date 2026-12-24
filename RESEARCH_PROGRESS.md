# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:21 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**46**
- JSON 文件：**115**
- 原始记录：**23521**
- 有效记录：**6552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1772 | 70.7% | 1.00 |
| 4 | 1924 | 91.6% | 1.00 |
| 5 | 1612 | 97.1% | 1.00 |
| 6 | 1244 | 98.2% | 1.00 |

- 总体 Top-1：**88.6%**（5802/6552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（4549/4780）
- 错误排名中 score margin 为 0：**669/750**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**4000**
- 接受：**2852**；拒绝：**1148**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2852/2852）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 992 | 644 | 100.0% |
| 4 | 1232 | 968 | 100.0% |
| 5 | 960 | 708 | 100.0% |
| 6 | 816 | 532 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51507810044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810044) | queued | 2026-12-24T04:17:54Z |
| ECC full-window consensus independent holdout | [51507810180](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810180) | queued | 2026-12-24T04:17:54Z |
| ECC boundary discovery with spurious observations | [51507810203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810203) | success | 2026-12-24T04:20:46Z |
| ECC affine segment distortion audit | [51507810116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810116) | success | 2026-12-24T04:19:37Z |
| ECC missing boundary observations audit | [51507810127](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810127) | success | 2026-12-24T04:20:21Z |
| ECC full-window boundary consensus audit | [51507810129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810129) | success | 2026-12-24T04:20:48Z |
| ECC math validation and experiments | [51507769551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769551) | queued | 2026-12-24T04:17:37Z |
| ECC boundary discovery with spurious observations | [51507769479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769479) | success | 2026-12-24T04:20:37Z |
| ECC full-window boundary consensus audit | [51507769523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769523) | success | 2026-12-24T04:20:38Z |
| ECC affine segment distortion audit | [51507769401](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769401) | success | 2026-12-24T04:19:18Z |
| ECC missing boundary observations audit | [51507769505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769505) | success | 2026-12-24T04:19:58Z |
| ECC full-window consensus independent holdout | [51507769515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769515) | in_progress | 2026-12-24T04:20:53Z |
| ECC math validation and experiments | [51507761641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761641) | queued | 2026-12-24T04:17:34Z |
| ECC missing boundary observations audit | [51507761626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761626) | success | 2026-12-24T04:18:31Z |
| ECC full-window consensus independent holdout | [51507761687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761687) | success | 2026-12-24T04:18:58Z |
| ECC affine segment distortion audit | [51507761691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761691) | success | 2026-12-24T04:19:08Z |
| ECC boundary discovery with spurious observations | [51507761628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761628) | success | 2026-12-24T04:19:59Z |
| ECC full-window boundary consensus audit | [51507761681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761681) | success | 2026-12-24T04:20:29Z |
| ECC math validation and experiments | [51507755465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755465) | queued | 2026-12-24T04:17:31Z |
| ECC missing boundary observations audit | [51507755480](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755480) | success | 2026-12-24T04:18:05Z |
| ECC full-window boundary consensus audit | [51507755493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755493) | success | 2026-12-24T04:18:29Z |
| ECC full-window consensus independent holdout | [51507755419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755419) | success | 2026-12-24T04:18:14Z |
| ECC affine segment distortion audit | [51507755396](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755396) | success | 2026-12-24T04:18:45Z |
| ECC boundary discovery with spurious observations | [51507755363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507755363) | success | 2026-12-24T04:19:37Z |
| ECC affine segment distortion audit | [51507429720](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429720) | success | 2026-12-24T04:15:44Z |
| ECC full-window boundary consensus audit | [51507429650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429650) | success | 2026-12-24T04:15:46Z |
| ECC boundary discovery with spurious observations | [51507429575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429575) | success | 2026-12-24T04:15:54Z |
| ECC full-window consensus independent holdout | [51507429645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429645) | success | 2026-12-24T04:16:04Z |
| ECC missing boundary observations audit | [51507429625](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507429625) | success | 2026-12-24T04:15:57Z |
| ECC full-window boundary consensus audit | [51506447646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447646) | success | 2026-12-24T04:09:48Z |
| ECC boundary discovery with spurious observations | [51506447476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447476) | success | 2026-12-24T04:10:17Z |
| ECC full-window consensus independent holdout | [51506447469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447469) | success | 2026-12-24T04:10:59Z |
| ECC affine segment distortion audit | [51506447470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447470) | success | 2026-12-24T04:11:11Z |
| ECC missing boundary observations audit | [51506447483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447483) | success | 2026-12-24T04:10:51Z |
| ECC math validation and experiments | [51506447600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506447600) | in_progress | 2026-12-24T04:20:54Z |
| ECC full-window boundary consensus audit | [51506422701](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422701) | success | 2026-12-24T04:09:04Z |
| ECC boundary discovery with spurious observations | [51506422552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422552) | success | 2026-12-24T04:09:54Z |
| ECC missing boundary observations audit | [51506422579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422579) | success | 2026-12-24T04:10:28Z |
| ECC full-window consensus independent holdout | [51506422584](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422584) | success | 2026-12-24T04:10:01Z |
| ECC affine segment distortion audit | [51506422570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422570) | success | 2026-12-24T04:11:00Z |
| ECC math validation and experiments | [51506422523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506422523) | in_progress | 2026-12-24T04:19:14Z |
| ECC boundary discovery with spurious observations | [51506417288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417288) | success | 2026-12-24T04:08:53Z |
| ECC full-window boundary consensus audit | [51506417506](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417506) | success | 2026-12-24T04:08:56Z |
| ECC full-window consensus independent holdout | [51506417497](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417497) | success | 2026-12-24T04:09:15Z |
| ECC missing boundary observations audit | [51506417426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417426) | success | 2026-12-24T04:10:03Z |
| ECC affine segment distortion audit | [51506417443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417443) | success | 2026-12-24T04:10:57Z |
| ECC math validation and experiments | [51506417400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51506417400) | in_progress | 2026-12-24T04:17:15Z |
| ECC boundary discovery with spurious observations | [51505627520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627520) | success | 2026-12-24T04:07:39Z |
| ECC affine segment distortion audit | [51505627514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627514) | success | 2026-12-24T04:06:18Z |
| ECC full-window boundary consensus audit | [51505627630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627630) | success | 2026-12-24T04:07:01Z |
| ECC full-window consensus independent holdout | [51505627507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627507) | success | 2026-12-24T04:07:02Z |
| ECC missing boundary observations audit | [51505627472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627472) | success | 2026-12-24T04:06:38Z |
| ECC math validation and experiments | [51505627516](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505627516) | in_progress | 2026-12-24T04:16:26Z |
| ECC missing boundary observations audit | [51505604044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604044) | success | 2026-12-24T04:05:55Z |
| ECC full-window boundary consensus audit | [51505604034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604034) | success | 2026-12-24T04:06:16Z |
| ECC affine segment distortion audit | [51505603983](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505603983) | success | 2026-12-24T04:06:17Z |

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

- JSON parse run=51506447600 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51506447600 name=ecc-source-seven-piece-visualization-51506447600
- JSON parse run=51506422523 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51506422523 name=ecc-source-seven-piece-visualization-51506422523
- JSON parse run=51506417400 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51506417400 name=ecc-source-seven-piece-visualization-51506417400
- JSON parse run=51505627516 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51505627516 name=ecc-source-seven-piece-visualization-51505627516
