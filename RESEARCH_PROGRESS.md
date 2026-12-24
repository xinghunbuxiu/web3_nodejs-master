# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:56 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**3**
- JSON 文件：**12**
- 原始记录：**17118**
- 有效记录：**500**
- 跳过记录：**844**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 152 | 74.3% | 1.00 |
| 4 | 140 | 92.1% | 1.00 |
| 5 | 136 | 98.5% | 1.00 |
| 6 | 72 | 100.0% | 1.00 |

- 总体 Top-1：**89.6%**（448/500）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**96.3%**（335/348）
- 错误排名中 score margin 为 0：**48/52**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [51495840150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840150) | queued | 2026-12-24T02:56:07Z |
| ECC full-window boundary consensus audit | [51495840157](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840157) | queued | 2026-12-24T02:56:07Z |
| ECC affine segment distortion audit | [51495840144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840144) | queued | 2026-12-24T02:56:07Z |
| ECC math validation and experiments | [51495840134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840134) | queued | 2026-12-24T02:56:07Z |
| ECC boundary discovery with spurious observations | [51495840036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840036) | queued | 2026-12-24T02:56:07Z |
| ECC missing boundary observations audit | [51495840022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495840022) | queued | 2026-12-24T02:56:07Z |
| ECC boundary discovery with spurious observations | [51495815286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815286) | queued | 2026-12-24T02:55:56Z |
| ECC full-window boundary consensus audit | [51495815383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815383) | queued | 2026-12-24T02:55:56Z |
| ECC full-window consensus independent holdout | [51495815297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815297) | queued | 2026-12-24T02:55:56Z |
| ECC missing boundary observations audit | [51495815228](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815228) | queued | 2026-12-24T02:55:56Z |
| ECC affine segment distortion audit | [51495815354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815354) | queued | 2026-12-24T02:55:56Z |
| ECC math validation and experiments | [51495815353](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495815353) | queued | 2026-12-24T02:55:56Z |
| ECC full-window consensus independent holdout | [51495810466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810466) | queued | 2026-12-24T02:55:54Z |
| ECC boundary discovery with spurious observations | [51495810347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810347) | queued | 2026-12-24T02:55:54Z |
| ECC math validation and experiments | [51495810511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810511) | queued | 2026-12-24T02:55:54Z |
| ECC affine segment distortion audit | [51495810416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810416) | queued | 2026-12-24T02:55:54Z |
| ECC full-window boundary consensus audit | [51495810338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810338) | queued | 2026-12-24T02:55:54Z |
| ECC missing boundary observations audit | [51495810414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495810414) | queued | 2026-12-24T02:55:54Z |
| ECC missing boundary observations audit | [51495805244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805244) | queued | 2026-12-24T02:55:52Z |
| ECC affine segment distortion audit | [51495805278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805278) | queued | 2026-12-24T02:55:52Z |
| ECC math validation and experiments | [51495805229](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805229) | queued | 2026-12-24T02:55:52Z |
| ECC full-window consensus independent holdout | [51495805267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805267) | queued | 2026-12-24T02:55:52Z |
| ECC boundary discovery with spurious observations | [51495805324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805324) | queued | 2026-12-24T02:55:52Z |
| ECC full-window boundary consensus audit | [51495805206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495805206) | queued | 2026-12-24T02:55:52Z |
| ECC affine segment distortion audit | [51495799514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799514) | queued | 2026-12-24T02:55:50Z |
| ECC full-window boundary consensus audit | [51495799600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799600) | queued | 2026-12-24T02:55:50Z |
| ECC boundary discovery with spurious observations | [51495799574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799574) | queued | 2026-12-24T02:55:50Z |
| ECC full-window consensus independent holdout | [51495799533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799533) | queued | 2026-12-24T02:55:50Z |
| ECC missing boundary observations audit | [51495799565](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799565) | queued | 2026-12-24T02:55:50Z |
| ECC math validation and experiments | [51495799561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495799561) | queued | 2026-12-24T02:55:50Z |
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
| ECC affine segment distortion audit | [51495484131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484131) | queued | 2026-12-24T02:53:41Z |
| ECC boundary discovery with spurious observations | [51495484041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484041) | queued | 2026-12-24T02:53:41Z |
| ECC full-window consensus independent holdout | [51495483995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483995) | queued | 2026-12-24T02:53:41Z |
| ECC math validation and experiments | [51495483959](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483959) | queued | 2026-12-24T02:53:41Z |
| ECC missing boundary observations audit | [51495483928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495483928) | in_progress | 2026-12-24T02:56:23Z |
| ECC full-window boundary consensus audit | [51495484011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495484011) | success | 2026-12-24T02:56:25Z |
| ECC math validation and experiments | [51495454110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454110) | queued | 2026-12-24T02:53:29Z |
| ECC affine segment distortion audit | [51495454118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454118) | success | 2026-12-24T02:55:50Z |
| ECC full-window boundary consensus audit | [51495454113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51495454113) | success | 2026-12-24T02:56:09Z |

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
