# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 05:17 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**49**
- JSON 文件：**79**
- 原始记录：**34769**
- 有效记录：**4552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1276 | 70.0% | 1.00 |
| 4 | 1308 | 91.4% | 1.00 |
| 5 | 1132 | 97.3% | 1.00 |
| 6 | 836 | 98.4% | 1.00 |

- 总体 Top-1：**88.2%**（4014/4552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.3%**（3121/3276）
- 错误排名中 score margin 为 0：**479/538**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**2000**
- 接受：**1426**；拒绝：**574**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（1426/1426）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 496 | 322 | 100.0% |
| 4 | 616 | 484 | 100.0% |
| 5 | 480 | 354 | 100.0% |
| 6 | 408 | 266 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51251648176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648176) | success | 2026-12-23T04:58:51Z |
| ECC missing boundary observations audit | [51251648068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648068) | success | 2026-12-23T04:59:28Z |
| ECC full-window consensus independent holdout | [51251648093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648093) | success | 2026-12-23T05:00:10Z |
| ECC boundary discovery with spurious observations | [51251648049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648049) | success | 2026-12-23T04:59:44Z |
| ECC affine segment distortion audit | [51251648158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648158) | success | 2026-12-23T04:59:48Z |
| ECC math validation and experiments | [51251648065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251648065) | in_progress | 2026-12-23T05:16:23Z |
| ECC full-window boundary consensus audit | [51251643760](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643760) | success | 2026-12-23T04:58:30Z |
| ECC missing boundary observations audit | [51251643652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643652) | success | 2026-12-23T04:59:25Z |
| ECC boundary discovery with spurious observations | [51251643686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643686) | success | 2026-12-23T04:59:24Z |
| ECC affine segment distortion audit | [51251643699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643699) | success | 2026-12-23T04:59:22Z |
| ECC full-window consensus independent holdout | [51251643765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643765) | success | 2026-12-23T04:59:29Z |
| ECC math validation and experiments | [51251643617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251643617) | in_progress | 2026-12-23T05:15:42Z |
| ECC boundary discovery with spurious observations | [51251597761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597761) | success | 2026-12-23T04:58:40Z |
| ECC full-window boundary consensus audit | [51251597900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597900) | success | 2026-12-23T04:58:26Z |
| ECC affine segment distortion audit | [51251597805](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597805) | success | 2026-12-23T04:59:25Z |
| ECC full-window consensus independent holdout | [51251597776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597776) | success | 2026-12-23T04:59:30Z |
| ECC missing boundary observations audit | [51251597759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597759) | success | 2026-12-23T04:59:22Z |
| ECC math validation and experiments | [51251597889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889) | in_progress | 2026-12-23T05:15:19Z |
| ECC affine segment distortion audit | [51251590977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590977) | success | 2026-12-23T04:59:02Z |
| ECC missing boundary observations audit | [51251590880](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590880) | success | 2026-12-23T04:59:05Z |
| ECC full-window boundary consensus audit | [51251590919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590919) | success | 2026-12-23T04:58:10Z |
| ECC boundary discovery with spurious observations | [51251590895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590895) | success | 2026-12-23T04:58:43Z |
| ECC full-window consensus independent holdout | [51251590967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590967) | success | 2026-12-23T04:59:27Z |
| ECC math validation and experiments | [51251590886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251590886) | in_progress | 2026-12-23T05:14:45Z |
| ECC missing boundary observations audit | [51251584079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584079) | success | 2026-12-23T04:59:03Z |
| ECC affine segment distortion audit | [51251584051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584051) | success | 2026-12-23T04:58:18Z |
| ECC boundary discovery with spurious observations | [51251584052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584052) | success | 2026-12-23T04:58:18Z |
| ECC full-window boundary consensus audit | [51251584070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584070) | success | 2026-12-23T04:57:50Z |
| ECC full-window consensus independent holdout | [51251584014](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584014) | success | 2026-12-23T04:58:46Z |
| ECC math validation and experiments | [51251584073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251584073) | failure | 2026-12-23T05:09:34Z |
| ECC missing boundary observations audit | [51251579264](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579264) | success | 2026-12-23T04:57:59Z |
| ECC full-window boundary consensus audit | [51251579329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579329) | success | 2026-12-23T04:57:49Z |
| ECC boundary discovery with spurious observations | [51251579257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579257) | success | 2026-12-23T04:58:23Z |
| ECC affine segment distortion audit | [51251579249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579249) | success | 2026-12-23T04:58:05Z |
| ECC full-window consensus independent holdout | [51251579314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579314) | success | 2026-12-23T04:58:40Z |
| ECC math validation and experiments | [51251579330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251579330) | success | 2026-12-23T05:16:08Z |
| ECC affine segment distortion audit | [51251573924](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573924) | success | 2026-12-23T04:57:27Z |
| ECC missing boundary observations audit | [51251574005](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251574005) | success | 2026-12-23T04:57:29Z |
| ECC boundary discovery with spurious observations | [51251573938](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573938) | success | 2026-12-23T04:57:37Z |
| ECC full-window boundary consensus audit | [51251573878](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573878) | success | 2026-12-23T04:57:44Z |
| ECC full-window consensus independent holdout | [51251573881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573881) | success | 2026-12-23T04:57:52Z |
| ECC math validation and experiments | [51251573945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251573945) | failure | 2026-12-23T05:08:29Z |
| ECC boundary discovery with spurious observations | [51251141585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141585) | success | 2026-12-23T04:55:04Z |
| ECC full-window consensus independent holdout | [51251141634](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141634) | success | 2026-12-23T04:55:07Z |
| ECC missing boundary observations audit | [51251141612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141612) | success | 2026-12-23T04:55:07Z |
| ECC full-window boundary consensus audit | [51251141615](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141615) | success | 2026-12-23T04:54:48Z |
| ECC affine segment distortion audit | [51251141614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141614) | success | 2026-12-23T04:54:52Z |
| ECC math validation and experiments | [51251141570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251141570) | success | 2026-12-23T05:08:15Z |
| ECC missing boundary observations audit | [51251116051](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116051) | success | 2026-12-23T04:54:30Z |
| ECC affine segment distortion audit | [51251116053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116053) | success | 2026-12-23T04:54:53Z |
| ECC boundary discovery with spurious observations | [51251116045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116045) | success | 2026-12-23T04:54:45Z |
| ECC full-window consensus independent holdout | [51251116070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116070) | success | 2026-12-23T04:54:50Z |
| ECC full-window boundary consensus audit | [51251116122](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116122) | success | 2026-12-23T04:54:51Z |
| ECC math validation and experiments | [51251116055](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251116055) | failure | 2026-12-23T05:07:31Z |
| ECC affine segment distortion audit | [51251106124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106124) | success | 2026-12-23T04:54:25Z |
| ECC full-window consensus independent holdout | [51251106162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51251106162) | success | 2026-12-23T04:54:37Z |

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

- List artifacts run=51251648068: HTTP Error 502: Bad Gateway
- JSON parse run=51251648065 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51251648065 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51251648065 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51251648065 name=ecc-seven-piece-quantization-robustness-51251648065
- JSON parse run=51251648065 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251648065 name=ecc-source-seven-piece-visualization-51251648065
- JSON parse run=51251648065 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51251648065 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51251648065 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51251648065 name=ecc-trajectory-scale-audit-51251648065
- JSON parse run=51251643617 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51251643617 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51251643617 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51251643617 name=ecc-trajectory-scale-audit-51251643617
- JSON parse run=51251643617 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51251643617 name=ecc-source-seven-piece-visualization-51251643617
- JSON parse run=51251643617 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51251643617 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51251643617 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51251643617 name=ecc-seven-piece-quantization-robustness-51251643617
- Download artifact run=51251597889 ecc-seven-piece-boundary-reassembly-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7C0:1C9DD8:1DC1A1E:1F3FCF1:6B2B596F and timestamp 2026-12-23 05:17:35 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-seven-piece-blind-boundary-discovery-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7CF:41580:1C88458:1E06EDC:6B2B596F and timestamp 2026-12-23 05:17:35 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-seven-piece-blind-boundary-noise-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7D0:1E6AEB:1C54272:1DD29DA:6B2B596F and timestamp 2026-12-23 05:17:35 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-seven-piece-quantization-robustness-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7C3:35F1BB:1CB6603:1E3837A:6B2B596F and timestamp 2026-12-23 05:17:35 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-seven-piece-visualization-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7D1:8C4D:1CE4D0D:1E63B81:6B2B596F and timestamp 2026-12-23 05:17:35 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-seven-piece-transition-shape-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7D2:23F633:1C8D5BC:1E0D162:6B2B596F and timestamp 2026-12-23 05:17:36 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-source-seven-piece-visualization-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7D3:23CB96:1D1C60F:1E9C129:6B2B5970 and timestamp 2026-12-23 05:17:36 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-confidence-gate-confirmation-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7C2:21DFED:1C8C3AD:1E0A37D:6B2B5970 and timestamp 2026-12-23 05:17:36 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
- Download artifact run=51251597889 ecc-trajectory-scale-audit-51251597889: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID F7D4:1E914D:1D01B5F:1E816F4:6B2B5970 and timestamp 2026-12-23 05:17:36 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51251597889/artifacts?per_page=100)
