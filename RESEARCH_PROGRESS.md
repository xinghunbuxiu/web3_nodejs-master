# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 14:41 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**47**
- JSON 文件：**180**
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
| ECC boundary discovery with spurious observations | [51356919929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919929) | success | 2026-12-23T14:34:27Z |
| ECC full-window consensus independent holdout | [51356919970](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919970) | success | 2026-12-23T14:35:00Z |
| ECC missing boundary observations audit | [51356919886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919886) | success | 2026-12-23T14:34:51Z |
| ECC full-window boundary consensus audit | [51356919907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919907) | success | 2026-12-23T14:34:35Z |
| ECC affine segment distortion audit | [51356919919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919919) | success | 2026-12-23T14:34:37Z |
| ECC math validation and experiments | [51356919894](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356919894) | in_progress | 2026-12-23T14:36:40Z |
| ECC boundary discovery with spurious observations | [51356909234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356909234) | success | 2026-12-23T14:33:12Z |
| ECC affine segment distortion audit | [51356908839](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356908839) | success | 2026-12-23T14:33:31Z |
| ECC full-window consensus independent holdout | [51356908829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356908829) | success | 2026-12-23T14:34:00Z |
| ECC missing boundary observations audit | [51356908857](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356908857) | success | 2026-12-23T14:34:09Z |
| ECC full-window boundary consensus audit | [51356908903](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356908903) | success | 2026-12-23T14:34:17Z |
| ECC math validation and experiments | [51356908891](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356908891) | in_progress | 2026-12-23T14:35:55Z |
| ECC missing boundary observations audit | [51356780976](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356780976) | success | 2026-12-23T14:32:11Z |
| ECC full-window consensus independent holdout | [51356780786](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356780786) | success | 2026-12-23T14:32:05Z |
| ECC boundary discovery with spurious observations | [51356780932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356780932) | success | 2026-12-23T14:32:48Z |
| ECC affine segment distortion audit | [51356781043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356781043) | success | 2026-12-23T14:33:11Z |
| ECC full-window boundary consensus audit | [51356780879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356780879) | success | 2026-12-23T14:33:10Z |
| ECC math validation and experiments | [51356780943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51356780943) | in_progress | 2026-12-23T14:35:32Z |
| ECC missing boundary observations audit | [51354941568](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941568) | success | 2026-12-23T14:26:07Z |
| ECC full-window boundary consensus audit | [51354941623](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941623) | success | 2026-12-23T14:26:20Z |
| ECC full-window consensus independent holdout | [51354941658](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941658) | success | 2026-12-23T14:26:19Z |
| ECC affine segment distortion audit | [51354941377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941377) | success | 2026-12-23T14:25:38Z |
| ECC boundary discovery with spurious observations | [51354941458](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941458) | success | 2026-12-23T14:26:13Z |
| ECC math validation and experiments | [51354941476](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354941476) | in_progress | 2026-12-23T14:39:35Z |
| ECC math validation and experiments | [51354870036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354870036) | in_progress | 2026-12-23T14:31:21Z |
| ECC full-window consensus independent holdout | [51354870075](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354870075) | success | 2026-12-23T14:24:54Z |
| ECC boundary discovery with spurious observations | [51354870094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354870094) | success | 2026-12-23T14:25:00Z |
| ECC full-window boundary consensus audit | [51354869890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354869890) | success | 2026-12-23T14:25:09Z |
| ECC affine segment distortion audit | [51354870005](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354870005) | success | 2026-12-23T14:25:14Z |
| ECC missing boundary observations audit | [51354869952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354869952) | success | 2026-12-23T14:25:25Z |
| ECC math validation and experiments | [51354862362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862362) | in_progress | 2026-12-23T14:30:36Z |
| ECC missing boundary observations audit | [51354862252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862252) | success | 2026-12-23T14:23:59Z |
| ECC boundary discovery with spurious observations | [51354862283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862283) | success | 2026-12-23T14:24:21Z |
| ECC full-window boundary consensus audit | [51354862158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862158) | success | 2026-12-23T14:24:21Z |
| ECC full-window consensus independent holdout | [51354862230](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862230) | success | 2026-12-23T14:24:38Z |
| ECC affine segment distortion audit | [51354862240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354862240) | success | 2026-12-23T14:23:39Z |
| ECC math validation and experiments | [51354232431](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232431) | in_progress | 2026-12-23T14:29:55Z |
| ECC full-window boundary consensus audit | [51354232357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232357) | success | 2026-12-23T14:22:24Z |
| ECC full-window consensus independent holdout | [51354232267](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232267) | success | 2026-12-23T14:22:50Z |
| ECC boundary discovery with spurious observations | [51354232255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232255) | success | 2026-12-23T14:22:43Z |
| ECC affine segment distortion audit | [51354232213](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232213) | success | 2026-12-23T14:21:56Z |
| ECC missing boundary observations audit | [51354232388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354232388) | success | 2026-12-23T14:23:35Z |
| ECC math validation and experiments | [51354154877](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154877) | in_progress | 2026-12-23T14:29:36Z |
| ECC affine segment distortion audit | [51354154784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154784) | success | 2026-12-23T14:21:45Z |
| ECC full-window boundary consensus audit | [51354154839](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154839) | success | 2026-12-23T14:22:03Z |
| ECC boundary discovery with spurious observations | [51354154747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154747) | success | 2026-12-23T14:22:31Z |
| ECC full-window consensus independent holdout | [51354154753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154753) | success | 2026-12-23T14:22:48Z |
| ECC missing boundary observations audit | [51354154821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354154821) | success | 2026-12-23T14:23:32Z |
| ECC full-window consensus independent holdout | [51354144492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144492) | success | 2026-12-23T14:22:02Z |
| ECC boundary discovery with spurious observations | [51354144814](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144814) | success | 2026-12-23T14:22:29Z |
| ECC missing boundary observations audit | [51354144416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144416) | success | 2026-12-23T14:22:50Z |
| ECC affine segment distortion audit | [51354144491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144491) | success | 2026-12-23T14:20:53Z |
| ECC full-window boundary consensus audit | [51354144756](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144756) | success | 2026-12-23T14:21:03Z |
| ECC math validation and experiments | [51354144447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354144447) | success | 2026-12-23T14:38:48Z |
| ECC affine segment distortion audit | [51354054739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51354054739) | success | 2026-12-23T14:19:44Z |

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

- JSON parse run=51356919894 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51356919894 name=ecc-source-seven-piece-visualization-51356919894
- JSON parse run=51356908891 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51356908891 name=ecc-source-seven-piece-visualization-51356908891
- JSON parse run=51356780943 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51356780943 name=ecc-source-seven-piece-visualization-51356780943
- JSON parse run=51354941476 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51354941476 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51354941476 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51354941476 name=ecc-seven-piece-quantization-robustness-51354941476
- JSON parse run=51354941476 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51354941476 name=ecc-source-seven-piece-visualization-51354941476
- JSON parse run=51354941476 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51354941476 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51354941476 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51354941476 name=ecc-trajectory-scale-audit-51354941476
- JSON parse run=51354870036 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51354870036 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51354870036 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51354870036 name=ecc-trajectory-scale-audit-51354870036
- JSON parse run=51354870036 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51354870036 name=ecc-source-seven-piece-visualization-51354870036
- JSON parse run=51354862362 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51354862362 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51354862362 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51354862362 name=ecc-seven-piece-quantization-robustness-51354862362
- JSON parse run=51354862362 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51354862362 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51354862362 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51354862362 name=ecc-trajectory-scale-audit-51354862362
