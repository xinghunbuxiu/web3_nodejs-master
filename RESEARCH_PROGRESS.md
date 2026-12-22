# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 08:42 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**39**
- JSON 文件：**102**
- 原始记录：**26521**
- 有效记录：**9552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2516 | 71.3% | 1.00 |
| 4 | 2848 | 91.7% | 1.00 |
| 5 | 2332 | 97.0% | 1.00 |
| 6 | 1856 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（8484/9552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（6691/7036）
- 错误排名中 score margin 为 0：**954/1068**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**7000**
- 接受：**4991**；拒绝：**2009**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4991/4991）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1736 | 1127 | 100.0% |
| 4 | 2156 | 1694 | 100.0% |
| 5 | 1680 | 1239 | 100.0% |
| 6 | 1428 | 931 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51013172819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172819) | queued | 2026-12-22T08:40:42Z |
| ECC full-window consensus independent holdout | [51013172854](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172854) | queued | 2026-12-22T08:40:42Z |
| ECC math validation and experiments | [51013172802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172802) | queued | 2026-12-22T08:40:42Z |
| ECC missing boundary observations audit | [51013172860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172860) | queued | 2026-12-22T08:40:42Z |
| ECC affine segment distortion audit | [51013173006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013173006) | queued | 2026-12-22T08:40:42Z |
| ECC boundary discovery with spurious observations | [51013172869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013172869) | success | 2026-12-22T08:41:43Z |
| ECC missing boundary observations audit | [51013154643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154643) | queued | 2026-12-22T08:40:36Z |
| ECC math validation and experiments | [51013154527](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154527) | queued | 2026-12-22T08:40:36Z |
| ECC full-window consensus independent holdout | [51013154475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154475) | queued | 2026-12-22T08:40:36Z |
| ECC affine segment distortion audit | [51013154583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154583) | success | 2026-12-22T08:40:59Z |
| ECC full-window boundary consensus audit | [51013154739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154739) | in_progress | 2026-12-22T08:41:40Z |
| ECC boundary discovery with spurious observations | [51013154705](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013154705) | success | 2026-12-22T08:41:26Z |
| ECC math validation and experiments | [51013138890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013138890) | queued | 2026-12-22T08:40:31Z |
| ECC boundary discovery with spurious observations | [51013138946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013138946) | success | 2026-12-22T08:41:01Z |
| ECC affine segment distortion audit | [51013139018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013139018) | success | 2026-12-22T08:40:54Z |
| ECC full-window boundary consensus audit | [51013138862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013138862) | success | 2026-12-22T08:40:56Z |
| ECC missing boundary observations audit | [51013138875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013138875) | success | 2026-12-22T08:41:19Z |
| ECC full-window consensus independent holdout | [51013138925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51013138925) | success | 2026-12-22T08:41:47Z |
| ECC full-window boundary consensus audit | [51012704245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704245) | success | 2026-12-22T08:39:36Z |
| ECC full-window consensus independent holdout | [51012704297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704297) | success | 2026-12-22T08:39:38Z |
| ECC affine segment distortion audit | [51012704400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704400) | success | 2026-12-22T08:39:39Z |
| ECC boundary discovery with spurious observations | [51012704271](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704271) | success | 2026-12-22T08:39:19Z |
| ECC missing boundary observations audit | [51012704231](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704231) | success | 2026-12-22T08:39:30Z |
| ECC math validation and experiments | [51012704237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012704237) | in_progress | 2026-12-22T08:40:43Z |
| ECC missing boundary observations audit | [51012658962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658962) | success | 2026-12-22T08:38:58Z |
| ECC full-window boundary consensus audit | [51012658905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658905) | success | 2026-12-22T08:38:51Z |
| ECC math validation and experiments | [51012658917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658917) | in_progress | 2026-12-22T08:40:19Z |
| ECC affine segment distortion audit | [51012658894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658894) | success | 2026-12-22T08:39:09Z |
| ECC full-window consensus independent holdout | [51012658943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658943) | success | 2026-12-22T08:39:04Z |
| ECC boundary discovery with spurious observations | [51012658836](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012658836) | success | 2026-12-22T08:39:13Z |
| ECC full-window consensus independent holdout | [51012607560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607560) | success | 2026-12-22T08:38:40Z |
| ECC full-window boundary consensus audit | [51012607589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607589) | success | 2026-12-22T08:38:38Z |
| ECC boundary discovery with spurious observations | [51012607600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607600) | success | 2026-12-22T08:38:28Z |
| ECC missing boundary observations audit | [51012607519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607519) | success | 2026-12-22T08:38:26Z |
| ECC affine segment distortion audit | [51012607530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607530) | success | 2026-12-22T08:39:11Z |
| ECC math validation and experiments | [51012607543](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012607543) | in_progress | 2026-12-22T08:39:53Z |
| ECC missing boundary observations audit | [51012576042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012576042) | success | 2026-12-22T08:38:04Z |
| ECC boundary discovery with spurious observations | [51012576150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012576150) | success | 2026-12-22T08:38:04Z |
| ECC full-window boundary consensus audit | [51012576035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012576035) | success | 2026-12-22T08:38:09Z |
| ECC full-window consensus independent holdout | [51012575984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012575984) | success | 2026-12-22T08:38:15Z |
| ECC affine segment distortion audit | [51012576019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012576019) | success | 2026-12-22T08:38:47Z |
| ECC math validation and experiments | [51012576173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012576173) | in_progress | 2026-12-22T08:39:51Z |
| ECC boundary discovery with spurious observations | [51012555481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555481) | success | 2026-12-22T08:37:41Z |
| ECC full-window consensus independent holdout | [51012555576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555576) | success | 2026-12-22T08:37:55Z |
| ECC affine segment distortion audit | [51012555089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555089) | success | 2026-12-22T08:37:46Z |
| ECC full-window boundary consensus audit | [51012555449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555449) | success | 2026-12-22T08:37:48Z |
| ECC missing boundary observations audit | [51012555289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555289) | success | 2026-12-22T08:37:48Z |
| ECC math validation and experiments | [51012555621](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51012555621) | in_progress | 2026-12-22T08:39:21Z |
| ECC boundary discovery with spurious observations | [51011845498](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845498) | success | 2026-12-22T08:34:44Z |
| ECC missing boundary observations audit | [51011845626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845626) | success | 2026-12-22T08:35:00Z |
| ECC affine segment distortion audit | [51011845596](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845596) | success | 2026-12-22T08:35:01Z |
| ECC math validation and experiments | [51011845537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845537) | in_progress | 2026-12-22T08:35:10Z |
| ECC full-window consensus independent holdout | [51011845529](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845529) | success | 2026-12-22T08:35:04Z |
| ECC full-window boundary consensus audit | [51011845481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011845481) | success | 2026-12-22T08:34:26Z |
| ECC math validation and experiments | [51011826575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011826575) | in_progress | 2026-12-22T08:34:27Z |
| ECC full-window boundary consensus audit | [51011826434](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51011826434) | success | 2026-12-22T08:33:52Z |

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

- JSON parse run=51012704237 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51012704237 name=ecc-source-seven-piece-visualization-51012704237
- JSON parse run=51012658917 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51012658917 name=ecc-source-seven-piece-visualization-51012658917
- JSON parse run=51012607543 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51012607543 name=ecc-source-seven-piece-visualization-51012607543
- JSON parse run=51012576173 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51012576173 name=ecc-source-seven-piece-visualization-51012576173
- JSON parse run=51012555621 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51012555621 name=ecc-source-seven-piece-visualization-51012555621
- JSON parse run=51011845537 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51011845537 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51011845537 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51011845537 name=ecc-trajectory-scale-audit-51011845537
- JSON parse run=51011845537 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51011845537 name=ecc-source-seven-piece-visualization-51011845537
- JSON parse run=51011826575 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51011826575 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51011826575 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51011826575 name=ecc-trajectory-scale-audit-51011826575
- JSON parse run=51011826575 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51011826575 name=ecc-source-seven-piece-visualization-51011826575
