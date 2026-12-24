# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 08:44 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**47**
- JSON 文件：**175**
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
| ECC missing boundary observations audit | [51547523632](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523632) | success | 2026-12-24T08:41:25Z |
| ECC full-window consensus independent holdout | [51547523703](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523703) | success | 2026-12-24T08:41:26Z |
| ECC boundary discovery with spurious observations | [51547523675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523675) | success | 2026-12-24T08:41:37Z |
| ECC math validation and experiments | [51547523633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523633) | in_progress | 2026-12-24T08:41:39Z |
| ECC full-window boundary consensus audit | [51547523643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523643) | success | 2026-12-24T08:41:32Z |
| ECC affine segment distortion audit | [51547523835](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547523835) | success | 2026-12-24T08:41:33Z |
| ECC missing boundary observations audit | [51547509706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509706) | success | 2026-12-24T08:41:14Z |
| ECC boundary discovery with spurious observations | [51547509757](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509757) | success | 2026-12-24T08:41:26Z |
| ECC full-window consensus independent holdout | [51547509755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509755) | success | 2026-12-24T08:41:07Z |
| ECC affine segment distortion audit | [51547509742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509742) | success | 2026-12-24T08:40:19Z |
| ECC full-window boundary consensus audit | [51547509749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509749) | success | 2026-12-24T08:41:03Z |
| ECC math validation and experiments | [51547509657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547509657) | in_progress | 2026-12-24T08:41:32Z |
| ECC full-window consensus independent holdout | [51547248141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248141) | success | 2026-12-24T08:38:30Z |
| ECC full-window boundary consensus audit | [51547248114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248114) | success | 2026-12-24T08:38:26Z |
| ECC affine segment distortion audit | [51547248118](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248118) | success | 2026-12-24T08:38:29Z |
| ECC missing boundary observations audit | [51547248222](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248222) | success | 2026-12-24T08:38:24Z |
| ECC boundary discovery with spurious observations | [51547248226](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248226) | success | 2026-12-24T08:38:42Z |
| ECC math validation and experiments | [51547248180](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547248180) | in_progress | 2026-12-24T08:39:08Z |
| ECC math validation and experiments | [51547242450](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242450) | in_progress | 2026-12-24T08:38:24Z |
| ECC affine segment distortion audit | [51547242384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242384) | success | 2026-12-24T08:38:06Z |
| ECC boundary discovery with spurious observations | [51547242395](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242395) | success | 2026-12-24T08:38:07Z |
| ECC missing boundary observations audit | [51547242412](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242412) | success | 2026-12-24T08:38:09Z |
| ECC full-window boundary consensus audit | [51547242284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242284) | success | 2026-12-24T08:38:07Z |
| ECC full-window consensus independent holdout | [51547242310](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51547242310) | success | 2026-12-24T08:38:17Z |
| ECC missing boundary observations audit | [51546959297](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959297) | success | 2026-12-24T08:36:24Z |
| ECC boundary discovery with spurious observations | [51546959419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959419) | success | 2026-12-24T08:36:32Z |
| ECC full-window consensus independent holdout | [51546959296](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959296) | success | 2026-12-24T08:37:00Z |
| ECC math validation and experiments | [51546959312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959312) | in_progress | 2026-12-24T08:37:07Z |
| ECC affine segment distortion audit | [51546959319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959319) | success | 2026-12-24T08:36:49Z |
| ECC full-window boundary consensus audit | [51546959347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546959347) | success | 2026-12-24T08:37:02Z |
| ECC full-window boundary consensus audit | [51546952263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952263) | success | 2026-12-24T08:36:19Z |
| ECC boundary discovery with spurious observations | [51546952199](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952199) | success | 2026-12-24T08:36:24Z |
| ECC missing boundary observations audit | [51546952117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952117) | success | 2026-12-24T08:36:38Z |
| ECC full-window consensus independent holdout | [51546952205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952205) | success | 2026-12-24T08:36:41Z |
| ECC math validation and experiments | [51546952162](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952162) | in_progress | 2026-12-24T08:36:44Z |
| ECC affine segment distortion audit | [51546952244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546952244) | success | 2026-12-24T08:36:44Z |
| ECC affine segment distortion audit | [51546872766](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872766) | success | 2026-12-24T08:35:52Z |
| ECC boundary discovery with spurious observations | [51546872831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872831) | success | 2026-12-24T08:35:50Z |
| ECC math validation and experiments | [51546872832](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872832) | in_progress | 2026-12-24T08:35:55Z |
| ECC full-window consensus independent holdout | [51546872843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872843) | success | 2026-12-24T08:36:04Z |
| ECC full-window boundary consensus audit | [51546872808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872808) | success | 2026-12-24T08:35:56Z |
| ECC missing boundary observations audit | [51546872883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546872883) | success | 2026-12-24T08:35:49Z |
| ECC full-window boundary consensus audit | [51546690885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546690885) | success | 2026-12-24T08:35:00Z |
| ECC full-window consensus independent holdout | [51546690934](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546690934) | success | 2026-12-24T08:35:03Z |
| ECC boundary discovery with spurious observations | [51546691088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546691088) | success | 2026-12-24T08:35:02Z |
| ECC math validation and experiments | [51546690891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546690891) | in_progress | 2026-12-24T08:35:12Z |
| ECC missing boundary observations audit | [51546690901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546690901) | success | 2026-12-24T08:35:04Z |
| ECC affine segment distortion audit | [51546690998](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546690998) | success | 2026-12-24T08:34:45Z |
| ECC missing boundary observations audit | [51546674979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674979) | success | 2026-12-24T08:34:40Z |
| ECC full-window consensus independent holdout | [51546674910](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674910) | success | 2026-12-24T08:34:56Z |
| ECC full-window boundary consensus audit | [51546674997](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674997) | success | 2026-12-24T08:34:44Z |
| ECC affine segment distortion audit | [51546674880](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674880) | success | 2026-12-24T08:34:42Z |
| ECC math validation and experiments | [51546674881](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674881) | in_progress | 2026-12-24T08:34:46Z |
| ECC boundary discovery with spurious observations | [51546674912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546674912) | success | 2026-12-24T08:34:46Z |
| ECC affine segment distortion audit | [51546535357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546535357) | success | 2026-12-24T08:34:01Z |
| ECC full-window consensus independent holdout | [51546535345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51546535345) | success | 2026-12-24T08:34:02Z |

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

- JSON parse run=51547523633 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51547523633 name=ecc-source-seven-piece-visualization-51547523633
- JSON parse run=51547509657 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51547509657 name=ecc-source-seven-piece-visualization-51547509657
- JSON parse run=51547248180 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51547248180 name=ecc-source-seven-piece-visualization-51547248180
- JSON parse run=51547242450 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51547242450 name=ecc-source-seven-piece-visualization-51547242450
- JSON parse run=51546959312 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51546959312 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51546959312 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51546959312 name=ecc-seven-piece-quantization-robustness-51546959312
- JSON parse run=51546959312 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51546959312 name=ecc-source-seven-piece-visualization-51546959312
- JSON parse run=51546959312 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51546959312 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51546959312 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51546959312 name=ecc-trajectory-scale-audit-51546959312
- JSON parse run=51546952162 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51546952162 name=ecc-source-seven-piece-visualization-51546952162
- JSON parse run=51546872832 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51546872832 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51546872832 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51546872832 name=ecc-trajectory-scale-audit-51546872832
- JSON parse run=51546872832 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51546872832 name=ecc-source-seven-piece-visualization-51546872832
- JSON parse run=51546690891 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51546690891 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51546690891 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51546690891 name=ecc-seven-piece-quantization-robustness-51546690891
