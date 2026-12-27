# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 15:28 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**48**
- 成功运行：**40**
- JSON 文件：**51**
- 原始记录：**22521**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [52129393027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393027) | in_progress | 2026-12-27T15:28:01Z |
| ECC boundary discovery with spurious observations | [52129393059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393059) | success | 2026-12-27T15:23:31Z |
| ECC affine segment distortion audit | [52129393087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393087) | success | 2026-12-27T15:23:29Z |
| ECC full-window consensus independent holdout | [52129393060](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393060) | success | 2026-12-27T15:23:54Z |
| ECC missing boundary observations audit | [52129393090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393090) | success | 2026-12-27T15:23:50Z |
| ECC full-window boundary consensus audit | [52129393190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129393190) | success | 2026-12-27T15:24:26Z |
| ECC missing boundary observations audit | [52129383792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383792) | success | 2026-12-27T15:23:06Z |
| ECC affine segment distortion audit | [52129383824](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383824) | success | 2026-12-27T15:23:24Z |
| ECC full-window boundary consensus audit | [52129383749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383749) | success | 2026-12-27T15:23:46Z |
| ECC boundary discovery with spurious observations | [52129383763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383763) | success | 2026-12-27T15:23:45Z |
| ECC full-window consensus independent holdout | [52129383826](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383826) | success | 2026-12-27T15:23:42Z |
| ECC math validation and experiments | [52129383783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129383783) | in_progress | 2026-12-27T15:27:00Z |
| ECC affine segment distortion audit | [52129374071](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374071) | success | 2026-12-27T15:23:05Z |
| ECC missing boundary observations audit | [52129374081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374081) | success | 2026-12-27T15:23:08Z |
| ECC full-window boundary consensus audit | [52129374100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374100) | success | 2026-12-27T15:23:36Z |
| ECC boundary discovery with spurious observations | [52129374118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374118) | success | 2026-12-27T15:23:04Z |
| ECC full-window consensus independent holdout | [52129374163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374163) | success | 2026-12-27T15:23:33Z |
| ECC math validation and experiments | [52129374089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129374089) | in_progress | 2026-12-27T15:25:52Z |
| ECC missing boundary observations audit | [52129368913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368913) | success | 2026-12-27T15:22:43Z |
| ECC boundary discovery with spurious observations | [52129368897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368897) | success | 2026-12-27T15:22:50Z |
| ECC affine segment distortion audit | [52129368895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368895) | success | 2026-12-27T15:22:50Z |
| ECC full-window boundary consensus audit | [52129368949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368949) | success | 2026-12-27T15:23:19Z |
| ECC full-window consensus independent holdout | [52129368958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129368958) | success | 2026-12-27T15:23:33Z |
| ECC math validation and experiments | [52129369042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129369042) | in_progress | 2026-12-27T15:25:10Z |
| ECC affine segment distortion audit | [52129363519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363519) | success | 2026-12-27T15:22:00Z |
| ECC missing boundary observations audit | [52129363486](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363486) | success | 2026-12-27T15:22:40Z |
| ECC full-window boundary consensus audit | [52129363555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363555) | success | 2026-12-27T15:22:31Z |
| ECC full-window consensus independent holdout | [52129363601](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363601) | success | 2026-12-27T15:22:38Z |
| ECC boundary discovery with spurious observations | [52129363574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363574) | success | 2026-12-27T15:22:20Z |
| ECC math validation and experiments | [52129363421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52129363421) | in_progress | 2026-12-27T15:24:04Z |
| ECC boundary discovery with spurious observations | [52128467988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467988) | success | 2026-12-27T15:16:40Z |
| ECC affine segment distortion audit | [52128467990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467990) | success | 2026-12-27T15:16:41Z |
| ECC full-window boundary consensus audit | [52128467991](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467991) | success | 2026-12-27T15:16:59Z |
| ECC full-window consensus independent holdout | [52128467984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128467984) | success | 2026-12-27T15:16:56Z |
| ECC missing boundary observations audit | [52128468019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468019) | success | 2026-12-27T15:16:51Z |
| ECC math validation and experiments | [52128468015](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128468015) | in_progress | 2026-12-27T15:20:59Z |
| ECC full-window boundary consensus audit | [52128462809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462809) | success | 2026-12-27T15:15:18Z |
| ECC affine segment distortion audit | [52128462768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462768) | success | 2026-12-27T15:15:53Z |
| ECC boundary discovery with spurious observations | [52128462718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462718) | success | 2026-12-27T15:15:29Z |
| ECC missing boundary observations audit | [52128462725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462725) | success | 2026-12-27T15:15:29Z |
| ECC full-window consensus independent holdout | [52128462740](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462740) | success | 2026-12-27T15:16:22Z |
| ECC math validation and experiments | [52128462654](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128462654) | in_progress | 2026-12-27T15:20:13Z |
| ECC missing boundary observations audit | [52128435151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435151) | success | 2026-12-27T15:14:25Z |
| ECC affine segment distortion audit | [52128435133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435133) | success | 2026-12-27T15:14:40Z |
| ECC full-window boundary consensus audit | [52128435206](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435206) | success | 2026-12-27T15:14:41Z |
| ECC full-window consensus independent holdout | [52128435088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435088) | success | 2026-12-27T15:15:10Z |
| ECC boundary discovery with spurious observations | [52128435104](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435104) | success | 2026-12-27T15:15:17Z |
| ECC math validation and experiments | [52128435090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52128435090) | in_progress | 2026-12-27T15:19:15Z |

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

- JSON parse run=52129393027 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129393027 name=ecc-source-seven-piece-visualization-52129393027
- JSON parse run=52129383783 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129383783 name=ecc-source-seven-piece-visualization-52129383783
- JSON parse run=52129374089 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129374089 name=ecc-source-seven-piece-visualization-52129374089
- JSON parse run=52129369042 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52129369042 name=ecc-source-seven-piece-visualization-52129369042
- Download artifact run=52129369042 ecc-confidence-gate-confirmation-52129369042: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 1840:AEFE4:64B0E3:A0B5A4:6B312E93 and timestamp 2026-12-27 15:28:19 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/52129369042/artifacts?per_page=100)
- List artifacts run=52129363519: HTTP Error 403: Forbidden
- List artifacts run=52129363486: HTTP Error 403: Forbidden
- List artifacts run=52129363555: HTTP Error 403: Forbidden
- List artifacts run=52129363601: HTTP Error 403: Forbidden
- List artifacts run=52129363574: HTTP Error 403: Forbidden
- List artifacts run=52129363421: HTTP Error 403: Forbidden
- List artifacts run=52128467988: HTTP Error 403: Forbidden
- List artifacts run=52128467990: HTTP Error 403: Forbidden
- List artifacts run=52128467991: HTTP Error 403: Forbidden
- List artifacts run=52128467984: HTTP Error 403: Forbidden
- List artifacts run=52128468019: HTTP Error 403: Forbidden
- List artifacts run=52128468015: HTTP Error 403: Forbidden
- List artifacts run=52128462809: HTTP Error 403: Forbidden
- List artifacts run=52128462768: HTTP Error 403: Forbidden
- List artifacts run=52128462718: HTTP Error 403: Forbidden
- List artifacts run=52128462725: HTTP Error 403: Forbidden
- List artifacts run=52128462740: HTTP Error 403: Forbidden
- List artifacts run=52128462654: HTTP Error 403: Forbidden
- List artifacts run=52128435151: HTTP Error 403: Forbidden
- List artifacts run=52128435133: HTTP Error 403: Forbidden
- List artifacts run=52128435206: HTTP Error 403: Forbidden
