# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 06:34 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**47**
- JSON 文件：**161**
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
| ECC boundary discovery with spurious observations | [51739958330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958330) | success | 2026-12-25T06:31:05Z |
| ECC affine segment distortion audit | [51739958323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958323) | success | 2026-12-25T06:31:06Z |
| ECC missing boundary observations audit | [51739958290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958290) | success | 2026-12-25T06:31:09Z |
| ECC full-window consensus independent holdout | [51739958307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958307) | success | 2026-12-25T06:31:25Z |
| ECC full-window boundary consensus audit | [51739958466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958466) | success | 2026-12-25T06:31:27Z |
| EXP-139 Ordered trajectory test | [51739958423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958423) | success | 2026-12-25T06:31:38Z |
| ECC math validation and experiments | [51739958461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958461) | in_progress | 2026-12-25T06:32:15Z |
| ECC full-window consensus independent holdout | [51739952865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952865) | success | 2026-12-25T06:31:01Z |
| ECC boundary discovery with spurious observations | [51739952721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952721) | success | 2026-12-25T06:30:49Z |
| ECC full-window boundary consensus audit | [51739952818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952818) | success | 2026-12-25T06:30:51Z |
| ECC affine segment distortion audit | [51739952741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952741) | success | 2026-12-25T06:30:51Z |
| ECC missing boundary observations audit | [51739952723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952723) | success | 2026-12-25T06:30:49Z |
| ECC math validation and experiments | [51739952946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952946) | in_progress | 2026-12-25T06:31:43Z |
| ECC missing boundary observations audit | [51739625560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625560) | success | 2026-12-25T06:28:26Z |
| ECC affine segment distortion audit | [51739625589](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625589) | success | 2026-12-25T06:28:28Z |
| ECC boundary discovery with spurious observations | [51739625548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625548) | success | 2026-12-25T06:28:51Z |
| ECC math validation and experiments | [51739625563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625563) | in_progress | 2026-12-25T06:28:52Z |
| ECC full-window boundary consensus audit | [51739625575](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625575) | success | 2026-12-25T06:28:45Z |
| ECC full-window consensus independent holdout | [51739625538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739625538) | success | 2026-12-25T06:28:35Z |
| ECC missing boundary observations audit | [51739604348](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739604348) | success | 2026-12-25T06:28:10Z |
| ECC full-window boundary consensus audit | [51739603909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603909) | success | 2026-12-25T06:28:09Z |
| ECC boundary discovery with spurious observations | [51739603947](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603947) | success | 2026-12-25T06:28:06Z |
| ECC affine segment distortion audit | [51739603961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603961) | success | 2026-12-25T06:28:04Z |
| ECC full-window consensus independent holdout | [51739603966](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603966) | success | 2026-12-25T06:28:17Z |
| ECC math validation and experiments | [51739603990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739603990) | in_progress | 2026-12-25T06:28:46Z |
| ECC missing boundary observations audit | [51738913627](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913627) | success | 2026-12-25T06:22:54Z |
| ECC boundary discovery with spurious observations | [51738913650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913650) | success | 2026-12-25T06:22:51Z |
| ECC full-window consensus independent holdout | [51738913648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913648) | success | 2026-12-25T06:23:07Z |
| ECC full-window boundary consensus audit | [51738913614](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913614) | success | 2026-12-25T06:23:08Z |
| ECC affine segment distortion audit | [51738913651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913651) | success | 2026-12-25T06:23:23Z |
| ECC math validation and experiments | [51738913666](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738913666) | in_progress | 2026-12-25T06:32:17Z |
| ECC full-window boundary consensus audit | [51738904986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738904986) | success | 2026-12-25T06:22:54Z |
| ECC boundary discovery with spurious observations | [51738904927](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738904927) | success | 2026-12-25T06:22:50Z |
| ECC missing boundary observations audit | [51738905079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738905079) | success | 2026-12-25T06:22:46Z |
| ECC full-window consensus independent holdout | [51738905047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738905047) | success | 2026-12-25T06:23:02Z |
| ECC math validation and experiments | [51738904957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738904957) | in_progress | 2026-12-25T06:23:20Z |
| ECC affine segment distortion audit | [51738904995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738904995) | success | 2026-12-25T06:23:10Z |
| ECC full-window boundary consensus audit | [51738816004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816004) | success | 2026-12-25T06:22:10Z |
| ECC affine segment distortion audit | [51738816099](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816099) | success | 2026-12-25T06:22:12Z |
| ECC boundary discovery with spurious observations | [51738816013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816013) | success | 2026-12-25T06:22:33Z |
| ECC missing boundary observations audit | [51738816003](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816003) | success | 2026-12-25T06:22:23Z |
| ECC math validation and experiments | [51738816109](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816109) | in_progress | 2026-12-25T06:23:11Z |
| ECC full-window consensus independent holdout | [51738816029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738816029) | success | 2026-12-25T06:22:25Z |
| ECC full-window boundary consensus audit | [51738806573](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806573) | success | 2026-12-25T06:21:59Z |
| ECC boundary discovery with spurious observations | [51738806495](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806495) | success | 2026-12-25T06:22:00Z |
| ECC missing boundary observations audit | [51738806537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806537) | success | 2026-12-25T06:22:01Z |
| ECC affine segment distortion audit | [51738806510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806510) | success | 2026-12-25T06:22:03Z |
| ECC full-window consensus independent holdout | [51738806540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806540) | success | 2026-12-25T06:22:24Z |
| ECC math validation and experiments | [51738806600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738806600) | in_progress | 2026-12-25T06:22:21Z |
| ECC boundary discovery with spurious observations | [51738726796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726796) | success | 2026-12-25T06:21:38Z |
| ECC full-window boundary consensus audit | [51738726831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726831) | success | 2026-12-25T06:21:31Z |
| ECC affine segment distortion audit | [51738726790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726790) | success | 2026-12-25T06:21:52Z |
| ECC math validation and experiments | [51738726782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726782) | in_progress | 2026-12-25T06:21:49Z |
| ECC full-window consensus independent holdout | [51738726780](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726780) | success | 2026-12-25T06:21:50Z |
| ECC missing boundary observations audit | [51738726792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738726792) | success | 2026-12-25T06:21:44Z |
| ECC full-window consensus independent holdout | [51738708738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51738708738) | success | 2026-12-25T06:21:30Z |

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

- JSON parse run=51739958461 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51739958461 name=ecc-source-seven-piece-visualization-51739958461
- JSON parse run=51739952946 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51739952946 name=ecc-source-seven-piece-visualization-51739952946
- JSON parse run=51739625563 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51739625563 name=ecc-source-seven-piece-visualization-51739625563
- JSON parse run=51739603990 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51739603990 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51739603990 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51739603990 name=ecc-trajectory-scale-audit-51739603990
- JSON parse run=51739603990 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51739603990 name=ecc-source-seven-piece-visualization-51739603990
- JSON parse run=51738913666 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51738913666 name=ecc-source-seven-piece-visualization-51738913666
- JSON parse run=51738913666 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51738913666 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51738913666 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51738913666 name=ecc-seven-piece-quantization-robustness-51738913666
- JSON parse run=51738913666 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51738913666 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51738913666 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51738913666 name=ecc-trajectory-scale-audit-51738913666
- JSON parse run=51738904957 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51738904957 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51738904957 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51738904957 name=ecc-seven-piece-quantization-robustness-51738904957
- JSON parse run=51738904957 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51738904957 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51738904957 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51738904957 name=ecc-trajectory-scale-audit-51738904957
