# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 03:41 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**49**
- JSON 文件：**164**
- 原始记录：**41769**
- 有效记录：**11552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3012 | 71.5% | 1.00 |
| 4 | 3464 | 91.7% | 1.00 |
| 5 | 2812 | 96.9% | 1.00 |
| 6 | 2264 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（10272/11552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8119/8540）
- 错误排名中 score margin 为 0：**1144/1280**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**9000**
- 接受：**6417**；拒绝：**2583**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（6417/6417）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2232 | 1449 | 100.0% |
| 4 | 2772 | 2178 | 100.0% |
| 5 | 2160 | 1593 | 100.0% |
| 6 | 1836 | 1197 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [51499372871](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372871) | success | 2026-12-24T03:28:52Z |
| ECC full-window boundary consensus audit | [51499372836](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372836) | success | 2026-12-24T03:28:36Z |
| ECC full-window consensus independent holdout | [51499372829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372829) | success | 2026-12-24T03:28:45Z |
| ECC boundary discovery with spurious observations | [51499372859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372859) | success | 2026-12-24T03:28:42Z |
| ECC math validation and experiments | [51499372841](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372841) | in_progress | 2026-12-24T03:39:54Z |
| ECC affine segment distortion audit | [51499372813](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499372813) | success | 2026-12-24T03:28:29Z |
| ECC full-window boundary consensus audit | [51499157667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157667) | success | 2026-12-24T03:27:30Z |
| ECC missing boundary observations audit | [51499157701](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157701) | success | 2026-12-24T03:27:52Z |
| ECC full-window consensus independent holdout | [51499157672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157672) | success | 2026-12-24T03:28:25Z |
| ECC boundary discovery with spurious observations | [51499157984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157984) | success | 2026-12-24T03:28:14Z |
| ECC affine segment distortion audit | [51499157737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157737) | success | 2026-12-24T03:28:14Z |
| ECC math validation and experiments | [51499157652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499157652) | in_progress | 2026-12-24T03:37:34Z |
| ECC full-window boundary consensus audit | [51499151940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151940) | success | 2026-12-24T03:27:38Z |
| ECC full-window consensus independent holdout | [51499151877](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151877) | success | 2026-12-24T03:27:41Z |
| ECC affine segment distortion audit | [51499151923](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151923) | success | 2026-12-24T03:27:09Z |
| ECC boundary discovery with spurious observations | [51499151869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151869) | success | 2026-12-24T03:26:53Z |
| ECC missing boundary observations audit | [51499151934](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151934) | success | 2026-12-24T03:27:12Z |
| ECC math validation and experiments | [51499151866](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499151866) | in_progress | 2026-12-24T03:36:28Z |
| ECC math validation and experiments | [51499145746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145746) | in_progress | 2026-12-24T03:35:07Z |
| ECC full-window boundary consensus audit | [51499145789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145789) | success | 2026-12-24T03:26:05Z |
| ECC full-window consensus independent holdout | [51499145827](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145827) | success | 2026-12-24T03:26:48Z |
| ECC missing boundary observations audit | [51499145843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145843) | success | 2026-12-24T03:26:15Z |
| ECC boundary discovery with spurious observations | [51499145817](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145817) | success | 2026-12-24T03:26:15Z |
| ECC affine segment distortion audit | [51499145793](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499145793) | success | 2026-12-24T03:28:19Z |
| ECC affine segment distortion audit | [51499107673](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107673) | success | 2026-12-24T03:24:30Z |
| ECC math validation and experiments | [51499107725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107725) | in_progress | 2026-12-24T03:34:33Z |
| ECC full-window consensus independent holdout | [51499107727](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107727) | success | 2026-12-24T03:25:00Z |
| ECC missing boundary observations audit | [51499107661](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107661) | success | 2026-12-24T03:25:08Z |
| ECC boundary discovery with spurious observations | [51499107768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107768) | success | 2026-12-24T03:24:51Z |
| ECC full-window boundary consensus audit | [51499107678](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499107678) | success | 2026-12-24T03:24:33Z |
| ECC boundary discovery with spurious observations | [51499103367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103367) | success | 2026-12-24T03:24:29Z |
| ECC missing boundary observations audit | [51499103287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103287) | success | 2026-12-24T03:23:43Z |
| ECC full-window consensus independent holdout | [51499103255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103255) | success | 2026-12-24T03:23:46Z |
| ECC affine segment distortion audit | [51499103315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103315) | success | 2026-12-24T03:24:03Z |
| ECC full-window boundary consensus audit | [51499103326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103326) | success | 2026-12-24T03:24:11Z |
| ECC math validation and experiments | [51499103278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499103278) | in_progress | 2026-12-24T03:33:55Z |
| ECC missing boundary observations audit | [51499097812](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499097812) | success | 2026-12-24T03:22:52Z |
| ECC boundary discovery with spurious observations | [51499097801](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499097801) | success | 2026-12-24T03:23:12Z |
| ECC full-window boundary consensus audit | [51499097897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499097897) | success | 2026-12-24T03:22:59Z |
| ECC full-window consensus independent holdout | [51499098018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499098018) | success | 2026-12-24T03:23:22Z |
| ECC affine segment distortion audit | [51499097887](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499097887) | success | 2026-12-24T03:23:00Z |
| ECC math validation and experiments | [51499097875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499097875) | in_progress | 2026-12-24T03:33:26Z |
| ECC boundary discovery with spurious observations | [51499092694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092694) | success | 2026-12-24T03:22:18Z |
| ECC affine segment distortion audit | [51499092765](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092765) | success | 2026-12-24T03:22:36Z |
| ECC missing boundary observations audit | [51499092734](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092734) | success | 2026-12-24T03:22:37Z |
| ECC full-window consensus independent holdout | [51499092693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092693) | success | 2026-12-24T03:22:59Z |
| ECC full-window boundary consensus audit | [51499092744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092744) | success | 2026-12-24T03:22:55Z |
| ECC math validation and experiments | [51499092704](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499092704) | in_progress | 2026-12-24T03:32:45Z |
| ECC full-window boundary consensus audit | [51499088747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088747) | success | 2026-12-24T03:21:44Z |
| ECC missing boundary observations audit | [51499088795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088795) | success | 2026-12-24T03:21:55Z |
| ECC affine segment distortion audit | [51499088758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088758) | success | 2026-12-24T03:21:51Z |
| ECC boundary discovery with spurious observations | [51499088819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088819) | success | 2026-12-24T03:22:11Z |
| ECC full-window consensus independent holdout | [51499088867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088867) | success | 2026-12-24T03:22:52Z |
| ECC math validation and experiments | [51499088764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499088764) | queued | 2026-12-24T03:39:48Z |
| ECC affine segment distortion audit | [51499083564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499083564) | success | 2026-12-24T03:20:52Z |
| ECC full-window boundary consensus audit | [51499083584](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499083584) | success | 2026-12-24T03:20:59Z |
| ECC boundary discovery with spurious observations | [51499083581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499083581) | success | 2026-12-24T03:20:57Z |
| ECC missing boundary observations audit | [51499083693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51499083693) | success | 2026-12-24T03:21:12Z |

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

- JSON parse run=51499372841 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499372841 name=ecc-source-seven-piece-visualization-51499372841
- JSON parse run=51499157652 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499157652 name=ecc-source-seven-piece-visualization-51499157652
- JSON parse run=51499151866 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499151866 name=ecc-source-seven-piece-visualization-51499151866
- JSON parse run=51499145746 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499145746 name=ecc-source-seven-piece-visualization-51499145746
- JSON parse run=51499107725 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51499107725 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51499107725 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51499107725 name=ecc-trajectory-scale-audit-51499107725
- JSON parse run=51499107725 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499107725 name=ecc-source-seven-piece-visualization-51499107725
- JSON parse run=51499103278 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499103278 name=ecc-source-seven-piece-visualization-51499103278
- JSON parse run=51499103278 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51499103278 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51499103278 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51499103278 name=ecc-trajectory-scale-audit-51499103278
- JSON parse run=51499097875 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51499097875 name=ecc-source-seven-piece-visualization-51499097875
- JSON parse run=51499097875 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51499097875 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51499097875 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51499097875 name=ecc-trajectory-scale-audit-51499097875
- JSON parse run=51499097875 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51499097875 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51499097875 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51499097875 name=ecc-seven-piece-quantization-robustness-51499097875
