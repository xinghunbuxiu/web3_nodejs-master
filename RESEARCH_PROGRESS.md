# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:33 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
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
| ECC math validation and experiments | [51509915235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915235) | queued | 2026-12-24T04:32:29Z |
| ECC full-window boundary consensus audit | [51509915111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915111) | queued | 2026-12-24T04:32:29Z |
| ECC boundary discovery with spurious observations | [51509915129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915129) | queued | 2026-12-24T04:32:29Z |
| ECC full-window consensus independent holdout | [51509915173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915173) | queued | 2026-12-24T04:32:29Z |
| ECC affine segment distortion audit | [51509915150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915150) | queued | 2026-12-24T04:32:29Z |
| ECC missing boundary observations audit | [51509915206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915206) | queued | 2026-12-24T04:32:29Z |
| ECC missing boundary observations audit | [51509892118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892118) | queued | 2026-12-24T04:32:20Z |
| ECC full-window consensus independent holdout | [51509892038](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892038) | queued | 2026-12-24T04:32:20Z |
| ECC affine segment distortion audit | [51509891966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891966) | queued | 2026-12-24T04:32:20Z |
| ECC boundary discovery with spurious observations | [51509891967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891967) | queued | 2026-12-24T04:32:20Z |
| ECC math validation and experiments | [51509891985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891985) | queued | 2026-12-24T04:32:20Z |
| ECC full-window boundary consensus audit | [51509891974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891974) | queued | 2026-12-24T04:32:20Z |
| ECC full-window consensus independent holdout | [51509887334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887334) | queued | 2026-12-24T04:32:18Z |
| ECC math validation and experiments | [51509887313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887313) | queued | 2026-12-24T04:32:18Z |
| ECC boundary discovery with spurious observations | [51509887346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887346) | queued | 2026-12-24T04:32:18Z |
| ECC missing boundary observations audit | [51509887388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887388) | queued | 2026-12-24T04:32:18Z |
| ECC full-window boundary consensus audit | [51509887308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887308) | success | 2026-12-24T04:33:06Z |
| ECC affine segment distortion audit | [51509887264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887264) | in_progress | 2026-12-24T04:33:03Z |
| ECC math validation and experiments | [51509734816](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734816) | queued | 2026-12-24T04:31:15Z |
| ECC boundary discovery with spurious observations | [51509734759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734759) | success | 2026-12-24T04:32:06Z |
| ECC full-window boundary consensus audit | [51509734806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734806) | success | 2026-12-24T04:32:01Z |
| ECC affine segment distortion audit | [51509734719](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734719) | success | 2026-12-24T04:32:06Z |
| ECC missing boundary observations audit | [51509734801](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734801) | success | 2026-12-24T04:32:17Z |
| ECC full-window consensus independent holdout | [51509734802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734802) | success | 2026-12-24T04:32:25Z |
| ECC boundary discovery with spurious observations | [51509675237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675237) | success | 2026-12-24T04:31:29Z |
| ECC math validation and experiments | [51509675109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675109) | queued | 2026-12-24T04:30:52Z |
| ECC missing boundary observations audit | [51509675324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675324) | success | 2026-12-24T04:31:53Z |
| ECC full-window boundary consensus audit | [51509675098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675098) | success | 2026-12-24T04:31:33Z |
| ECC affine segment distortion audit | [51509675219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675219) | success | 2026-12-24T04:32:03Z |
| ECC full-window consensus independent holdout | [51509675313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675313) | success | 2026-12-24T04:32:08Z |
| ECC full-window boundary consensus audit | [51509451418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451418) | success | 2026-12-24T04:30:20Z |
| ECC affine segment distortion audit | [51509451378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451378) | success | 2026-12-24T04:30:21Z |
| ECC full-window consensus independent holdout | [51509451399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451399) | success | 2026-12-24T04:30:10Z |
| ECC boundary discovery with spurious observations | [51509451351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451351) | success | 2026-12-24T04:29:49Z |
| ECC math validation and experiments | [51509451357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451357) | queued | 2026-12-24T04:29:22Z |
| ECC missing boundary observations audit | [51509451386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451386) | success | 2026-12-24T04:30:46Z |
| ECC missing boundary observations audit | [51509401325](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401325) | success | 2026-12-24T04:30:42Z |
| ECC math validation and experiments | [51509401319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401319) | queued | 2026-12-24T04:29:01Z |
| ECC full-window boundary consensus audit | [51509401300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401300) | success | 2026-12-24T04:30:12Z |
| ECC boundary discovery with spurious observations | [51509401289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401289) | success | 2026-12-24T04:29:31Z |
| ECC full-window consensus independent holdout | [51509401282](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401282) | success | 2026-12-24T04:29:51Z |
| ECC affine segment distortion audit | [51509401371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509401371) | success | 2026-12-24T04:30:01Z |
| ECC math validation and experiments | [51509190978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190978) | queued | 2026-12-24T04:27:31Z |
| ECC missing boundary observations audit | [51509191004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191004) | success | 2026-12-24T04:28:52Z |
| ECC full-window consensus independent holdout | [51509190968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190968) | success | 2026-12-24T04:28:44Z |
| ECC affine segment distortion audit | [51509191012](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191012) | success | 2026-12-24T04:28:38Z |
| ECC boundary discovery with spurious observations | [51509190916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190916) | success | 2026-12-24T04:28:24Z |
| ECC full-window boundary consensus audit | [51509190931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190931) | success | 2026-12-24T04:29:01Z |
| ECC math validation and experiments | [51509136885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136885) | queued | 2026-12-24T04:27:07Z |
| ECC missing boundary observations audit | [51509136845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136845) | success | 2026-12-24T04:27:29Z |
| ECC affine segment distortion audit | [51509136904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136904) | success | 2026-12-24T04:28:04Z |
| ECC boundary discovery with spurious observations | [51509136933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136933) | success | 2026-12-24T04:28:06Z |
| ECC full-window consensus independent holdout | [51509136829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136829) | success | 2026-12-24T04:28:45Z |
| ECC full-window boundary consensus audit | [51509136873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136873) | success | 2026-12-24T04:28:45Z |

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
