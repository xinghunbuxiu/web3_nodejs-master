# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 03:38 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**43**
- JSON 文件：**206**
- 原始记录：**41481**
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
| ECC boundary discovery with spurious observations | [50964555690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555690) | queued | 2026-12-22T03:36:15Z |
| ECC math validation and experiments | [50964555693](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555693) | queued | 2026-12-22T03:36:15Z |
| ECC affine segment distortion audit | [50964555716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555716) | queued | 2026-12-22T03:36:15Z |
| ECC full-window boundary consensus audit | [50964555617](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555617) | queued | 2026-12-22T03:36:15Z |
| ECC full-window consensus independent holdout | [50964555591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555591) | in_progress | 2026-12-22T03:36:21Z |
| ECC missing boundary observations audit | [50964555646](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964555646) | queued | 2026-12-22T03:36:15Z |
| ECC full-window consensus independent holdout | [50964529576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529576) | queued | 2026-12-22T03:36:05Z |
| ECC math validation and experiments | [50964529855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529855) | queued | 2026-12-22T03:36:05Z |
| ECC full-window boundary consensus audit | [50964529640](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529640) | in_progress | 2026-12-22T03:36:12Z |
| ECC boundary discovery with spurious observations | [50964529828](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529828) | in_progress | 2026-12-22T03:36:12Z |
| ECC affine segment distortion audit | [50964529610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529610) | success | 2026-12-22T03:36:23Z |
| ECC missing boundary observations audit | [50964529733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50964529733) | in_progress | 2026-12-22T03:36:13Z |
| ECC full-window boundary consensus audit | [50963266220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266220) | success | 2026-12-22T03:27:55Z |
| ECC affine segment distortion audit | [50963266305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266305) | success | 2026-12-22T03:27:58Z |
| ECC boundary discovery with spurious observations | [50963266261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266261) | success | 2026-12-22T03:27:58Z |
| ECC missing boundary observations audit | [50963266225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266225) | success | 2026-12-22T03:28:00Z |
| ECC full-window consensus independent holdout | [50963266234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266234) | success | 2026-12-22T03:28:07Z |
| ECC math validation and experiments | [50963266309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50963266309) | in_progress | 2026-12-22T03:36:21Z |
| ECC boundary discovery with spurious observations | [50962905072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962905072) | success | 2026-12-22T03:25:37Z |
| ECC missing boundary observations audit | [50962904965](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904965) | success | 2026-12-22T03:25:45Z |
| ECC affine segment distortion audit | [50962904979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904979) | success | 2026-12-22T03:25:36Z |
| ECC math validation and experiments | [50962904845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904845) | in_progress | 2026-12-22T03:25:35Z |
| ECC full-window consensus independent holdout | [50962904867](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904867) | success | 2026-12-22T03:25:36Z |
| ECC full-window boundary consensus audit | [50962904952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962904952) | success | 2026-12-22T03:25:36Z |
| ECC boundary discovery with spurious observations | [50962665454](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665454) | success | 2026-12-22T03:24:06Z |
| ECC missing boundary observations audit | [50962665514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665514) | success | 2026-12-22T03:24:10Z |
| ECC full-window boundary consensus audit | [50962665477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665477) | success | 2026-12-22T03:24:12Z |
| ECC full-window consensus independent holdout | [50962665520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665520) | success | 2026-12-22T03:24:15Z |
| ECC affine segment distortion audit | [50962665461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665461) | success | 2026-12-22T03:23:57Z |
| ECC math validation and experiments | [50962665525](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962665525) | success | 2026-12-22T03:34:05Z |
| ECC boundary discovery with spurious observations | [50962652466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652466) | success | 2026-12-22T03:23:52Z |
| ECC math validation and experiments | [50962652670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652670) | in_progress | 2026-12-22T03:23:53Z |
| ECC affine segment distortion audit | [50962652583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652583) | success | 2026-12-22T03:23:55Z |
| ECC full-window boundary consensus audit | [50962652530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652530) | success | 2026-12-22T03:23:57Z |
| ECC missing boundary observations audit | [50962652451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652451) | success | 2026-12-22T03:24:00Z |
| ECC full-window consensus independent holdout | [50962652515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962652515) | success | 2026-12-22T03:23:58Z |
| ECC math validation and experiments | [50962468422](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468422) | in_progress | 2026-12-22T03:22:29Z |
| ECC affine segment distortion audit | [50962468388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468388) | success | 2026-12-22T03:22:40Z |
| ECC full-window boundary consensus audit | [50962468423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468423) | success | 2026-12-22T03:22:45Z |
| ECC boundary discovery with spurious observations | [50962468481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468481) | success | 2026-12-22T03:22:44Z |
| ECC full-window consensus independent holdout | [50962468569](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468569) | success | 2026-12-22T03:23:06Z |
| ECC missing boundary observations audit | [50962468517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50962468517) | success | 2026-12-22T03:22:59Z |
| ECC full-window boundary consensus audit | [50960377477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377477) | success | 2026-12-22T03:09:43Z |
| ECC missing boundary observations audit | [50960377395](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377395) | success | 2026-12-22T03:09:18Z |
| ECC boundary discovery with spurious observations | [50960377255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377255) | success | 2026-12-22T03:09:20Z |
| ECC affine segment distortion audit | [50960377307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377307) | success | 2026-12-22T03:09:22Z |
| ECC full-window consensus independent holdout | [50960377249](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377249) | success | 2026-12-22T03:09:42Z |
| ECC math validation and experiments | [50960377283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960377283) | failure | 2026-12-22T03:20:20Z |
| ECC affine segment distortion audit | [50960363907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363907) | success | 2026-12-22T03:08:57Z |
| ECC missing boundary observations audit | [50960363913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363913) | success | 2026-12-22T03:09:09Z |
| ECC boundary discovery with spurious observations | [50960363821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363821) | success | 2026-12-22T03:09:07Z |
| ECC full-window boundary consensus audit | [50960363856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363856) | success | 2026-12-22T03:09:26Z |
| ECC full-window consensus independent holdout | [50960363837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363837) | success | 2026-12-22T03:09:27Z |
| ECC math validation and experiments | [50960363850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363850) | success | 2026-12-22T03:25:38Z |
| ECC affine segment distortion audit | [50960347511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347511) | success | 2026-12-22T03:08:48Z |
| ECC boundary discovery with spurious observations | [50960347471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347471) | success | 2026-12-22T03:08:49Z |
| ECC full-window boundary consensus audit | [50960347473](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347473) | success | 2026-12-22T03:08:56Z |
| ECC full-window consensus independent holdout | [50960347419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347419) | success | 2026-12-22T03:09:06Z |
| ECC missing boundary observations audit | [50960347416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347416) | success | 2026-12-22T03:09:06Z |
| ECC math validation and experiments | [50960347493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347493) | failure | 2026-12-22T03:20:24Z |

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

- JSON parse run=50964529855 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50964529855 name=ecc-source-seven-piece-visualization-50964529855
- JSON parse run=50963266309 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50963266309 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50963266309 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50963266309 name=ecc-trajectory-scale-audit-50963266309
- JSON parse run=50963266309 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50963266309 name=ecc-source-seven-piece-visualization-50963266309
- JSON parse run=50963266309 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50963266309 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50963266309 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50963266309 name=ecc-seven-piece-quantization-robustness-50963266309
- JSON parse run=50962904845 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50962904845 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50962904845 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50962904845 name=ecc-trajectory-scale-audit-50962904845
- JSON parse run=50962904845 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50962904845 name=ecc-source-seven-piece-visualization-50962904845
- JSON parse run=50962665525 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=50962665525 name=ecc-source-seven-piece-visualization-50962665525
- JSON parse run=50962665525 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50962665525 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50962665525 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50962665525 name=ecc-seven-piece-quantization-robustness-50962665525
- JSON parse run=50962665525 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50962665525 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50962665525 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50962665525 name=ecc-trajectory-scale-audit-50962665525
- JSON parse run=50962652670 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50962652670 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
