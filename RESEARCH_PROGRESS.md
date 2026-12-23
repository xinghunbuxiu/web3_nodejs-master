# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 10:47 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**27**
- JSON 文件：**69**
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
| ECC full-window boundary consensus audit | [51312044643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044643) | queued | 2026-12-23T10:41:25Z |
| ECC boundary discovery with spurious observations | [51312044477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044477) | queued | 2026-12-23T10:41:25Z |
| ECC full-window consensus independent holdout | [51312044593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044593) | queued | 2026-12-23T10:41:25Z |
| ECC missing boundary observations audit | [51312044468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044468) | queued | 2026-12-23T10:41:25Z |
| ECC math validation and experiments | [51312044725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044725) | queued | 2026-12-23T10:41:25Z |
| ECC affine segment distortion audit | [51312044620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044620) | queued | 2026-12-23T10:41:25Z |
| ECC affine segment distortion audit | [51310983453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983453) | queued | 2026-12-23T10:35:46Z |
| ECC boundary discovery with spurious observations | [51310983684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983684) | queued | 2026-12-23T10:35:46Z |
| ECC missing boundary observations audit | [51310983397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983397) | queued | 2026-12-23T10:35:46Z |
| ECC full-window boundary consensus audit | [51310983672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983672) | queued | 2026-12-23T10:35:46Z |
| ECC full-window consensus independent holdout | [51310983593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983593) | queued | 2026-12-23T10:35:46Z |
| ECC math validation and experiments | [51310983753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983753) | queued | 2026-12-23T10:35:46Z |
| ECC missing boundary observations audit | [51310971582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971582) | queued | 2026-12-23T10:35:42Z |
| ECC math validation and experiments | [51310971663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971663) | queued | 2026-12-23T10:35:42Z |
| ECC full-window boundary consensus audit | [51310971574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971574) | queued | 2026-12-23T10:35:42Z |
| ECC boundary discovery with spurious observations | [51310971527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971527) | queued | 2026-12-23T10:35:42Z |
| ECC affine segment distortion audit | [51310971532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971532) | queued | 2026-12-23T10:35:42Z |
| ECC full-window consensus independent holdout | [51310971524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971524) | queued | 2026-12-23T10:35:42Z |
| ECC math validation and experiments | [51310916725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916725) | queued | 2026-12-23T10:35:25Z |
| ECC boundary discovery with spurious observations | [51310916860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916860) | queued | 2026-12-23T10:35:25Z |
| ECC full-window boundary consensus audit | [51310917076](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310917076) | queued | 2026-12-23T10:35:25Z |
| ECC missing boundary observations audit | [51310917116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310917116) | queued | 2026-12-23T10:35:25Z |
| ECC affine segment distortion audit | [51310916856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916856) | in_progress | 2026-12-23T10:47:02Z |
| ECC full-window consensus independent holdout | [51310916906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916906) | in_progress | 2026-12-23T10:47:04Z |
| ECC math validation and experiments | [51309889141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889141) | queued | 2026-12-23T10:30:13Z |
| ECC affine segment distortion audit | [51309889218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889218) | success | 2026-12-23T10:45:32Z |
| ECC missing boundary observations audit | [51309889091](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889091) | success | 2026-12-23T10:45:56Z |
| ECC full-window consensus independent holdout | [51309889114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889114) | success | 2026-12-23T10:45:39Z |
| ECC boundary discovery with spurious observations | [51309889211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889211) | success | 2026-12-23T10:46:14Z |
| ECC full-window boundary consensus audit | [51309889099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889099) | success | 2026-12-23T10:46:34Z |
| ECC math validation and experiments | [51309828348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828348) | queued | 2026-12-23T10:29:55Z |
| ECC missing boundary observations audit | [51309828265](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828265) | success | 2026-12-23T10:45:07Z |
| ECC boundary discovery with spurious observations | [51309828169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828169) | success | 2026-12-23T10:45:11Z |
| ECC full-window boundary consensus audit | [51309828122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828122) | success | 2026-12-23T10:44:59Z |
| ECC full-window consensus independent holdout | [51309828064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828064) | success | 2026-12-23T10:45:00Z |
| ECC affine segment distortion audit | [51309828113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828113) | success | 2026-12-23T10:45:19Z |
| ECC math validation and experiments | [51309774886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774886) | queued | 2026-12-23T10:29:37Z |
| ECC missing boundary observations audit | [51309774839](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774839) | success | 2026-12-23T10:43:55Z |
| ECC full-window consensus independent holdout | [51309774843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774843) | success | 2026-12-23T10:43:52Z |
| ECC affine segment distortion audit | [51309774871](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774871) | success | 2026-12-23T10:44:08Z |
| ECC boundary discovery with spurious observations | [51309774973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774973) | success | 2026-12-23T10:44:06Z |
| ECC full-window boundary consensus audit | [51309775043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309775043) | success | 2026-12-23T10:44:29Z |
| ECC math validation and experiments | [51309748022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748022) | queued | 2026-12-23T10:29:28Z |
| ECC missing boundary observations audit | [51309748178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748178) | success | 2026-12-23T10:43:37Z |
| ECC full-window boundary consensus audit | [51309748134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748134) | success | 2026-12-23T10:43:14Z |
| ECC affine segment distortion audit | [51309748048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748048) | success | 2026-12-23T10:43:10Z |
| ECC full-window consensus independent holdout | [51309748044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748044) | success | 2026-12-23T10:43:26Z |
| ECC boundary discovery with spurious observations | [51309748241](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748241) | success | 2026-12-23T10:43:30Z |
| ECC math validation and experiments | [51309740138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740138) | queued | 2026-12-23T10:29:26Z |
| ECC boundary discovery with spurious observations | [51309740175](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740175) | success | 2026-12-23T10:42:32Z |
| ECC affine segment distortion audit | [51309740109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740109) | success | 2026-12-23T10:42:09Z |
| ECC full-window boundary consensus audit | [51309740084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740084) | success | 2026-12-23T10:42:03Z |
| ECC missing boundary observations audit | [51309740144](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740144) | success | 2026-12-23T10:42:25Z |
| ECC full-window consensus independent holdout | [51309740270](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309740270) | success | 2026-12-23T10:42:52Z |
| ECC math validation and experiments | [51309695569](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309695569) | queued | 2026-12-23T10:29:11Z |
| ECC affine segment distortion audit | [51309695596](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309695596) | success | 2026-12-23T10:41:36Z |
| ECC full-window consensus independent holdout | [51309695586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309695586) | success | 2026-12-23T10:41:36Z |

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
