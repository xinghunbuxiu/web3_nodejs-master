# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:12 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**47**
- JSON 文件：**114**
- 原始记录：**19521**
- 有效记录：**2552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 780 | 68.3% | 1.00 |
| 4 | 692 | 91.0% | 1.00 |
| 5 | 652 | 97.9% | 1.00 |
| 6 | 428 | 99.3% | 1.00 |

- 总体 Top-1：**87.2%**（2226/2552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.5%**（1693/1772）
- 错误排名中 score margin 为 0：**289/326**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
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
| ECC math validation and experiments | [51505604162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505604162) | queued | 2026-12-24T04:02:50Z |
| ECC missing boundary observations audit | [51505597889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597889) | success | 2026-12-24T04:05:18Z |
| ECC full-window consensus independent holdout | [51505597906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597906) | success | 2026-12-24T04:05:26Z |
| ECC full-window boundary consensus audit | [51505597967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597967) | success | 2026-12-24T04:05:35Z |
| ECC boundary discovery with spurious observations | [51505597856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597856) | success | 2026-12-24T04:05:37Z |
| ECC affine segment distortion audit | [51505597890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505597890) | success | 2026-12-24T04:05:59Z |
| ECC math validation and experiments | [51505598277](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505598277) | queued | 2026-12-24T04:02:47Z |
| ECC math validation and experiments | [51505590985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505590985) | queued | 2026-12-24T04:02:44Z |
| ECC boundary discovery with spurious observations | [51505590905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505590905) | success | 2026-12-24T04:05:01Z |
| ECC full-window boundary consensus audit | [51505591013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591013) | success | 2026-12-24T04:04:53Z |
| ECC full-window consensus independent holdout | [51505591030](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591030) | success | 2026-12-24T04:05:12Z |
| ECC affine segment distortion audit | [51505591020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591020) | success | 2026-12-24T04:05:31Z |
| ECC missing boundary observations audit | [51505591053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505591053) | success | 2026-12-24T04:05:09Z |
| ECC math validation and experiments | [51505584937](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584937) | queued | 2026-12-24T04:02:42Z |
| ECC full-window consensus independent holdout | [51505584988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584988) | success | 2026-12-24T04:04:33Z |
| ECC boundary discovery with spurious observations | [51505584982](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584982) | success | 2026-12-24T04:04:41Z |
| ECC missing boundary observations audit | [51505585015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505585015) | success | 2026-12-24T04:04:54Z |
| ECC affine segment distortion audit | [51505584946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505584946) | success | 2026-12-24T04:05:25Z |
| ECC full-window boundary consensus audit | [51505585024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505585024) | success | 2026-12-24T04:04:21Z |
| ECC math validation and experiments | [51505564681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564681) | queued | 2026-12-24T04:02:33Z |
| ECC full-window consensus independent holdout | [51505564579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564579) | success | 2026-12-24T04:03:39Z |
| ECC missing boundary observations audit | [51505564642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564642) | success | 2026-12-24T04:04:34Z |
| ECC affine segment distortion audit | [51505564659](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564659) | success | 2026-12-24T04:05:24Z |
| ECC full-window boundary consensus audit | [51505564663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564663) | success | 2026-12-24T04:03:17Z |
| ECC boundary discovery with spurious observations | [51505564596](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505564596) | success | 2026-12-24T04:04:21Z |
| ECC math validation and experiments | [51505549558](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505549558) | queued | 2026-12-24T04:02:27Z |
| ECC full-window consensus independent holdout | [51505549525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505549525) | success | 2026-12-24T04:03:48Z |
| ECC missing boundary observations audit | [51505549548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51505549548) | success | 2026-12-24T04:03:39Z |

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
