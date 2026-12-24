# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:56 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**59**
- 成功运行：**24**
- JSON 文件：**60**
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
| ECC boundary discovery with spurious observations | [51495760252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760252) | queued | 2026-12-24T02:55:33Z |
| ECC affine segment distortion audit | [51495760249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760249) | queued | 2026-12-24T02:55:33Z |
| ECC missing boundary observations audit | [51495760296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760296) | queued | 2026-12-24T02:55:33Z |
| ECC math validation and experiments | [51495760264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760264) | queued | 2026-12-24T02:55:33Z |
| ECC full-window boundary consensus audit | [51495760256](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760256) | queued | 2026-12-24T02:55:33Z |
| ECC full-window consensus independent holdout | [51495760268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495760268) | queued | 2026-12-24T02:55:33Z |
| ECC missing boundary observations audit | [51495754875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754875) | queued | 2026-12-24T02:55:31Z |
| ECC full-window boundary consensus audit | [51495754873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754873) | queued | 2026-12-24T02:55:31Z |
| ECC math validation and experiments | [51495754850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754850) | queued | 2026-12-24T02:55:31Z |
| ECC affine segment distortion audit | [51495754860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754860) | queued | 2026-12-24T02:55:31Z |
| ECC full-window consensus independent holdout | [51495754852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754852) | queued | 2026-12-24T02:55:31Z |
| ECC boundary discovery with spurious observations | [51495754820](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495754820) | queued | 2026-12-24T02:55:31Z |
| ECC affine segment distortion audit | [51495529936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495529936) | queued | 2026-12-24T02:54:00Z |
| ECC boundary discovery with spurious observations | [51495530162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530162) | queued | 2026-12-24T02:54:00Z |
| ECC full-window boundary consensus audit | [51495530057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530057) | queued | 2026-12-24T02:54:00Z |
| ECC full-window consensus independent holdout | [51495530077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530077) | queued | 2026-12-24T02:54:00Z |
| ECC math validation and experiments | [51495529979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495529979) | queued | 2026-12-24T02:54:00Z |
| ECC missing boundary observations audit | [51495530023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495530023) | queued | 2026-12-24T02:54:00Z |
| ECC missing boundary observations audit | [51495483928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483928) | queued | 2026-12-24T02:53:41Z |
| ECC full-window boundary consensus audit | [51495484011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484011) | queued | 2026-12-24T02:53:41Z |
| ECC affine segment distortion audit | [51495484131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484131) | queued | 2026-12-24T02:53:41Z |
| ECC boundary discovery with spurious observations | [51495484041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484041) | queued | 2026-12-24T02:53:41Z |
| ECC full-window consensus independent holdout | [51495483995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483995) | queued | 2026-12-24T02:53:41Z |
| ECC math validation and experiments | [51495483959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483959) | queued | 2026-12-24T02:53:41Z |
| ECC boundary discovery with spurious observations | [51495454135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454135) | in_progress | 2026-12-24T02:55:50Z |
| ECC missing boundary observations audit | [51495454085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454085) | queued | 2026-12-24T02:53:29Z |
| ECC math validation and experiments | [51495454110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454110) | queued | 2026-12-24T02:53:29Z |
| ECC full-window boundary consensus audit | [51495454113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454113) | queued | 2026-12-24T02:53:29Z |
| ECC full-window consensus independent holdout | [51495454040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454040) | queued | 2026-12-24T02:53:29Z |
| ECC affine segment distortion audit | [51495454118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454118) | success | 2026-12-24T02:55:50Z |
| ECC boundary discovery with spurious observations | [51495449104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495449104) | success | 2026-12-24T02:55:34Z |
| ECC full-window consensus independent holdout | [51495448722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495448722) | in_progress | 2026-12-24T02:55:36Z |
| ECC math validation and experiments | [51495448708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495448708) | queued | 2026-12-24T02:53:26Z |
| ECC affine segment distortion audit | [51495448676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495448676) | success | 2026-12-24T02:55:16Z |
| ECC missing boundary observations audit | [51495449074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495449074) | success | 2026-12-24T02:55:37Z |
| ECC full-window boundary consensus audit | [51495449085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495449085) | success | 2026-12-24T02:55:38Z |
| ECC full-window consensus independent holdout | [51495441610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441610) | success | 2026-12-24T02:55:50Z |
| ECC math validation and experiments | [51495441650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441650) | queued | 2026-12-24T02:53:23Z |
| ECC affine segment distortion audit | [51495441616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441616) | success | 2026-12-24T02:54:40Z |
| ECC boundary discovery with spurious observations | [51495441716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441716) | success | 2026-12-24T02:55:03Z |
| ECC full-window boundary consensus audit | [51495441662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441662) | success | 2026-12-24T02:54:55Z |
| ECC missing boundary observations audit | [51495441685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495441685) | success | 2026-12-24T02:54:46Z |
| ECC boundary discovery with spurious observations | [51495436729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436729) | success | 2026-12-24T02:54:23Z |
| ECC full-window consensus independent holdout | [51495436792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436792) | success | 2026-12-24T02:55:29Z |
| ECC math validation and experiments | [51495436787](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436787) | queued | 2026-12-24T02:53:21Z |
| ECC missing boundary observations audit | [51495436747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436747) | success | 2026-12-24T02:54:40Z |
| ECC affine segment distortion audit | [51495436802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436802) | success | 2026-12-24T02:54:33Z |
| ECC full-window boundary consensus audit | [51495436724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495436724) | success | 2026-12-24T02:54:50Z |
| ECC math validation and experiments | [51495431475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431475) | queued | 2026-12-24T02:53:19Z |
| ECC full-window boundary consensus audit | [51495431342](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431342) | success | 2026-12-24T02:53:59Z |
| ECC boundary discovery with spurious observations | [51495431463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431463) | success | 2026-12-24T02:54:20Z |
| ECC affine segment distortion audit | [51495431333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431333) | success | 2026-12-24T02:54:18Z |
| ECC missing boundary observations audit | [51495431413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431413) | success | 2026-12-24T02:54:23Z |
| ECC full-window consensus independent holdout | [51495431451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495431451) | success | 2026-12-24T02:55:16Z |
| ECC math validation and experiments | [51495425407](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495425407) | queued | 2026-12-24T02:53:17Z |
| ECC full-window boundary consensus audit | [51495425419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495425419) | success | 2026-12-24T02:53:45Z |
| ECC affine segment distortion audit | [51495425409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495425409) | success | 2026-12-24T02:54:03Z |
| ECC boundary discovery with spurious observations | [51495425484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495425484) | success | 2026-12-24T02:54:25Z |
| ECC missing boundary observations audit | [51495425336](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495425336) | success | 2026-12-24T02:54:27Z |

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
