# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 12:06 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**54**
- 成功运行：**45**
- JSON 文件：**126**
- 原始记录：**39769**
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
| ECC missing boundary observations audit | [52104772707](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772707) | success | 2026-12-27T11:56:49Z |
| ECC full-window boundary consensus audit | [52104772718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772718) | success | 2026-12-27T11:56:42Z |
| ECC full-window consensus independent holdout | [52104772715](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772715) | success | 2026-12-27T11:57:01Z |
| ECC affine segment distortion audit | [52104772699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772699) | success | 2026-12-27T11:56:36Z |
| ECC boundary discovery with spurious observations | [52104772724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772724) | success | 2026-12-27T11:57:13Z |
| ECC math validation and experiments | [52104772753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104772753) | in_progress | 2026-12-27T12:00:25Z |
| ECC affine segment distortion audit | [52104745153](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745153) | success | 2026-12-27T11:56:15Z |
| ECC boundary discovery with spurious observations | [52104745184](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745184) | success | 2026-12-27T11:56:18Z |
| ECC full-window consensus independent holdout | [52104745193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745193) | success | 2026-12-27T11:56:46Z |
| ECC missing boundary observations audit | [52104745170](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745170) | success | 2026-12-27T11:56:33Z |
| ECC full-window boundary consensus audit | [52104745165](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745165) | success | 2026-12-27T11:56:48Z |
| ECC math validation and experiments | [52104745128](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104745128) | in_progress | 2026-12-27T11:59:36Z |
| ECC boundary discovery with spurious observations | [52104700825](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700825) | success | 2026-12-27T11:56:03Z |
| ECC affine segment distortion audit | [52104700859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700859) | success | 2026-12-27T11:56:02Z |
| ECC full-window consensus independent holdout | [52104700856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700856) | success | 2026-12-27T11:56:12Z |
| ECC missing boundary observations audit | [52104700897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700897) | success | 2026-12-27T11:56:14Z |
| ECC full-window boundary consensus audit | [52104700906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700906) | success | 2026-12-27T11:56:37Z |
| ECC math validation and experiments | [52104700899](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104700899) | in_progress | 2026-12-27T11:58:55Z |
| ECC missing boundary observations audit | [52104686165](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104686165) | success | 2026-12-27T11:55:43Z |
| ECC boundary discovery with spurious observations | [52104686042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104686042) | success | 2026-12-27T11:55:55Z |
| ECC full-window consensus independent holdout | [52104685987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104685987) | success | 2026-12-27T11:56:01Z |
| ECC affine segment distortion audit | [52104686103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104686103) | success | 2026-12-27T11:56:11Z |
| ECC full-window boundary consensus audit | [52104686047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104686047) | success | 2026-12-27T11:56:17Z |
| ECC math validation and experiments | [52104686083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104686083) | in_progress | 2026-12-27T11:58:28Z |
| ECC affine segment distortion audit | [52104681377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681377) | success | 2026-12-27T11:55:44Z |
| ECC missing boundary observations audit | [52104681381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681381) | success | 2026-12-27T11:55:38Z |
| ECC boundary discovery with spurious observations | [52104681370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681370) | success | 2026-12-27T11:56:02Z |
| ECC full-window boundary consensus audit | [52104681411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681411) | success | 2026-12-27T11:56:14Z |
| ECC full-window consensus independent holdout | [52104681330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681330) | success | 2026-12-27T11:55:59Z |
| ECC math validation and experiments | [52104681333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104681333) | in_progress | 2026-12-27T11:58:01Z |
| ECC missing boundary observations audit | [52104650554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650554) | success | 2026-12-27T11:55:31Z |
| ECC full-window boundary consensus audit | [52104650610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650610) | success | 2026-12-27T11:55:58Z |
| ECC boundary discovery with spurious observations | [52104650607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650607) | success | 2026-12-27T11:55:40Z |
| ECC affine segment distortion audit | [52104650615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650615) | success | 2026-12-27T11:55:32Z |
| ECC full-window consensus independent holdout | [52104650625](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650625) | success | 2026-12-27T11:56:03Z |
| ECC math validation and experiments | [52104650613](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104650613) | in_progress | 2026-12-27T11:57:31Z |
| ECC math validation and experiments | [52104647094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647094) | in_progress | 2026-12-27T12:05:40Z |
| ECC full-window consensus independent holdout | [52104647138](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647138) | success | 2026-12-27T11:55:42Z |
| ECC full-window boundary consensus audit | [52104647110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647110) | success | 2026-12-27T11:55:48Z |
| ECC affine segment distortion audit | [52104647103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647103) | success | 2026-12-27T11:55:32Z |
| ECC missing boundary observations audit | [52104647090](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647090) | success | 2026-12-27T11:55:38Z |
| ECC boundary discovery with spurious observations | [52104647065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104647065) | success | 2026-12-27T11:55:37Z |
| ECC missing boundary observations audit | [52104642098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642098) | success | 2026-12-27T11:55:13Z |
| ECC affine segment distortion audit | [52104642081](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642081) | success | 2026-12-27T11:55:13Z |
| ECC full-window boundary consensus audit | [52104642249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642249) | success | 2026-12-27T11:55:21Z |
| ECC boundary discovery with spurious observations | [52104642105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642105) | success | 2026-12-27T11:55:15Z |
| ECC full-window consensus independent holdout | [52104642164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642164) | success | 2026-12-27T11:55:37Z |
| ECC math validation and experiments | [52104642228](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642228) | in_progress | 2026-12-27T11:56:40Z |
| ECC affine segment distortion audit | [52104636957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104636957) | success | 2026-12-27T11:54:56Z |
| ECC full-window consensus independent holdout | [52104637007](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104637007) | success | 2026-12-27T11:55:08Z |
| ECC full-window boundary consensus audit | [52104637057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104637057) | success | 2026-12-27T11:55:02Z |
| ECC boundary discovery with spurious observations | [52104637009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104637009) | success | 2026-12-27T11:55:03Z |
| ECC missing boundary observations audit | [52104636951](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104636951) | success | 2026-12-27T11:54:59Z |
| ECC math validation and experiments | [52104636967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52104636967) | in_progress | 2026-12-27T12:05:42Z |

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

- JSON parse run=52104772753 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104772753 name=ecc-source-seven-piece-visualization-52104772753
- JSON parse run=52104745128 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104745128 name=ecc-source-seven-piece-visualization-52104745128
- JSON parse run=52104700899 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104700899 name=ecc-source-seven-piece-visualization-52104700899
- JSON parse run=52104686083 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52104686083 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52104686083 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52104686083 name=ecc-trajectory-scale-audit-52104686083
- JSON parse run=52104686083 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104686083 name=ecc-source-seven-piece-visualization-52104686083
- JSON parse run=52104681333 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104681333 name=ecc-source-seven-piece-visualization-52104681333
- JSON parse run=52104650613 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104650613 name=ecc-source-seven-piece-visualization-52104650613
- JSON parse run=52104647094 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52104647094 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52104647094 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52104647094 name=ecc-seven-piece-quantization-robustness-52104647094
- JSON parse run=52104647094 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52104647094 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52104647094 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52104647094 name=ecc-trajectory-scale-audit-52104647094
- JSON parse run=52104647094 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52104647094 name=ecc-source-seven-piece-visualization-52104647094
- Download artifact run=52104642228 ecc-seven-piece-visualization-52104642228: error downloading ecc-seven-piece-visualization-52104642228: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 801E:25D4F3:4B5AE1:77EF64:6B30FF40 and timestamp 2026-12-27 12:06:24 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/artifacts/17974910485/zip)
- Download artifact run=52104642228 ecc-trajectory-scale-audit-52104642228: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 8023:1FDA3:4A1E61:76A027:6B30FF40 and timestamp 2026-12-27 12:06:24 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642228/artifacts?per_page=100)
- Download artifact run=52104642228 ecc-source-seven-piece-visualization-52104642228: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 8024:5B827:4BCCC4:78595C:6B30FF40 and timestamp 2026-12-27 12:06:24 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642228/artifacts?per_page=100)
- Download artifact run=52104642228 ecc-seven-piece-quantization-robustness-52104642228: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 802A:2FA77D:494C20:75B846:6B30FF40 and timestamp 2026-12-27 12:06:24 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/52104642228/artifacts?per_page=100)
