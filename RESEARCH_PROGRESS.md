# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 09:50 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**50**
- JSON 文件：**291**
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
| ECC boundary discovery with spurious observations | [51764265677](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265677) | success | 2026-12-25T09:38:35Z |
| ECC affine segment distortion audit | [51764265652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265652) | success | 2026-12-25T09:38:37Z |
| ECC math validation and experiments | [51764265735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265735) | queued | 2026-12-25T09:48:49Z |
| ECC full-window boundary consensus audit | [51764265650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265650) | success | 2026-12-25T09:38:28Z |
| ECC missing boundary observations audit | [51764265679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265679) | success | 2026-12-25T09:38:20Z |
| ECC full-window consensus independent holdout | [51764265636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265636) | success | 2026-12-25T09:38:28Z |
| ECC full-window boundary consensus audit | [51764229245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229245) | success | 2026-12-25T09:37:57Z |
| ECC boundary discovery with spurious observations | [51764229268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229268) | success | 2026-12-25T09:38:00Z |
| ECC affine segment distortion audit | [51764229276](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229276) | success | 2026-12-25T09:38:11Z |
| ECC full-window consensus independent holdout | [51764229233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229233) | success | 2026-12-25T09:38:22Z |
| ECC missing boundary observations audit | [51764229238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229238) | success | 2026-12-25T09:38:14Z |
| ECC math validation and experiments | [51764229331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229331) | in_progress | 2026-12-25T09:48:45Z |
| ECC missing boundary observations audit | [51764224349](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224349) | success | 2026-12-25T09:37:53Z |
| ECC boundary discovery with spurious observations | [51764224369](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224369) | success | 2026-12-25T09:37:57Z |
| ECC affine segment distortion audit | [51764224381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224381) | success | 2026-12-25T09:37:56Z |
| ECC full-window boundary consensus audit | [51764224313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224313) | success | 2026-12-25T09:37:57Z |
| ECC full-window consensus independent holdout | [51764224392](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224392) | success | 2026-12-25T09:38:02Z |
| ECC math validation and experiments | [51764224345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224345) | in_progress | 2026-12-25T09:48:33Z |
| ECC missing boundary observations audit | [51763423643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423643) | success | 2026-12-25T09:31:51Z |
| ECC boundary discovery with spurious observations | [51763423735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423735) | success | 2026-12-25T09:31:52Z |
| ECC affine segment distortion audit | [51763423681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423681) | success | 2026-12-25T09:31:54Z |
| ECC full-window boundary consensus audit | [51763423796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423796) | success | 2026-12-25T09:32:01Z |
| ECC full-window consensus independent holdout | [51763423708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423708) | success | 2026-12-25T09:32:00Z |
| ECC math validation and experiments | [51763423727](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423727) | failure | 2026-12-25T09:47:15Z |
| ECC affine segment distortion audit | [51763382469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382469) | success | 2026-12-25T09:31:31Z |
| ECC full-window boundary consensus audit | [51763382492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382492) | success | 2026-12-25T09:31:22Z |
| ECC missing boundary observations audit | [51763382380](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382380) | success | 2026-12-25T09:31:24Z |
| ECC full-window consensus independent holdout | [51763382377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382377) | success | 2026-12-25T09:31:25Z |
| ECC math validation and experiments | [51763382391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382391) | success | 2026-12-25T09:45:22Z |
| ECC boundary discovery with spurious observations | [51763382314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763382314) | success | 2026-12-25T09:31:24Z |
| ECC missing boundary observations audit | [51763378310](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378310) | success | 2026-12-25T09:31:16Z |
| ECC full-window boundary consensus audit | [51763378300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378300) | success | 2026-12-25T09:31:16Z |
| ECC affine segment distortion audit | [51763378401](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378401) | success | 2026-12-25T09:31:16Z |
| ECC boundary discovery with spurious observations | [51763378307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378307) | success | 2026-12-25T09:31:34Z |
| ECC full-window consensus independent holdout | [51763378309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378309) | success | 2026-12-25T09:31:34Z |
| ECC math validation and experiments | [51763378298](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763378298) | failure | 2026-12-25T09:46:00Z |
| ECC full-window consensus independent holdout | [51761539329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539329) | success | 2026-12-25T09:17:09Z |
| ECC missing boundary observations audit | [51761539377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539377) | success | 2026-12-25T09:17:05Z |
| ECC boundary discovery with spurious observations | [51761539289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539289) | success | 2026-12-25T09:17:07Z |
| ECC full-window boundary consensus audit | [51761539309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539309) | success | 2026-12-25T09:17:18Z |
| ECC affine segment distortion audit | [51761539376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539376) | success | 2026-12-25T09:17:18Z |
| ECC math validation and experiments | [51761539371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761539371) | success | 2026-12-25T09:25:52Z |
| ECC missing boundary observations audit | [51761514766](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514766) | success | 2026-12-25T09:16:50Z |
| ECC full-window boundary consensus audit | [51761514775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514775) | success | 2026-12-25T09:16:48Z |
| ECC affine segment distortion audit | [51761514794](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514794) | success | 2026-12-25T09:17:11Z |
| ECC full-window consensus independent holdout | [51761514809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514809) | success | 2026-12-25T09:17:13Z |
| ECC boundary discovery with spurious observations | [51761514770](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514770) | success | 2026-12-25T09:17:17Z |
| ECC math validation and experiments | [51761514772](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761514772) | success | 2026-12-25T09:30:43Z |
| ECC affine segment distortion audit | [51761510263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510263) | success | 2026-12-25T09:16:45Z |
| ECC missing boundary observations audit | [51761510301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510301) | success | 2026-12-25T09:16:46Z |
| ECC boundary discovery with spurious observations | [51761510326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510326) | success | 2026-12-25T09:16:48Z |
| ECC full-window boundary consensus audit | [51761510224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510224) | success | 2026-12-25T09:16:50Z |
| ECC full-window consensus independent holdout | [51761510360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510360) | success | 2026-12-25T09:17:00Z |
| ECC math validation and experiments | [51761510250](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51761510250) | failure | 2026-12-25T09:31:47Z |
| ECC boundary discovery with spurious observations | [51759889919](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889919) | success | 2026-12-25T09:04:36Z |
| ECC affine segment distortion audit | [51759889914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51759889914) | success | 2026-12-25T09:04:41Z |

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

- JSON parse run=51764265735 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51764265735 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51764265735 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51764265735 name=ecc-seven-piece-quantization-robustness-51764265735
- JSON parse run=51764265735 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51764265735 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51764265735 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51764265735 name=ecc-trajectory-scale-audit-51764265735
- JSON parse run=51764265735 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51764265735 name=ecc-source-seven-piece-visualization-51764265735
- JSON parse run=51764229331 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51764229331 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51764229331 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51764229331 name=ecc-trajectory-scale-audit-51764229331
- JSON parse run=51764229331 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51764229331 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51764229331 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51764229331 name=ecc-seven-piece-quantization-robustness-51764229331
- JSON parse run=51764229331 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51764229331 name=ecc-source-seven-piece-visualization-51764229331
- JSON parse run=51764224345 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51764224345 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51764224345 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51764224345 name=ecc-seven-piece-quantization-robustness-51764224345
- JSON parse run=51764224345 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51764224345 name=ecc-source-seven-piece-visualization-51764224345
- JSON parse run=51764224345 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51764224345 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51764224345 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51764224345 name=ecc-trajectory-scale-audit-51764224345
