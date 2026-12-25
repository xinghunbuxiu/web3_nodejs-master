# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 10:44 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**53**
- 成功运行：**44**
- JSON 文件：**221**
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
| ECC full-window consensus independent holdout | [51770890374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890374) | success | 2026-12-25T10:32:36Z |
| ECC affine segment distortion audit | [51770890421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890421) | success | 2026-12-25T10:32:50Z |
| ECC full-window boundary consensus audit | [51770890370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890370) | success | 2026-12-25T10:32:45Z |
| ECC missing boundary observations audit | [51770890381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890381) | success | 2026-12-25T10:33:25Z |
| ECC boundary discovery with spurious observations | [51770890397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890397) | success | 2026-12-25T10:32:51Z |
| ECC math validation and experiments | [51770890348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770890348) | in_progress | 2026-12-25T10:35:11Z |
| ECC full-window boundary consensus audit | [51770885004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770885004) | success | 2026-12-25T10:32:15Z |
| ECC full-window consensus independent holdout | [51770884987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770884987) | success | 2026-12-25T10:32:13Z |
| ECC affine segment distortion audit | [51770885064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770885064) | success | 2026-12-25T10:32:44Z |
| ECC missing boundary observations audit | [51770885006](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770885006) | success | 2026-12-25T10:32:45Z |
| ECC boundary discovery with spurious observations | [51770885041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770885041) | success | 2026-12-25T10:32:46Z |
| ECC math validation and experiments | [51770885069](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770885069) | in_progress | 2026-12-25T10:42:47Z |
| ECC full-window consensus independent holdout | [51770869021](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770869021) | success | 2026-12-25T10:32:11Z |
| ECC affine segment distortion audit | [51770868984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770868984) | success | 2026-12-25T10:32:12Z |
| ECC full-window boundary consensus audit | [51770869028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770869028) | success | 2026-12-25T10:32:05Z |
| ECC boundary discovery with spurious observations | [51770868929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770868929) | success | 2026-12-25T10:32:39Z |
| ECC missing boundary observations audit | [51770868987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770868987) | success | 2026-12-25T10:32:25Z |
| ECC math validation and experiments | [51770868975](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770868975) | in_progress | 2026-12-25T10:34:24Z |
| ECC boundary discovery with spurious observations | [51770819620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819620) | success | 2026-12-25T10:31:53Z |
| ECC full-window boundary consensus audit | [51770819669](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819669) | success | 2026-12-25T10:32:11Z |
| ECC missing boundary observations audit | [51770819662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819662) | success | 2026-12-25T10:32:14Z |
| ECC affine segment distortion audit | [51770819694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819694) | success | 2026-12-25T10:31:40Z |
| ECC full-window consensus independent holdout | [51770819710](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819710) | success | 2026-12-25T10:32:20Z |
| ECC math validation and experiments | [51770819741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770819741) | in_progress | 2026-12-25T10:34:02Z |
| ECC boundary discovery with spurious observations | [51770812904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812904) | success | 2026-12-25T10:31:40Z |
| ECC missing boundary observations audit | [51770812882](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812882) | success | 2026-12-25T10:31:45Z |
| ECC affine segment distortion audit | [51770812934](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812934) | success | 2026-12-25T10:31:45Z |
| ECC full-window boundary consensus audit | [51770812955](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812955) | success | 2026-12-25T10:31:58Z |
| ECC full-window consensus independent holdout | [51770812960](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812960) | success | 2026-12-25T10:31:58Z |
| ECC math validation and experiments | [51770812888](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770812888) | in_progress | 2026-12-25T10:33:34Z |
| ECC missing boundary observations audit | [51770808272](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808272) | success | 2026-12-25T10:30:59Z |
| ECC full-window boundary consensus audit | [51770808191](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808191) | success | 2026-12-25T10:31:52Z |
| ECC boundary discovery with spurious observations | [51770808246](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808246) | success | 2026-12-25T10:31:26Z |
| ECC affine segment distortion audit | [51770808188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808188) | success | 2026-12-25T10:31:25Z |
| ECC full-window consensus independent holdout | [51770808214](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808214) | success | 2026-12-25T10:31:43Z |
| ECC math validation and experiments | [51770808185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770808185) | in_progress | 2026-12-25T10:33:05Z |
| ECC affine segment distortion audit | [51770802387](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802387) | success | 2026-12-25T10:31:02Z |
| ECC boundary discovery with spurious observations | [51770802355](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802355) | success | 2026-12-25T10:31:04Z |
| ECC full-window boundary consensus audit | [51770802360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802360) | success | 2026-12-25T10:31:19Z |
| ECC full-window consensus independent holdout | [51770802361](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802361) | success | 2026-12-25T10:31:09Z |
| ECC missing boundary observations audit | [51770802304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802304) | success | 2026-12-25T10:31:04Z |
| ECC math validation and experiments | [51770802248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770802248) | in_progress | 2026-12-25T10:32:59Z |
| ECC full-window consensus independent holdout | [51770727196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727196) | success | 2026-12-25T10:30:42Z |
| ECC affine segment distortion audit | [51770727233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727233) | success | 2026-12-25T10:30:23Z |
| ECC boundary discovery with spurious observations | [51770727203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727203) | success | 2026-12-25T10:30:22Z |
| ECC full-window boundary consensus audit | [51770727242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727242) | success | 2026-12-25T10:30:23Z |
| ECC missing boundary observations audit | [51770727361](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727361) | success | 2026-12-25T10:30:30Z |
| ECC math validation and experiments | [51770727193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770727193) | in_progress | 2026-12-25T10:30:46Z |
| ECC math validation and experiments | [51770715831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770715831) | in_progress | 2026-12-25T10:30:14Z |
| ECC boundary discovery with spurious observations | [51770715694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770715694) | success | 2026-12-25T10:30:10Z |
| ECC missing boundary observations audit | [51770715673](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770715673) | success | 2026-12-25T10:30:07Z |
| ECC affine segment distortion audit | [51770715735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770715735) | success | 2026-12-25T10:30:09Z |
| ECC full-window boundary consensus audit | [51770715745](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51770715745) | success | 2026-12-25T10:30:04Z |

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

- JSON parse run=51770890348 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51770890348 name=ecc-source-seven-piece-visualization-51770890348
- JSON parse run=51770885069 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51770885069 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51770885069 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51770885069 name=ecc-seven-piece-quantization-robustness-51770885069
- JSON parse run=51770885069 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51770885069 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51770885069 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51770885069 name=ecc-trajectory-scale-audit-51770885069
- JSON parse run=51770885069 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51770885069 name=ecc-source-seven-piece-visualization-51770885069
- JSON parse run=51770868975 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51770868975 name=ecc-source-seven-piece-visualization-51770868975
- JSON parse run=51770868975 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51770868975 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51770868975 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51770868975 name=ecc-trajectory-scale-audit-51770868975
- JSON parse run=51770819741 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51770819741 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51770819741 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51770819741 name=ecc-trajectory-scale-audit-51770819741
- JSON parse run=51770819741 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51770819741 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51770819741 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51770819741 name=ecc-seven-piece-quantization-robustness-51770819741
- JSON parse run=51770819741 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51770819741 name=ecc-source-seven-piece-visualization-51770819741
- JSON parse run=51770812888 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51770812888 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
