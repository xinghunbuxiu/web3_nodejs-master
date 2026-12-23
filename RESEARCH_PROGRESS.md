# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 10:07 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**31**
- JSON 文件：**78**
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
| ECC full-window consensus independent holdout | [51304859077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859077) | queued | 2026-12-23T10:04:14Z |
| ECC boundary discovery with spurious observations | [51304859165](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859165) | queued | 2026-12-23T10:04:14Z |
| ECC full-window boundary consensus audit | [51304859128](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859128) | queued | 2026-12-23T10:04:14Z |
| ECC missing boundary observations audit | [51304859052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859052) | queued | 2026-12-23T10:04:14Z |
| ECC math validation and experiments | [51304859105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859105) | queued | 2026-12-23T10:04:14Z |
| ECC affine segment distortion audit | [51304859257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304859257) | queued | 2026-12-23T10:04:14Z |
| ECC affine segment distortion audit | [51304734182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734182) | queued | 2026-12-23T10:03:35Z |
| ECC boundary discovery with spurious observations | [51304734214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734214) | queued | 2026-12-23T10:03:35Z |
| ECC full-window consensus independent holdout | [51304734240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734240) | queued | 2026-12-23T10:03:35Z |
| ECC full-window boundary consensus audit | [51304734103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734103) | queued | 2026-12-23T10:03:35Z |
| ECC missing boundary observations audit | [51304734102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734102) | queued | 2026-12-23T10:03:35Z |
| ECC math validation and experiments | [51304734166](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304734166) | queued | 2026-12-23T10:03:35Z |
| ECC full-window boundary consensus audit | [51304715581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715581) | queued | 2026-12-23T10:03:29Z |
| ECC math validation and experiments | [51304715690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715690) | queued | 2026-12-23T10:03:29Z |
| ECC boundary discovery with spurious observations | [51304715687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715687) | queued | 2026-12-23T10:03:29Z |
| ECC missing boundary observations audit | [51304715706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715706) | queued | 2026-12-23T10:03:29Z |
| ECC full-window consensus independent holdout | [51304715726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715726) | queued | 2026-12-23T10:03:29Z |
| ECC affine segment distortion audit | [51304715663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304715663) | queued | 2026-12-23T10:03:29Z |
| ECC math validation and experiments | [51304685679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685679) | queued | 2026-12-23T10:03:20Z |
| ECC affine segment distortion audit | [51304685583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685583) | success | 2026-12-23T10:07:19Z |
| ECC full-window boundary consensus audit | [51304685450](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685450) | success | 2026-12-23T10:07:19Z |
| ECC full-window consensus independent holdout | [51304685462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685462) | in_progress | 2026-12-23T10:06:59Z |
| ECC missing boundary observations audit | [51304685295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685295) | success | 2026-12-23T10:07:11Z |
| ECC boundary discovery with spurious observations | [51304685491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304685491) | success | 2026-12-23T10:07:14Z |
| ECC missing boundary observations audit | [51304622690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622690) | success | 2026-12-23T10:06:38Z |
| ECC full-window boundary consensus audit | [51304622646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622646) | success | 2026-12-23T10:07:00Z |
| ECC full-window consensus independent holdout | [51304622599](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622599) | success | 2026-12-23T10:06:57Z |
| ECC boundary discovery with spurious observations | [51304622620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622620) | success | 2026-12-23T10:07:03Z |
| ECC affine segment distortion audit | [51304622743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622743) | success | 2026-12-23T10:07:01Z |
| ECC math validation and experiments | [51304622564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304622564) | queued | 2026-12-23T10:03:00Z |
| ECC math validation and experiments | [51304577707](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304577707) | queued | 2026-12-23T10:02:47Z |
| ECC full-window boundary consensus audit | [51304578154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304578154) | success | 2026-12-23T10:06:40Z |
| ECC boundary discovery with spurious observations | [51304578110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304578110) | success | 2026-12-23T10:06:21Z |
| ECC affine segment distortion audit | [51304577365](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304577365) | success | 2026-12-23T10:05:58Z |
| ECC full-window consensus independent holdout | [51304577587](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304577587) | success | 2026-12-23T10:06:21Z |
| ECC missing boundary observations audit | [51304577541](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304577541) | success | 2026-12-23T10:06:21Z |
| ECC math validation and experiments | [51304565872](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304565872) | queued | 2026-12-23T10:02:43Z |
| ECC boundary discovery with spurious observations | [51304566040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304566040) | success | 2026-12-23T10:05:48Z |
| ECC missing boundary observations audit | [51304566063](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304566063) | success | 2026-12-23T10:05:50Z |
| ECC affine segment distortion audit | [51304567013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304567013) | success | 2026-12-23T10:05:54Z |
| ECC full-window consensus independent holdout | [51304565831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304565831) | success | 2026-12-23T10:06:04Z |
| ECC full-window boundary consensus audit | [51304565996](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304565996) | success | 2026-12-23T10:06:52Z |
| ECC full-window consensus independent holdout | [51304503592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304503592) | success | 2026-12-23T10:06:01Z |
| ECC math validation and experiments | [51304500988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304500988) | queued | 2026-12-23T10:02:22Z |
| ECC boundary discovery with spurious observations | [51304500919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304500919) | success | 2026-12-23T10:05:40Z |
| ECC missing boundary observations audit | [51304501013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304501013) | success | 2026-12-23T10:05:32Z |
| ECC affine segment distortion audit | [51304500952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304500952) | success | 2026-12-23T10:05:39Z |
| ECC full-window boundary consensus audit | [51304500916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304500916) | success | 2026-12-23T10:06:40Z |
| ECC math validation and experiments | [51304490714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490714) | queued | 2026-12-23T10:02:19Z |
| ECC missing boundary observations audit | [51304490736](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490736) | success | 2026-12-23T10:04:43Z |
| ECC full-window consensus independent holdout | [51304490876](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490876) | success | 2026-12-23T10:05:13Z |
| ECC full-window boundary consensus audit | [51304490753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490753) | success | 2026-12-23T10:06:37Z |
| ECC affine segment distortion audit | [51304490739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490739) | success | 2026-12-23T10:04:57Z |
| ECC boundary discovery with spurious observations | [51304490756](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304490756) | success | 2026-12-23T10:05:31Z |
| ECC math validation and experiments | [51304374205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304374205) | queued | 2026-12-23T10:01:43Z |
| ECC missing boundary observations audit | [51304374085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304374085) | success | 2026-12-23T10:04:15Z |
| ECC full-window consensus independent holdout | [51304374156](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51304374156) | success | 2026-12-23T10:04:36Z |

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
