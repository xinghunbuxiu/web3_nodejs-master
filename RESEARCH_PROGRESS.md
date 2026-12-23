# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 03:29 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**45**
- JSON 文件：**68**
- 原始记录：**24521**
- 有效记录：**7552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2020 | 70.9% | 1.00 |
| 4 | 2232 | 91.6% | 1.00 |
| 5 | 1852 | 97.1% | 1.00 |
| 6 | 1448 | 98.1% | 1.00 |

- 总体 Top-1：**88.7%**（6696/7552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（5263/5532）
- 错误排名中 score margin 为 0：**764/856**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**5000**
- 接受：**3565**；拒绝：**1435**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（3565/3565）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1240 | 805 | 100.0% |
| 4 | 1540 | 1210 | 100.0% |
| 5 | 1200 | 885 | 100.0% |
| 6 | 1020 | 665 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51237941032](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237941032) | queued | 2026-12-23T03:28:37Z |
| ECC full-window consensus independent holdout | [51237940986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237940986) | queued | 2026-12-23T03:28:37Z |
| ECC boundary discovery with spurious observations | [51237940988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237940988) | queued | 2026-12-23T03:28:37Z |
| ECC affine segment distortion audit | [51237941025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237941025) | queued | 2026-12-23T03:28:37Z |
| ECC math validation and experiments | [51237941014](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237941014) | queued | 2026-12-23T03:28:37Z |
| ECC missing boundary observations audit | [51237941037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237941037) | queued | 2026-12-23T03:28:37Z |
| ECC math validation and experiments | [51237721541](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721541) | queued | 2026-12-23T03:27:10Z |
| ECC missing boundary observations audit | [51237721512](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721512) | success | 2026-12-23T03:28:09Z |
| ECC boundary discovery with spurious observations | [51237721483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721483) | success | 2026-12-23T03:28:12Z |
| ECC full-window consensus independent holdout | [51237721500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721500) | success | 2026-12-23T03:28:27Z |
| ECC affine segment distortion audit | [51237721477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721477) | success | 2026-12-23T03:28:27Z |
| ECC full-window boundary consensus audit | [51237721449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237721449) | success | 2026-12-23T03:28:33Z |
| ECC missing boundary observations audit | [51237706513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706513) | success | 2026-12-23T03:27:44Z |
| ECC full-window consensus independent holdout | [51237706438](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706438) | success | 2026-12-23T03:27:57Z |
| ECC boundary discovery with spurious observations | [51237706394](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706394) | success | 2026-12-23T03:28:01Z |
| ECC affine segment distortion audit | [51237706446](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706446) | success | 2026-12-23T03:28:11Z |
| ECC full-window boundary consensus audit | [51237706530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706530) | success | 2026-12-23T03:28:13Z |
| ECC math validation and experiments | [51237706514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237706514) | in_progress | 2026-12-23T03:28:32Z |
| ECC boundary discovery with spurious observations | [51237670658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670658) | success | 2026-12-23T03:27:22Z |
| ECC full-window boundary consensus audit | [51237670679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670679) | success | 2026-12-23T03:27:50Z |
| ECC missing boundary observations audit | [51237670778](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670778) | success | 2026-12-23T03:27:50Z |
| ECC full-window consensus independent holdout | [51237670742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670742) | success | 2026-12-23T03:27:28Z |
| ECC affine segment distortion audit | [51237670761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670761) | success | 2026-12-23T03:27:59Z |
| ECC math validation and experiments | [51237670621](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237670621) | in_progress | 2026-12-23T03:28:19Z |
| ECC full-window boundary consensus audit | [51237610105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610105) | success | 2026-12-23T03:26:47Z |
| ECC boundary discovery with spurious observations | [51237610104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610104) | success | 2026-12-23T03:27:08Z |
| ECC full-window consensus independent holdout | [51237610311](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610311) | success | 2026-12-23T03:27:17Z |
| ECC affine segment distortion audit | [51237610123](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610123) | success | 2026-12-23T03:26:51Z |
| ECC missing boundary observations audit | [51237610211](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610211) | success | 2026-12-23T03:26:51Z |
| ECC math validation and experiments | [51237610131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237610131) | in_progress | 2026-12-23T03:27:27Z |
| ECC full-window boundary consensus audit | [51237575703](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575703) | success | 2026-12-23T03:26:35Z |
| ECC affine segment distortion audit | [51237575684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575684) | success | 2026-12-23T03:26:39Z |
| ECC math validation and experiments | [51237575697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575697) | in_progress | 2026-12-23T03:27:09Z |
| ECC missing boundary observations audit | [51237575651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575651) | success | 2026-12-23T03:26:48Z |
| ECC boundary discovery with spurious observations | [51237575583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575583) | success | 2026-12-23T03:26:50Z |
| ECC full-window consensus independent holdout | [51237575714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237575714) | success | 2026-12-23T03:27:00Z |
| ECC full-window boundary consensus audit | [51237522570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522570) | success | 2026-12-23T03:26:15Z |
| ECC math validation and experiments | [51237522588](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522588) | in_progress | 2026-12-23T03:26:16Z |
| ECC boundary discovery with spurious observations | [51237522604](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522604) | success | 2026-12-23T03:26:17Z |
| ECC missing boundary observations audit | [51237522581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522581) | success | 2026-12-23T03:26:17Z |
| ECC full-window consensus independent holdout | [51237522486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522486) | success | 2026-12-23T03:26:36Z |
| ECC affine segment distortion audit | [51237522491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51237522491) | success | 2026-12-23T03:26:16Z |
| ECC boundary discovery with spurious observations | [51235937090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937090) | success | 2026-12-23T03:16:45Z |
| ECC full-window boundary consensus audit | [51235937130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937130) | success | 2026-12-23T03:17:05Z |
| ECC affine segment distortion audit | [51235937107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937107) | success | 2026-12-23T03:17:02Z |
| ECC missing boundary observations audit | [51235937122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937122) | success | 2026-12-23T03:17:04Z |
| ECC full-window consensus independent holdout | [51235937151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937151) | success | 2026-12-23T03:16:55Z |
| ECC math validation and experiments | [51235937129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235937129) | queued | 2026-12-23T03:28:13Z |
| ECC affine segment distortion audit | [51235927890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927890) | success | 2026-12-23T03:16:27Z |
| ECC full-window boundary consensus audit | [51235927891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927891) | success | 2026-12-23T03:16:45Z |
| ECC missing boundary observations audit | [51235927951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927951) | success | 2026-12-23T03:16:51Z |
| ECC boundary discovery with spurious observations | [51235927993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927993) | success | 2026-12-23T03:16:51Z |
| ECC full-window consensus independent holdout | [51235927922](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235927922) | success | 2026-12-23T03:16:42Z |
| ECC math validation and experiments | [51235928035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235928035) | queued | 2026-12-23T03:28:25Z |
| ECC boundary discovery with spurious observations | [51235918492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918492) | success | 2026-12-23T03:16:21Z |
| ECC affine segment distortion audit | [51235918503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918503) | success | 2026-12-23T03:16:17Z |
| ECC full-window boundary consensus audit | [51235918412](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918412) | success | 2026-12-23T03:16:35Z |
| ECC full-window consensus independent holdout | [51235918532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918532) | success | 2026-12-23T03:16:34Z |
| ECC missing boundary observations audit | [51235918388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918388) | success | 2026-12-23T03:16:40Z |
| ECC math validation and experiments | [51235918450](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51235918450) | in_progress | 2026-12-23T03:17:23Z |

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

- JSON parse run=51237706514 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51237706514 name=ecc-source-seven-piece-visualization-51237706514
- JSON parse run=51237670621 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51237670621 name=ecc-source-seven-piece-visualization-51237670621
- JSON parse run=51237610131 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51237610131 name=ecc-source-seven-piece-visualization-51237610131
- JSON parse run=51237575697 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51237575697 name=ecc-source-seven-piece-visualization-51237575697
- JSON parse run=51237522588 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51237522588 name=ecc-source-seven-piece-visualization-51237522588
- List artifacts run=51237522604: HTTP Error 403: Forbidden
- List artifacts run=51237522581: HTTP Error 403: Forbidden
- List artifacts run=51237522486: HTTP Error 403: Forbidden
- List artifacts run=51237522491: HTTP Error 403: Forbidden
- List artifacts run=51235937090: HTTP Error 403: Forbidden
- List artifacts run=51235937130: HTTP Error 403: Forbidden
- List artifacts run=51235937107: HTTP Error 403: Forbidden
- List artifacts run=51235937122: HTTP Error 403: Forbidden
- List artifacts run=51235937151: HTTP Error 403: Forbidden
- List artifacts run=51235937129: HTTP Error 403: Forbidden
- List artifacts run=51235927890: HTTP Error 403: Forbidden
- List artifacts run=51235927891: HTTP Error 403: Forbidden
- List artifacts run=51235927951: HTTP Error 403: Forbidden
- List artifacts run=51235927993: HTTP Error 403: Forbidden
- List artifacts run=51235927922: HTTP Error 403: Forbidden
- List artifacts run=51235928035: HTTP Error 403: Forbidden
- List artifacts run=51235918492: HTTP Error 403: Forbidden
- List artifacts run=51235918503: HTTP Error 403: Forbidden
- List artifacts run=51235918412: HTTP Error 403: Forbidden
- List artifacts run=51235918532: HTTP Error 403: Forbidden
