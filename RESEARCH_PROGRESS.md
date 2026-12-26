# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 10:38 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**40**
- JSON 文件：**158**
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
| ECC math validation and experiments | [51935706133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706133) | queued | 2026-12-26T10:37:23Z |
| ECC affine segment distortion audit | [51935706058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706058) | queued | 2026-12-26T10:37:23Z |
| ECC boundary discovery with spurious observations | [51935706083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706083) | queued | 2026-12-26T10:37:23Z |
| ECC missing boundary observations audit | [51935706137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706137) | queued | 2026-12-26T10:37:23Z |
| ECC full-window consensus independent holdout | [51935706068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706068) | queued | 2026-12-26T10:37:23Z |
| ECC full-window boundary consensus audit | [51935706130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706130) | queued | 2026-12-26T10:37:23Z |
| ECC full-window boundary consensus audit | [51935700958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700958) | queued | 2026-12-26T10:37:20Z |
| ECC affine segment distortion audit | [51935700952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700952) | in_progress | 2026-12-26T10:37:27Z |
| ECC missing boundary observations audit | [51935700921](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700921) | in_progress | 2026-12-26T10:37:26Z |
| ECC boundary discovery with spurious observations | [51935700945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700945) | in_progress | 2026-12-26T10:37:28Z |
| ECC math validation and experiments | [51935700932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700932) | queued | 2026-12-26T10:37:20Z |
| ECC full-window consensus independent holdout | [51935701000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935701000) | in_progress | 2026-12-26T10:37:27Z |
| ECC full-window boundary consensus audit | [51935391428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391428) | success | 2026-12-26T10:35:21Z |
| ECC missing boundary observations audit | [51935391366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391366) | success | 2026-12-26T10:34:50Z |
| ECC math validation and experiments | [51935391371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391371) | in_progress | 2026-12-26T10:35:12Z |
| ECC full-window consensus independent holdout | [51935391384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391384) | success | 2026-12-26T10:35:16Z |
| ECC affine segment distortion audit | [51935391456](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391456) | success | 2026-12-26T10:35:16Z |
| ECC boundary discovery with spurious observations | [51935391411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391411) | success | 2026-12-26T10:35:08Z |
| ECC full-window boundary consensus audit | [51935387465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387465) | success | 2026-12-26T10:34:59Z |
| ECC affine segment distortion audit | [51935387501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387501) | success | 2026-12-26T10:34:46Z |
| ECC math validation and experiments | [51935387507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387507) | in_progress | 2026-12-26T10:34:45Z |
| ECC boundary discovery with spurious observations | [51935387567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387567) | success | 2026-12-26T10:34:45Z |
| ECC missing boundary observations audit | [51935387631](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387631) | success | 2026-12-26T10:34:45Z |
| ECC full-window consensus independent holdout | [51935387500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387500) | success | 2026-12-26T10:35:01Z |
| ECC full-window consensus independent holdout | [51935017997](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017997) | success | 2026-12-26T10:31:34Z |
| ECC affine segment distortion audit | [51935017942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017942) | success | 2026-12-26T10:31:20Z |
| ECC math validation and experiments | [51935018027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935018027) | in_progress | 2026-12-26T10:31:19Z |
| ECC boundary discovery with spurious observations | [51935017918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017918) | success | 2026-12-26T10:31:24Z |
| ECC missing boundary observations audit | [51935017875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017875) | success | 2026-12-26T10:31:30Z |
| ECC full-window boundary consensus audit | [51935017930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017930) | success | 2026-12-26T10:31:25Z |
| ECC affine segment distortion audit | [51934697024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934697024) | success | 2026-12-26T10:28:40Z |
| ECC full-window consensus independent holdout | [51934696977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934696977) | success | 2026-12-26T10:28:51Z |
| ECC missing boundary observations audit | [51934696982](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934696982) | success | 2026-12-26T10:28:34Z |
| ECC full-window boundary consensus audit | [51934697035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934697035) | success | 2026-12-26T10:28:37Z |
| ECC boundary discovery with spurious observations | [51934696973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934696973) | success | 2026-12-26T10:28:31Z |
| ECC math validation and experiments | [51934697018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934697018) | in_progress | 2026-12-26T10:37:07Z |
| ECC full-window consensus independent holdout | [51934678523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678523) | success | 2026-12-26T10:28:25Z |
| ECC boundary discovery with spurious observations | [51934678582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678582) | success | 2026-12-26T10:28:34Z |
| ECC math validation and experiments | [51934678540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678540) | in_progress | 2026-12-26T10:28:34Z |
| ECC affine segment distortion audit | [51934678557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678557) | success | 2026-12-26T10:28:19Z |
| ECC full-window boundary consensus audit | [51934678564](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678564) | success | 2026-12-26T10:28:20Z |
| ECC missing boundary observations audit | [51934678566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934678566) | success | 2026-12-26T10:28:18Z |
| ECC full-window boundary consensus audit | [51934675547](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675547) | success | 2026-12-26T10:28:14Z |
| ECC missing boundary observations audit | [51934675574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675574) | success | 2026-12-26T10:28:19Z |
| ECC full-window consensus independent holdout | [51934675559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675559) | success | 2026-12-26T10:28:29Z |
| ECC boundary discovery with spurious observations | [51934675613](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675613) | success | 2026-12-26T10:28:13Z |
| ECC affine segment distortion audit | [51934675566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675566) | success | 2026-12-26T10:28:18Z |
| ECC math validation and experiments | [51934675580](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934675580) | in_progress | 2026-12-26T10:37:26Z |
| ECC boundary discovery with spurious observations | [51927257158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257158) | success | 2026-12-26T09:19:27Z |
| ECC affine segment distortion audit | [51927257200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257200) | success | 2026-12-26T09:19:27Z |
| ECC missing boundary observations audit | [51927257266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257266) | success | 2026-12-26T09:19:25Z |
| ECC full-window consensus independent holdout | [51927257258](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257258) | success | 2026-12-26T09:19:31Z |
| ECC full-window boundary consensus audit | [51927257382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257382) | success | 2026-12-26T09:19:44Z |
| ECC math validation and experiments | [51927257155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51927257155) | success | 2026-12-26T09:31:38Z |
| ECC full-window boundary consensus audit | [51926588748](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588748) | success | 2026-12-26T09:13:36Z |
| ECC affine segment distortion audit | [51926589064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926589064) | success | 2026-12-26T09:13:25Z |
| ECC boundary discovery with spurious observations | [51926588775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588775) | success | 2026-12-26T09:13:28Z |
| ECC missing boundary observations audit | [51926588736](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51926588736) | success | 2026-12-26T09:13:16Z |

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

- JSON parse run=51935391371 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51935391371 name=ecc-source-seven-piece-visualization-51935391371
- JSON parse run=51935387507 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51935387507 name=ecc-source-seven-piece-visualization-51935387507
- JSON parse run=51935018027 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51935018027 name=ecc-source-seven-piece-visualization-51935018027
- JSON parse run=51934697018 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51934697018 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51934697018 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51934697018 name=ecc-seven-piece-quantization-robustness-51934697018
- JSON parse run=51934697018 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51934697018 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51934697018 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51934697018 name=ecc-trajectory-scale-audit-51934697018
- JSON parse run=51934697018 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51934697018 name=ecc-source-seven-piece-visualization-51934697018
- JSON parse run=51934678540 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51934678540 name=ecc-source-seven-piece-visualization-51934678540
- JSON parse run=51934678540 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51934678540 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51934678540 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51934678540 name=ecc-trajectory-scale-audit-51934678540
- JSON parse run=51934675580 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51934675580 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51934675580 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51934675580 name=ecc-trajectory-scale-audit-51934675580
- JSON parse run=51934675580 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51934675580 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51934675580 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51934675580 name=ecc-seven-piece-quantization-robustness-51934675580
