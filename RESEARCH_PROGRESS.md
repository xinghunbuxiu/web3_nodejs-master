# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:44 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**101**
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
| ECC math validation and experiments | [51510915151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915151) | queued | 2026-12-24T04:39:31Z |
| ECC boundary discovery with spurious observations | [51510915149](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915149) | success | 2026-12-24T04:41:02Z |
| ECC missing boundary observations audit | [51510915089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915089) | success | 2026-12-24T04:41:48Z |
| ECC affine segment distortion audit | [51510915074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915074) | success | 2026-12-24T04:42:24Z |
| ECC full-window consensus independent holdout | [51510915174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915174) | success | 2026-12-24T04:42:35Z |
| ECC full-window boundary consensus audit | [51510915131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510915131) | success | 2026-12-24T04:40:51Z |
| ECC math validation and experiments | [51510792124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792124) | queued | 2026-12-24T04:38:36Z |
| ECC boundary discovery with spurious observations | [51510792172](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792172) | success | 2026-12-24T04:39:52Z |
| ECC full-window boundary consensus audit | [51510792156](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792156) | success | 2026-12-24T04:40:51Z |
| ECC affine segment distortion audit | [51510792150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792150) | success | 2026-12-24T04:40:55Z |
| ECC missing boundary observations audit | [51510792118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792118) | success | 2026-12-24T04:41:05Z |
| ECC full-window consensus independent holdout | [51510792132](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510792132) | success | 2026-12-24T04:41:36Z |
| ECC math validation and experiments | [51510786544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786544) | queued | 2026-12-24T04:38:34Z |
| ECC boundary discovery with spurious observations | [51510786430](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786430) | success | 2026-12-24T04:39:29Z |
| ECC full-window boundary consensus audit | [51510786431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786431) | success | 2026-12-24T04:39:46Z |
| ECC affine segment distortion audit | [51510786472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786472) | success | 2026-12-24T04:40:13Z |
| ECC full-window consensus independent holdout | [51510786463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786463) | success | 2026-12-24T04:41:02Z |
| ECC missing boundary observations audit | [51510786414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51510786414) | success | 2026-12-24T04:40:29Z |
| ECC missing boundary observations audit | [51509915206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915206) | success | 2026-12-24T04:35:19Z |
| ECC boundary discovery with spurious observations | [51509915129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915129) | success | 2026-12-24T04:34:49Z |
| ECC full-window consensus independent holdout | [51509915173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915173) | success | 2026-12-24T04:34:38Z |
| ECC full-window boundary consensus audit | [51509915111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915111) | success | 2026-12-24T04:34:55Z |
| ECC affine segment distortion audit | [51509915150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915150) | success | 2026-12-24T04:34:25Z |
| ECC math validation and experiments | [51509915235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509915235) | in_progress | 2026-12-24T04:43:38Z |
| ECC boundary discovery with spurious observations | [51509891967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891967) | success | 2026-12-24T04:33:55Z |
| ECC full-window consensus independent holdout | [51509892038](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892038) | success | 2026-12-24T04:34:06Z |
| ECC full-window boundary consensus audit | [51509891974](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891974) | success | 2026-12-24T04:34:04Z |
| ECC affine segment distortion audit | [51509891966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891966) | success | 2026-12-24T04:34:02Z |
| ECC missing boundary observations audit | [51509892118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509892118) | success | 2026-12-24T04:34:57Z |
| ECC math validation and experiments | [51509891985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509891985) | in_progress | 2026-12-24T04:42:58Z |
| ECC full-window boundary consensus audit | [51509887308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887308) | success | 2026-12-24T04:33:06Z |
| ECC boundary discovery with spurious observations | [51509887346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887346) | success | 2026-12-24T04:33:53Z |
| ECC full-window consensus independent holdout | [51509887334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887334) | success | 2026-12-24T04:33:39Z |
| ECC missing boundary observations audit | [51509887388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887388) | success | 2026-12-24T04:33:37Z |
| ECC affine segment distortion audit | [51509887264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887264) | success | 2026-12-24T04:33:14Z |
| ECC math validation and experiments | [51509887313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509887313) | in_progress | 2026-12-24T04:42:06Z |
| ECC boundary discovery with spurious observations | [51509734759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734759) | success | 2026-12-24T04:32:06Z |
| ECC full-window boundary consensus audit | [51509734806](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734806) | success | 2026-12-24T04:32:01Z |
| ECC affine segment distortion audit | [51509734719](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734719) | success | 2026-12-24T04:32:06Z |
| ECC missing boundary observations audit | [51509734801](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734801) | success | 2026-12-24T04:32:17Z |
| ECC full-window consensus independent holdout | [51509734802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734802) | success | 2026-12-24T04:32:25Z |
| ECC math validation and experiments | [51509734816](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509734816) | in_progress | 2026-12-24T04:38:08Z |
| ECC missing boundary observations audit | [51509675324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675324) | success | 2026-12-24T04:31:53Z |
| ECC full-window boundary consensus audit | [51509675098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675098) | success | 2026-12-24T04:31:33Z |
| ECC affine segment distortion audit | [51509675219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675219) | success | 2026-12-24T04:32:03Z |
| ECC full-window consensus independent holdout | [51509675313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675313) | success | 2026-12-24T04:32:08Z |
| ECC boundary discovery with spurious observations | [51509675237](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675237) | success | 2026-12-24T04:31:29Z |
| ECC math validation and experiments | [51509675109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675109) | in_progress | 2026-12-24T04:37:47Z |
| ECC full-window consensus independent holdout | [51509451399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451399) | success | 2026-12-24T04:30:10Z |
| ECC boundary discovery with spurious observations | [51509451351](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451351) | success | 2026-12-24T04:29:49Z |
| ECC missing boundary observations audit | [51509451386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451386) | success | 2026-12-24T04:30:46Z |
| ECC full-window boundary consensus audit | [51509451418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451418) | success | 2026-12-24T04:30:20Z |
| ECC affine segment distortion audit | [51509451378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451378) | success | 2026-12-24T04:30:21Z |
| ECC math validation and experiments | [51509451357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509451357) | in_progress | 2026-12-24T04:37:28Z |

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

- JSON parse run=51509915235 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509915235 name=ecc-source-seven-piece-visualization-51509915235
- JSON parse run=51509891985 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509891985 name=ecc-source-seven-piece-visualization-51509891985
- JSON parse run=51509887313 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509887313 name=ecc-source-seven-piece-visualization-51509887313
- JSON parse run=51509734816 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509734816 name=ecc-source-seven-piece-visualization-51509734816
- JSON parse run=51509675109 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51509675109 name=ecc-source-seven-piece-visualization-51509675109
- Download artifact run=51509675109 ecc-trajectory-scale-audit-51509675109: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 2058:A1A2F:49FE7EC:D557E54:6B2CA320 and timestamp 2026-12-24 04:44:16 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51509675109/artifacts?per_page=100)
- List artifacts run=51509451399: HTTP Error 403: Forbidden
- List artifacts run=51509451351: HTTP Error 403: Forbidden
- List artifacts run=51509451386: HTTP Error 403: Forbidden
- List artifacts run=51509451418: HTTP Error 403: Forbidden
- List artifacts run=51509451378: HTTP Error 403: Forbidden
- List artifacts run=51509451357: HTTP Error 403: Forbidden
