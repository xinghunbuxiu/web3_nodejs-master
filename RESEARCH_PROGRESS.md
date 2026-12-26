# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 09:24 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**51**
- JSON 文件：**275**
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
| ECC boundary discovery with spurious observations | [51927257158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257158) | success | 2026-12-26T09:19:27Z |
| ECC affine segment distortion audit | [51927257200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257200) | success | 2026-12-26T09:19:27Z |
| ECC math validation and experiments | [51927257155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257155) | in_progress | 2026-12-26T09:19:28Z |
| ECC missing boundary observations audit | [51927257266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257266) | success | 2026-12-26T09:19:25Z |
| ECC full-window consensus independent holdout | [51927257258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257258) | success | 2026-12-26T09:19:31Z |
| ECC full-window boundary consensus audit | [51927257382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257382) | success | 2026-12-26T09:19:44Z |
| ECC math validation and experiments | [51926588759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588759) | in_progress | 2026-12-26T09:13:20Z |
| ECC full-window boundary consensus audit | [51926588748](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588748) | success | 2026-12-26T09:13:36Z |
| ECC affine segment distortion audit | [51926589064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926589064) | success | 2026-12-26T09:13:25Z |
| ECC boundary discovery with spurious observations | [51926588775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588775) | success | 2026-12-26T09:13:28Z |
| ECC missing boundary observations audit | [51926588736](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588736) | success | 2026-12-26T09:13:16Z |
| ECC full-window consensus independent holdout | [51926588829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588829) | success | 2026-12-26T09:13:47Z |
| ECC missing boundary observations audit | [51926575312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575312) | success | 2026-12-26T09:13:21Z |
| ECC full-window consensus independent holdout | [51926575327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575327) | success | 2026-12-26T09:13:21Z |
| ECC boundary discovery with spurious observations | [51926575332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575332) | success | 2026-12-26T09:13:08Z |
| ECC affine segment distortion audit | [51926575329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575329) | success | 2026-12-26T09:13:06Z |
| ECC math validation and experiments | [51926575266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575266) | in_progress | 2026-12-26T09:12:56Z |
| ECC full-window boundary consensus audit | [51926575398](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926575398) | success | 2026-12-26T09:13:13Z |
| ECC affine segment distortion audit | [51926537388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537388) | success | 2026-12-26T09:12:47Z |
| ECC missing boundary observations audit | [51926537417](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537417) | success | 2026-12-26T09:12:47Z |
| ECC full-window boundary consensus audit | [51926537385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537385) | success | 2026-12-26T09:12:54Z |
| ECC boundary discovery with spurious observations | [51926537393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537393) | success | 2026-12-26T09:13:02Z |
| ECC full-window consensus independent holdout | [51926537434](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537434) | success | 2026-12-26T09:12:50Z |
| ECC math validation and experiments | [51926537444](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926537444) | in_progress | 2026-12-26T09:23:10Z |
| ECC math validation and experiments | [51915115658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115658) | failure | 2026-12-26T07:35:41Z |
| ECC missing boundary observations audit | [51915115620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115620) | success | 2026-12-26T07:24:27Z |
| ECC boundary discovery with spurious observations | [51915115671](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115671) | success | 2026-12-26T07:24:50Z |
| ECC affine segment distortion audit | [51915115711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115711) | success | 2026-12-26T07:25:15Z |
| ECC full-window boundary consensus audit | [51915115717](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115717) | success | 2026-12-26T07:25:21Z |
| ECC full-window consensus independent holdout | [51915115668](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915115668) | success | 2026-12-26T07:25:59Z |
| ECC full-window boundary consensus audit | [51915098917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915098917) | success | 2026-12-26T07:24:18Z |
| ECC boundary discovery with spurious observations | [51915098922](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915098922) | success | 2026-12-26T07:24:32Z |
| ECC missing boundary observations audit | [51915098968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915098968) | success | 2026-12-26T07:24:31Z |
| ECC affine segment distortion audit | [51915098915](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915098915) | success | 2026-12-26T07:24:52Z |
| ECC full-window consensus independent holdout | [51915099103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915099103) | success | 2026-12-26T07:25:23Z |
| ECC math validation and experiments | [51915098993](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915098993) | success | 2026-12-26T07:37:34Z |
| ECC math validation and experiments | [51915060050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060050) | success | 2026-12-26T07:40:17Z |
| ECC full-window consensus independent holdout | [51915060042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060042) | success | 2026-12-26T07:23:58Z |
| ECC full-window boundary consensus audit | [51915060097](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060097) | success | 2026-12-26T07:23:45Z |
| ECC affine segment distortion audit | [51915060068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060068) | success | 2026-12-26T07:23:45Z |
| ECC boundary discovery with spurious observations | [51915060093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060093) | success | 2026-12-26T07:23:47Z |
| ECC missing boundary observations audit | [51915060045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51915060045) | success | 2026-12-26T07:23:50Z |
| ECC missing boundary observations audit | [51914874413](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874413) | success | 2026-12-26T07:22:11Z |
| ECC full-window boundary consensus audit | [51914874402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874402) | success | 2026-12-26T07:22:12Z |
| ECC full-window consensus independent holdout | [51914874483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874483) | success | 2026-12-26T07:22:21Z |
| ECC affine segment distortion audit | [51914874454](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874454) | success | 2026-12-26T07:22:41Z |
| ECC boundary discovery with spurious observations | [51914874508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874508) | success | 2026-12-26T07:22:41Z |
| ECC math validation and experiments | [51914874419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914874419) | success | 2026-12-26T07:34:44Z |
| ECC full-window consensus independent holdout | [51914827798](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827798) | success | 2026-12-26T07:22:00Z |
| ECC boundary discovery with spurious observations | [51914827640](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827640) | success | 2026-12-26T07:21:36Z |
| ECC affine segment distortion audit | [51914827576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827576) | success | 2026-12-26T07:21:36Z |
| ECC missing boundary observations audit | [51914827579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827579) | success | 2026-12-26T07:21:37Z |
| ECC full-window boundary consensus audit | [51914827670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827670) | success | 2026-12-26T07:21:40Z |
| ECC math validation and experiments | [51914827626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914827626) | failure | 2026-12-26T07:32:41Z |
| ECC affine segment distortion audit | [51914549073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549073) | success | 2026-12-26T07:19:04Z |
| ECC missing boundary observations audit | [51914549067](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549067) | success | 2026-12-26T07:19:07Z |
| ECC full-window consensus independent holdout | [51914549029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51914549029) | success | 2026-12-26T07:19:24Z |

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

- JSON parse run=51927257155 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51927257155 name=ecc-source-seven-piece-visualization-51927257155
- JSON parse run=51926588759 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51926588759 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51926588759 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51926588759 name=ecc-seven-piece-quantization-robustness-51926588759
- JSON parse run=51926588759 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51926588759 name=ecc-source-seven-piece-visualization-51926588759
- JSON parse run=51926588759 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51926588759 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51926588759 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51926588759 name=ecc-trajectory-scale-audit-51926588759
- Download artifact run=51926575327 ecc-full-window-consensus-holdout-51926575327: error downloading ecc-full-window-consensus-holdout-51926575327: HTTP 500: 500 Operation could not be completed within the specified time. (https://productionresultssa6.blob.core.windows.net/actions-results/73283960-94ba-89d9-a173-c16d921c8ae8/workflow-job-run-098e4bf7-dc6d-5e53-abee-caf44ca8e898/artifacts/b3a5f0ccc68d7c1cb7567c9a9efcfbae1899edb711c2407e756acd8e16e50c30.zip?rscd=attachment%3B+filename%3D%22ecc-full-window-consensus-holdout-51926575327.zip%22&rsct=application%2Fzip&se=2026-12-26T09%3A33%3A31Z&sig=uOiDEVbaLtLEyEfOBmip6GqokaxP04ZdBwwi%2Fdenvdg%3D&ske=2026-12-26T11%3A22%3A05Z&skoid=ca7593d4-ee42-46cd-af88-8b886a2f84eb&sks=b&skt=2026-12-26T07%3A22%3A05Z&sktid=398a6654-997b-47e9-b12b-9515b896b4de&skv=2025-11-05&sp=r&spr=https&sr=b&st=2026-12-26T09%3A23%3A26Z&sv=2025-11-05)
- JSON parse run=51926575266 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51926575266 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51926575266 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51926575266 name=ecc-seven-piece-quantization-robustness-51926575266
- JSON parse run=51926575266 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51926575266 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51926575266 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51926575266 name=ecc-trajectory-scale-audit-51926575266
- JSON parse run=51926575266 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51926575266 name=ecc-source-seven-piece-visualization-51926575266
- JSON parse run=51926537444 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51926537444 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51926537444 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51926537444 name=ecc-trajectory-scale-audit-51926537444
- JSON parse run=51926537444 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51926537444 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51926537444 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
