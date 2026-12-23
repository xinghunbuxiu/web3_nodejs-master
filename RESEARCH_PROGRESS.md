# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 11:58 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**5**
- JSON 文件：**18**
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
| ECC math validation and experiments | [51325506010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506010) | queued | 2026-12-23T11:52:41Z |
| ECC full-window boundary consensus audit | [51325505974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505974) | queued | 2026-12-23T11:52:41Z |
| ECC boundary discovery with spurious observations | [51325505978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505978) | queued | 2026-12-23T11:52:41Z |
| ECC affine segment distortion audit | [51325505838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325505838) | queued | 2026-12-23T11:52:41Z |
| ECC missing boundary observations audit | [51325506068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506068) | queued | 2026-12-23T11:52:41Z |
| ECC full-window consensus independent holdout | [51325506063](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325506063) | queued | 2026-12-23T11:52:41Z |
| ECC affine segment distortion audit | [51325374223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374223) | queued | 2026-12-23T11:51:58Z |
| ECC math validation and experiments | [51325374124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374124) | queued | 2026-12-23T11:51:58Z |
| ECC full-window consensus independent holdout | [51325374108](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374108) | queued | 2026-12-23T11:51:58Z |
| ECC full-window boundary consensus audit | [51325374169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374169) | queued | 2026-12-23T11:51:58Z |
| ECC missing boundary observations audit | [51325374240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374240) | queued | 2026-12-23T11:51:58Z |
| ECC boundary discovery with spurious observations | [51325374237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325374237) | queued | 2026-12-23T11:51:58Z |
| ECC boundary discovery with spurious observations | [51325365759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365759) | queued | 2026-12-23T11:51:55Z |
| ECC full-window consensus independent holdout | [51325365660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365660) | queued | 2026-12-23T11:51:55Z |
| ECC affine segment distortion audit | [51325365946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365946) | queued | 2026-12-23T11:51:55Z |
| ECC full-window boundary consensus audit | [51325365708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365708) | queued | 2026-12-23T11:51:55Z |
| ECC math validation and experiments | [51325365754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365754) | queued | 2026-12-23T11:51:55Z |
| ECC missing boundary observations audit | [51325365810](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325365810) | queued | 2026-12-23T11:51:55Z |
| ECC full-window consensus independent holdout | [51325359012](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325359012) | queued | 2026-12-23T11:51:53Z |
| ECC full-window boundary consensus audit | [51325359080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325359080) | queued | 2026-12-23T11:51:53Z |
| ECC math validation and experiments | [51325358946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358946) | queued | 2026-12-23T11:51:53Z |
| ECC affine segment distortion audit | [51325358935](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358935) | queued | 2026-12-23T11:51:53Z |
| ECC missing boundary observations audit | [51325358979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358979) | queued | 2026-12-23T11:51:53Z |
| ECC boundary discovery with spurious observations | [51325358990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325358990) | queued | 2026-12-23T11:51:53Z |
| ECC math validation and experiments | [51325352957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352957) | queued | 2026-12-23T11:51:51Z |
| ECC affine segment distortion audit | [51325352907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352907) | queued | 2026-12-23T11:51:51Z |
| ECC boundary discovery with spurious observations | [51325352975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352975) | queued | 2026-12-23T11:51:51Z |
| ECC full-window boundary consensus audit | [51325352875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352875) | queued | 2026-12-23T11:51:51Z |
| ECC full-window consensus independent holdout | [51325352849](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352849) | queued | 2026-12-23T11:51:51Z |
| ECC missing boundary observations audit | [51325352874](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325352874) | queued | 2026-12-23T11:51:51Z |
| ECC math validation and experiments | [51325235895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325235895) | queued | 2026-12-23T11:51:13Z |
| ECC boundary discovery with spurious observations | [51325235892](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325235892) | queued | 2026-12-23T11:51:13Z |
| ECC affine segment distortion audit | [51325236099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325236099) | queued | 2026-12-23T11:51:13Z |
| ECC full-window boundary consensus audit | [51325235945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325235945) | queued | 2026-12-23T11:51:13Z |
| ECC full-window consensus independent holdout | [51325235993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325235993) | queued | 2026-12-23T11:51:13Z |
| ECC missing boundary observations audit | [51325235789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325235789) | queued | 2026-12-23T11:51:12Z |
| ECC missing boundary observations audit | [51325202334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202334) | queued | 2026-12-23T11:51:02Z |
| ECC affine segment distortion audit | [51325202462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202462) | queued | 2026-12-23T11:51:02Z |
| ECC math validation and experiments | [51325202194](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202194) | queued | 2026-12-23T11:51:02Z |
| ECC full-window boundary consensus audit | [51325202223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202223) | queued | 2026-12-23T11:51:02Z |
| ECC boundary discovery with spurious observations | [51325202143](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202143) | queued | 2026-12-23T11:51:02Z |
| ECC full-window consensus independent holdout | [51325202259](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325202259) | queued | 2026-12-23T11:51:02Z |
| ECC boundary discovery with spurious observations | [51325183641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183641) | queued | 2026-12-23T11:50:56Z |
| ECC full-window boundary consensus audit | [51325183630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183630) | queued | 2026-12-23T11:50:56Z |
| ECC full-window consensus independent holdout | [51325183590](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183590) | queued | 2026-12-23T11:50:56Z |
| ECC math validation and experiments | [51325183753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183753) | queued | 2026-12-23T11:50:56Z |
| ECC affine segment distortion audit | [51325183675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183675) | queued | 2026-12-23T11:50:56Z |
| ECC missing boundary observations audit | [51325183692](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325183692) | queued | 2026-12-23T11:50:56Z |
| ECC math validation and experiments | [51325081919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325081919) | queued | 2026-12-23T11:50:23Z |
| ECC affine segment distortion audit | [51325081873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325081873) | success | 2026-12-23T11:57:34Z |
| ECC boundary discovery with spurious observations | [51325081918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325081918) | in_progress | 2026-12-23T11:57:40Z |
| ECC missing boundary observations audit | [51325081929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325081929) | success | 2026-12-23T11:57:40Z |
| ECC full-window boundary consensus audit | [51325081859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325081859) | in_progress | 2026-12-23T11:57:40Z |
| ECC full-window consensus independent holdout | [51325082010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325082010) | success | 2026-12-23T11:57:40Z |
| ECC math validation and experiments | [51325037555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325037555) | queued | 2026-12-23T11:50:10Z |
| ECC missing boundary observations audit | [51325037572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325037572) | success | 2026-12-23T11:56:53Z |
| ECC full-window boundary consensus audit | [51325037621](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51325037621) | success | 2026-12-23T11:57:01Z |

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
