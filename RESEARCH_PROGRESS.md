# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 11:04 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**47**
- JSON 文件：**28**
- 原始记录：**20521**
- 有效记录：**3552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1028 | 69.4% | 1.00 |
| 4 | 1000 | 91.3% | 1.00 |
| 5 | 892 | 97.5% | 1.00 |
| 6 | 632 | 98.7% | 1.00 |

- 总体 Top-1：**87.8%**（3120/3552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.4%**（2407/2524）
- 错误排名中 score margin 为 0：**384/432**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**1000**
- 接受：**713**；拒绝：**287**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（713/713）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 248 | 161 | 100.0% |
| 4 | 308 | 242 | 100.0% |
| 5 | 240 | 177 | 100.0% |
| 6 | 204 | 133 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51313280607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280607) | success | 2026-12-23T10:54:14Z |
| ECC affine segment distortion audit | [51313280567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280567) | success | 2026-12-23T10:54:29Z |
| ECC boundary discovery with spurious observations | [51313280573](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280573) | success | 2026-12-23T10:54:34Z |
| ECC missing boundary observations audit | [51313280664](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280664) | success | 2026-12-23T10:54:42Z |
| ECC full-window consensus independent holdout | [51313280582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280582) | success | 2026-12-23T10:55:06Z |
| ECC math validation and experiments | [51313280581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313280581) | in_progress | 2026-12-23T11:04:09Z |
| ECC boundary discovery with spurious observations | [51313264708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264708) | success | 2026-12-23T10:53:48Z |
| ECC full-window consensus independent holdout | [51313264730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264730) | success | 2026-12-23T10:53:37Z |
| ECC full-window boundary consensus audit | [51313264755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264755) | success | 2026-12-23T10:54:00Z |
| ECC affine segment distortion audit | [51313264724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264724) | success | 2026-12-23T10:53:29Z |
| ECC missing boundary observations audit | [51313264727](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264727) | success | 2026-12-23T10:53:25Z |
| ECC math validation and experiments | [51313264873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51313264873) | in_progress | 2026-12-23T11:03:27Z |
| ECC full-window consensus independent holdout | [51312044593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044593) | success | 2026-12-23T10:52:13Z |
| ECC boundary discovery with spurious observations | [51312044477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044477) | success | 2026-12-23T10:52:32Z |
| ECC full-window boundary consensus audit | [51312044643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044643) | success | 2026-12-23T10:52:22Z |
| ECC missing boundary observations audit | [51312044468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044468) | success | 2026-12-23T10:52:37Z |
| ECC affine segment distortion audit | [51312044620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044620) | success | 2026-12-23T10:52:19Z |
| ECC math validation and experiments | [51312044725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51312044725) | in_progress | 2026-12-23T11:02:36Z |
| ECC full-window consensus independent holdout | [51310983593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983593) | success | 2026-12-23T10:49:27Z |
| ECC boundary discovery with spurious observations | [51310983684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983684) | success | 2026-12-23T10:49:41Z |
| ECC affine segment distortion audit | [51310983453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983453) | success | 2026-12-23T10:49:24Z |
| ECC missing boundary observations audit | [51310983397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983397) | success | 2026-12-23T10:49:57Z |
| ECC full-window boundary consensus audit | [51310983672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983672) | success | 2026-12-23T10:50:25Z |
| ECC math validation and experiments | [51310983753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310983753) | in_progress | 2026-12-23T11:01:19Z |
| ECC affine segment distortion audit | [51310971532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971532) | success | 2026-12-23T10:48:09Z |
| ECC boundary discovery with spurious observations | [51310971527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971527) | success | 2026-12-23T10:48:44Z |
| ECC missing boundary observations audit | [51310971582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971582) | success | 2026-12-23T10:49:04Z |
| ECC full-window boundary consensus audit | [51310971574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971574) | success | 2026-12-23T10:48:48Z |
| ECC full-window consensus independent holdout | [51310971524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971524) | success | 2026-12-23T10:49:36Z |
| ECC math validation and experiments | [51310971663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310971663) | in_progress | 2026-12-23T11:00:49Z |
| ECC full-window boundary consensus audit | [51310917076](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310917076) | success | 2026-12-23T10:47:53Z |
| ECC missing boundary observations audit | [51310917116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310917116) | success | 2026-12-23T10:48:09Z |
| ECC affine segment distortion audit | [51310916856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916856) | success | 2026-12-23T10:47:16Z |
| ECC full-window consensus independent holdout | [51310916906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916906) | success | 2026-12-23T10:47:27Z |
| ECC boundary discovery with spurious observations | [51310916860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916860) | success | 2026-12-23T10:47:33Z |
| ECC math validation and experiments | [51310916725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51310916725) | in_progress | 2026-12-23T11:00:41Z |
| ECC affine segment distortion audit | [51309889218](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889218) | success | 2026-12-23T10:45:32Z |
| ECC missing boundary observations audit | [51309889091](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889091) | success | 2026-12-23T10:45:56Z |
| ECC full-window boundary consensus audit | [51309889099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889099) | success | 2026-12-23T10:46:34Z |
| ECC full-window consensus independent holdout | [51309889114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889114) | success | 2026-12-23T10:45:39Z |
| ECC boundary discovery with spurious observations | [51309889211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889211) | success | 2026-12-23T10:46:14Z |
| ECC math validation and experiments | [51309889141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309889141) | in_progress | 2026-12-23T10:58:37Z |
| ECC missing boundary observations audit | [51309828265](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828265) | success | 2026-12-23T10:45:07Z |
| ECC boundary discovery with spurious observations | [51309828169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828169) | success | 2026-12-23T10:45:11Z |
| ECC full-window boundary consensus audit | [51309828122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828122) | success | 2026-12-23T10:44:59Z |
| ECC full-window consensus independent holdout | [51309828064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828064) | success | 2026-12-23T10:45:00Z |
| ECC affine segment distortion audit | [51309828113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828113) | success | 2026-12-23T10:45:19Z |
| ECC math validation and experiments | [51309828348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309828348) | in_progress | 2026-12-23T10:58:11Z |
| ECC missing boundary observations audit | [51309774839](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774839) | success | 2026-12-23T10:43:55Z |
| ECC full-window consensus independent holdout | [51309774843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774843) | success | 2026-12-23T10:43:52Z |
| ECC affine segment distortion audit | [51309774871](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774871) | success | 2026-12-23T10:44:08Z |
| ECC boundary discovery with spurious observations | [51309774973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774973) | success | 2026-12-23T10:44:06Z |
| ECC full-window boundary consensus audit | [51309775043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309775043) | success | 2026-12-23T10:44:29Z |
| ECC math validation and experiments | [51309774886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309774886) | in_progress | 2026-12-23T10:57:37Z |
| ECC missing boundary observations audit | [51309748178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748178) | success | 2026-12-23T10:43:37Z |
| ECC full-window boundary consensus audit | [51309748134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51309748134) | success | 2026-12-23T10:43:14Z |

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

- JSON parse run=51313280581 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51313280581 name=ecc-source-seven-piece-visualization-51313280581
- JSON parse run=51313264873 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51313264873 name=ecc-source-seven-piece-visualization-51313264873
- List artifacts run=51312044643: HTTP Error 403: Forbidden
- List artifacts run=51312044468: HTTP Error 403: Forbidden
- List artifacts run=51312044620: HTTP Error 403: Forbidden
- List artifacts run=51312044725: HTTP Error 403: Forbidden
- List artifacts run=51310983593: HTTP Error 403: Forbidden
- List artifacts run=51310983684: HTTP Error 403: Forbidden
- List artifacts run=51310983453: HTTP Error 403: Forbidden
- List artifacts run=51310983397: HTTP Error 403: Forbidden
- List artifacts run=51310983672: HTTP Error 403: Forbidden
- List artifacts run=51310983753: HTTP Error 403: Forbidden
- List artifacts run=51310971532: HTTP Error 403: Forbidden
- List artifacts run=51310971527: HTTP Error 403: Forbidden
- List artifacts run=51310971582: HTTP Error 403: Forbidden
- List artifacts run=51310971574: HTTP Error 403: Forbidden
- List artifacts run=51310971524: HTTP Error 403: Forbidden
- List artifacts run=51310971663: HTTP Error 403: Forbidden
- List artifacts run=51310917076: HTTP Error 403: Forbidden
- List artifacts run=51310917116: HTTP Error 403: Forbidden
- List artifacts run=51310916856: HTTP Error 403: Forbidden
- List artifacts run=51310916906: HTTP Error 403: Forbidden
- List artifacts run=51310916860: HTTP Error 403: Forbidden
- List artifacts run=51310916725: HTTP Error 403: Forbidden
- List artifacts run=51309889218: HTTP Error 403: Forbidden
- List artifacts run=51309889091: HTTP Error 403: Forbidden
- List artifacts run=51309889099: HTTP Error 403: Forbidden
- List artifacts run=51309889114: HTTP Error 403: Forbidden
