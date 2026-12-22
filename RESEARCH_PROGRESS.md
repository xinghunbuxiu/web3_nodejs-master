# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 16:23 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**54**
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
| ECC boundary discovery with spurious observations | [51104070905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104070905) | success | 2026-12-22T16:05:33Z |
| ECC missing boundary observations audit | [51104068732](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068732) | success | 2026-12-22T16:06:31Z |
| ECC full-window consensus independent holdout | [51104068822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068822) | success | 2026-12-22T16:05:09Z |
| ECC full-window boundary consensus audit | [51104068971](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068971) | success | 2026-12-22T16:05:55Z |
| ECC affine segment distortion audit | [51104069158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104069158) | success | 2026-12-22T16:04:56Z |
| ECC math validation and experiments | [51104068807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068807) | success | 2026-12-22T16:20:35Z |
| ECC full-window boundary consensus audit | [51103883400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883400) | success | 2026-12-22T16:05:37Z |
| ECC missing boundary observations audit | [51103883783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883783) | success | 2026-12-22T16:05:15Z |
| ECC boundary discovery with spurious observations | [51103883448](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883448) | success | 2026-12-22T16:03:49Z |
| ECC full-window consensus independent holdout | [51103884200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103884200) | success | 2026-12-22T16:04:21Z |
| ECC affine segment distortion audit | [51103883469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883469) | success | 2026-12-22T16:04:52Z |
| ECC math validation and experiments | [51103883408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883408) | in_progress | 2026-12-22T16:23:17Z |
| ECC full-window boundary consensus audit | [51103834449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834449) | success | 2026-12-22T16:05:29Z |
| ECC missing boundary observations audit | [51103834608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834608) | success | 2026-12-22T16:04:28Z |
| ECC boundary discovery with spurious observations | [51103834488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834488) | success | 2026-12-22T16:03:31Z |
| ECC full-window consensus independent holdout | [51103834650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834650) | success | 2026-12-22T16:03:56Z |
| ECC affine segment distortion audit | [51103834459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834459) | success | 2026-12-22T16:03:55Z |
| ECC math validation and experiments | [51103834443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443) | in_progress | 2026-12-22T16:22:32Z |
| ECC full-window boundary consensus audit | [51103707795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707795) | success | 2026-12-22T16:04:08Z |
| ECC missing boundary observations audit | [51103707723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707723) | success | 2026-12-22T16:03:39Z |
| ECC affine segment distortion audit | [51103707746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707746) | success | 2026-12-22T16:03:27Z |
| ECC full-window consensus independent holdout | [51103707889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707889) | success | 2026-12-22T16:03:15Z |
| ECC boundary discovery with spurious observations | [51103707953](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707953) | success | 2026-12-22T16:03:11Z |
| ECC math validation and experiments | [51103707883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707883) | in_progress | 2026-12-22T16:21:59Z |
| ECC boundary discovery with spurious observations | [51103271838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103271838) | success | 2026-12-22T16:01:12Z |
| ECC full-window consensus independent holdout | [51103272143](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103272143) | success | 2026-12-22T16:01:25Z |
| ECC missing boundary observations audit | [51103272020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103272020) | success | 2026-12-22T16:01:58Z |
| ECC full-window boundary consensus audit | [51103271907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103271907) | success | 2026-12-22T16:00:50Z |
| ECC affine segment distortion audit | [51103271818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103271818) | success | 2026-12-22T16:02:05Z |
| ECC math validation and experiments | [51103271969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103271969) | success | 2026-12-22T16:23:04Z |
| ECC affine segment distortion audit | [51103082471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082471) | success | 2026-12-22T16:01:39Z |
| ECC full-window consensus independent holdout | [51103082693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082693) | success | 2026-12-22T16:01:09Z |
| ECC missing boundary observations audit | [51103082384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082384) | success | 2026-12-22T16:01:22Z |
| ECC boundary discovery with spurious observations | [51103082582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082582) | success | 2026-12-22T16:00:11Z |
| ECC full-window boundary consensus audit | [51103082363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082363) | success | 2026-12-22T16:00:45Z |
| ECC math validation and experiments | [51103082273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103082273) | failure | 2026-12-22T16:15:07Z |
| ECC full-window consensus independent holdout | [51103029222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029222) | success | 2026-12-22T16:00:46Z |
| ECC affine segment distortion audit | [51103029100](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029100) | success | 2026-12-22T16:01:39Z |
| ECC boundary discovery with spurious observations | [51103029017](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029017) | success | 2026-12-22T15:59:45Z |
| ECC missing boundary observations audit | [51103029011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029011) | success | 2026-12-22T16:00:46Z |
| ECC full-window boundary consensus audit | [51103029066](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029066) | success | 2026-12-22T16:00:24Z |
| ECC math validation and experiments | [51103029885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103029885) | success | 2026-12-22T16:16:55Z |
| ECC full-window boundary consensus audit | [51103008304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008304) | success | 2026-12-22T15:59:58Z |
| ECC missing boundary observations audit | [51103008379](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008379) | success | 2026-12-22T16:00:04Z |
| ECC full-window consensus independent holdout | [51103008493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008493) | success | 2026-12-22T16:00:15Z |
| ECC affine segment distortion audit | [51103008261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008261) | success | 2026-12-22T16:00:52Z |
| ECC boundary discovery with spurious observations | [51103008385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008385) | success | 2026-12-22T15:59:46Z |
| ECC math validation and experiments | [51103008216](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103008216) | success | 2026-12-22T16:12:22Z |
| ECC boundary discovery with spurious observations | [51102952684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952684) | success | 2026-12-22T15:59:37Z |
| ECC missing boundary observations audit | [51102952338](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952338) | success | 2026-12-22T15:59:42Z |
| ECC affine segment distortion audit | [51102952500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952500) | success | 2026-12-22T16:00:33Z |
| ECC math validation and experiments | [51102952428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952428) | failure | 2026-12-22T16:19:08Z |
| ECC full-window boundary consensus audit | [51102952214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952214) | success | 2026-12-22T15:59:49Z |
| ECC full-window consensus independent holdout | [51102952243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102952243) | success | 2026-12-22T16:00:08Z |
| ECC full-window consensus independent holdout | [51102853303](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102853303) | success | 2026-12-22T15:59:12Z |
| ECC boundary discovery with spurious observations | [51102853025](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102853025) | success | 2026-12-22T15:59:41Z |
| ECC full-window boundary consensus audit | [51102853240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102853240) | success | 2026-12-22T15:59:31Z |
| ECC affine segment distortion audit | [51102853075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102853075) | success | 2026-12-22T16:00:01Z |
| ECC missing boundary observations audit | [51102852985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102852985) | success | 2026-12-22T15:59:06Z |
| ECC math validation and experiments | [51102853286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51102853286) | failure | 2026-12-22T16:11:14Z |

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

- JSON parse run=51104068807 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51104068807 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51104068807 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51104068807 name=ecc-seven-piece-quantization-robustness-51104068807
- JSON parse run=51104068807 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51104068807 name=ecc-source-seven-piece-visualization-51104068807
- JSON parse run=51104068807 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51104068807 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51104068807 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51104068807 name=ecc-trajectory-scale-audit-51104068807
- JSON parse run=51103883408 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51103883408 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51103883408 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51103883408 name=ecc-seven-piece-quantization-robustness-51103883408
- JSON parse run=51103883408 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51103883408 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51103883408 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51103883408 name=ecc-trajectory-scale-audit-51103883408
- JSON parse run=51103883408 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51103883408 name=ecc-source-seven-piece-visualization-51103883408
- Download artifact run=51103834443 ecc-seven-piece-transition-shape-51103834443: error downloading ecc-seven-piece-transition-shape-51103834443: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E02B:914CF:6B010B:79492A:6B2AA410 and timestamp 2026-12-22 16:23:44 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/artifacts/17568322527/zip)
- Download artifact run=51103834443 ecc-seven-piece-outlier-robustness-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E021:3E9A9:6A9ED0:78DA30:6B2AA410 and timestamp 2026-12-22 16:23:44 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-seven-piece-blind-boundary-noise-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E02C:606F9:6520C4:7358DB:6B2AA410 and timestamp 2026-12-22 16:23:44 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-confidence-gate-confirmation-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E02D:6FA25:7E7560:8CB33C:6B2AA410 and timestamp 2026-12-22 16:23:44 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-seven-piece-boundary-reassembly-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E02E:4CE97:6A8436:78D1B0:6B2AA410 and timestamp 2026-12-22 16:23:44 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-seven-piece-blind-boundary-discovery-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E029:7CFB8:6DFDBB:7C4E23:6B2AA411 and timestamp 2026-12-22 16:23:45 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-seven-piece-quantization-robustness-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E025:53423:6A72CC:78B27A:6B2AA411 and timestamp 2026-12-22 16:23:45 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-seven-piece-visualization-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E02F:51748:720BCC:80496C:6B2AA411 and timestamp 2026-12-22 16:23:45 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-trajectory-scale-audit-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E030:623ED:717DDD:7FC758:6B2AA411 and timestamp 2026-12-22 16:23:45 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
- Download artifact run=51103834443 ecc-source-seven-piece-visualization-51103834443: error fetching artifacts: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID E031:1D8BA5:688B24:76D3CA:6B2AA411 and timestamp 2026-12-22 16:23:45 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443/artifacts?per_page=100)
