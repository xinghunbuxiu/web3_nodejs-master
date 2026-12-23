# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 13:19 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**8**
- JSON 文件：**21**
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
| ECC full-window consensus independent holdout | [51338336580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336580) | queued | 2026-12-23T13:00:14Z |
| ECC affine segment distortion audit | [51338336557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336557) | queued | 2026-12-23T13:00:14Z |
| ECC math validation and experiments | [51338336656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336656) | queued | 2026-12-23T13:00:14Z |
| ECC missing boundary observations audit | [51338336867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336867) | queued | 2026-12-23T13:00:14Z |
| ECC full-window boundary consensus audit | [51338336551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336551) | queued | 2026-12-23T13:00:14Z |
| ECC boundary discovery with spurious observations | [51338336545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338336545) | queued | 2026-12-23T13:00:14Z |
| ECC affine segment distortion audit | [51338315460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315460) | queued | 2026-12-23T13:00:09Z |
| ECC boundary discovery with spurious observations | [51338315179](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315179) | queued | 2026-12-23T13:00:08Z |
| ECC full-window consensus independent holdout | [51338315192](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315192) | queued | 2026-12-23T13:00:08Z |
| ECC missing boundary observations audit | [51338315209](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315209) | queued | 2026-12-23T13:00:08Z |
| ECC math validation and experiments | [51338315257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315257) | queued | 2026-12-23T13:00:08Z |
| ECC full-window boundary consensus audit | [51338315201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338315201) | queued | 2026-12-23T13:00:08Z |
| ECC affine segment distortion audit | [51338304070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304070) | queued | 2026-12-23T13:00:05Z |
| ECC boundary discovery with spurious observations | [51338304139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304139) | queued | 2026-12-23T13:00:05Z |
| ECC math validation and experiments | [51338304243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304243) | queued | 2026-12-23T13:00:05Z |
| ECC missing boundary observations audit | [51338304046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304046) | queued | 2026-12-23T13:00:05Z |
| ECC full-window boundary consensus audit | [51338304072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304072) | queued | 2026-12-23T13:00:05Z |
| ECC full-window consensus independent holdout | [51338304064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338304064) | queued | 2026-12-23T13:00:05Z |
| ECC math validation and experiments | [51338276297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276297) | queued | 2026-12-23T12:59:58Z |
| ECC full-window consensus independent holdout | [51338276387](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276387) | queued | 2026-12-23T12:59:58Z |
| ECC boundary discovery with spurious observations | [51338276261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276261) | queued | 2026-12-23T12:59:58Z |
| ECC affine segment distortion audit | [51338276271](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276271) | queued | 2026-12-23T12:59:58Z |
| ECC full-window boundary consensus audit | [51338276251](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276251) | queued | 2026-12-23T12:59:58Z |
| ECC missing boundary observations audit | [51338276230](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51338276230) | queued | 2026-12-23T12:59:58Z |
| ECC missing boundary observations audit | [51337480343](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480343) | queued | 2026-12-23T12:55:40Z |
| ECC affine segment distortion audit | [51337480278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480278) | queued | 2026-12-23T12:55:40Z |
| ECC boundary discovery with spurious observations | [51337480597](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480597) | queued | 2026-12-23T12:55:40Z |
| ECC full-window consensus independent holdout | [51337480267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480267) | queued | 2026-12-23T12:55:40Z |
| ECC math validation and experiments | [51337480294](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480294) | queued | 2026-12-23T12:55:40Z |
| ECC full-window boundary consensus audit | [51337480301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337480301) | queued | 2026-12-23T12:55:40Z |
| ECC boundary discovery with spurious observations | [51337439479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439479) | queued | 2026-12-23T12:55:28Z |
| ECC math validation and experiments | [51337439452](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439452) | queued | 2026-12-23T12:55:28Z |
| ECC affine segment distortion audit | [51337439467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439467) | queued | 2026-12-23T12:55:28Z |
| ECC missing boundary observations audit | [51337439444](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439444) | queued | 2026-12-23T12:55:28Z |
| ECC full-window boundary consensus audit | [51337439449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439449) | queued | 2026-12-23T12:55:28Z |
| ECC full-window consensus independent holdout | [51337439323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337439323) | queued | 2026-12-23T12:55:27Z |
| ECC full-window boundary consensus audit | [51337433319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433319) | queued | 2026-12-23T12:55:25Z |
| ECC boundary discovery with spurious observations | [51337433287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433287) | queued | 2026-12-23T12:55:25Z |
| ECC math validation and experiments | [51337433333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433333) | queued | 2026-12-23T12:55:25Z |
| ECC missing boundary observations audit | [51337433330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433330) | queued | 2026-12-23T12:55:25Z |
| ECC affine segment distortion audit | [51337433377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433377) | queued | 2026-12-23T12:55:25Z |
| ECC full-window consensus independent holdout | [51337433269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337433269) | queued | 2026-12-23T12:55:25Z |
| ECC affine segment distortion audit | [51337426086](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337426086) | queued | 2026-12-23T12:55:23Z |
| ECC full-window boundary consensus audit | [51337425916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337425916) | queued | 2026-12-23T12:55:23Z |
| ECC missing boundary observations audit | [51337425902](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337425902) | queued | 2026-12-23T12:55:23Z |
| ECC math validation and experiments | [51337425935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337425935) | queued | 2026-12-23T12:55:23Z |
| ECC full-window consensus independent holdout | [51337426025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337426025) | queued | 2026-12-23T12:55:23Z |
| ECC boundary discovery with spurious observations | [51337425861](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337425861) | in_progress | 2026-12-23T13:18:46Z |
| ECC math validation and experiments | [51337416667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416667) | queued | 2026-12-23T12:55:21Z |
| ECC full-window consensus independent holdout | [51337416758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416758) | success | 2026-12-23T13:18:16Z |
| ECC full-window boundary consensus audit | [51337416651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416651) | success | 2026-12-23T13:18:34Z |
| ECC missing boundary observations audit | [51337416698](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416698) | success | 2026-12-23T13:18:35Z |
| ECC boundary discovery with spurious observations | [51337416863](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416863) | success | 2026-12-23T13:18:58Z |
| ECC affine segment distortion audit | [51337416695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51337416695) | success | 2026-12-23T13:18:54Z |
| ECC math validation and experiments | [51336783337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51336783337) | queued | 2026-12-23T12:52:01Z |
| ECC boundary discovery with spurious observations | [51336783312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51336783312) | success | 2026-12-23T13:17:07Z |
| ECC affine segment distortion audit | [51336783210](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51336783210) | success | 2026-12-23T13:17:15Z |
| ECC full-window boundary consensus audit | [51336783177](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51336783177) | success | 2026-12-23T13:17:05Z |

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
