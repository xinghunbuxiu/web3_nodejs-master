# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 10:39 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**320**
- 原始记录：**42769**
- 有效记录：**12552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 3260 | 71.6% | 1.00 |
| 4 | 3772 | 91.7% | 1.00 |
| 5 | 3052 | 96.9% | 1.00 |
| 6 | 2468 | 97.9% | 1.00 |

- 总体 Top-1：**89.0%**（11166/12552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（8833/9292）
- 错误排名中 score margin 为 0：**1239/1386**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**10000**
- 接受：**7130**；拒绝：**2870**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（7130/7130）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 2480 | 1610 | 100.0% |
| 4 | 3080 | 2420 | 100.0% |
| 5 | 2400 | 1770 | 100.0% |
| 6 | 2040 | 1330 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [52094143911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143911) | success | 2026-12-27T10:22:13Z |
| ECC boundary discovery with spurious observations | [52094143907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143907) | success | 2026-12-27T10:21:40Z |
| ECC missing boundary observations audit | [52094143902](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143902) | success | 2026-12-27T10:21:38Z |
| ECC affine segment distortion audit | [52094143931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143931) | success | 2026-12-27T10:22:00Z |
| ECC full-window boundary consensus audit | [52094143918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143918) | success | 2026-12-27T10:22:03Z |
| ECC math validation and experiments | [52094143901](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094143901) | in_progress | 2026-12-27T10:37:03Z |
| ECC full-window boundary consensus audit | [52094138712](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138712) | success | 2026-12-27T10:21:59Z |
| ECC affine segment distortion audit | [52094138725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138725) | success | 2026-12-27T10:21:56Z |
| ECC full-window consensus independent holdout | [52094138824](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138824) | success | 2026-12-27T10:21:54Z |
| ECC missing boundary observations audit | [52094138699](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138699) | success | 2026-12-27T10:21:49Z |
| ECC boundary discovery with spurious observations | [52094138672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138672) | success | 2026-12-27T10:21:40Z |
| ECC math validation and experiments | [52094138677](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094138677) | failure | 2026-12-27T10:31:49Z |
| ECC boundary discovery with spurious observations | [52094110246](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110246) | success | 2026-12-27T10:21:18Z |
| ECC missing boundary observations audit | [52094110266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110266) | success | 2026-12-27T10:21:24Z |
| ECC full-window consensus independent holdout | [52094110322](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110322) | success | 2026-12-27T10:21:50Z |
| ECC full-window boundary consensus audit | [52094110323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110323) | success | 2026-12-27T10:21:43Z |
| ECC affine segment distortion audit | [52094110337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110337) | success | 2026-12-27T10:21:43Z |
| ECC math validation and experiments | [52094110330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094110330) | failure | 2026-12-27T10:34:19Z |
| ECC full-window consensus independent holdout | [52094105758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105758) | success | 2026-12-27T10:21:19Z |
| ECC affine segment distortion audit | [52094105748](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105748) | success | 2026-12-27T10:21:17Z |
| ECC missing boundary observations audit | [52094105749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105749) | success | 2026-12-27T10:21:18Z |
| ECC boundary discovery with spurious observations | [52094105724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105724) | success | 2026-12-27T10:21:17Z |
| ECC full-window boundary consensus audit | [52094105774](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105774) | success | 2026-12-27T10:21:17Z |
| ECC math validation and experiments | [52094105753](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52094105753) | failure | 2026-12-27T10:33:05Z |
| ECC full-window boundary consensus audit | [52085239510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239510) | success | 2026-12-27T09:03:26Z |
| ECC full-window consensus independent holdout | [52085239503](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239503) | success | 2026-12-27T09:04:18Z |
| ECC affine segment distortion audit | [52085239600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239600) | success | 2026-12-27T09:04:20Z |
| ECC missing boundary observations audit | [52085239464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239464) | success | 2026-12-27T09:04:39Z |
| ECC boundary discovery with spurious observations | [52085239495](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239495) | success | 2026-12-27T09:05:11Z |
| ECC math validation and experiments | [52085239675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085239675) | failure | 2026-12-27T09:18:12Z |
| ECC math validation and experiments | [52085227494](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227494) | failure | 2026-12-27T09:24:16Z |
| ECC boundary discovery with spurious observations | [52085227524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227524) | success | 2026-12-27T09:05:01Z |
| ECC full-window boundary consensus audit | [52085227399](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227399) | success | 2026-12-27T09:03:23Z |
| ECC missing boundary observations audit | [52085227420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227420) | success | 2026-12-27T09:04:21Z |
| ECC full-window consensus independent holdout | [52085227484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227484) | success | 2026-12-27T09:04:17Z |
| ECC affine segment distortion audit | [52085227468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085227468) | success | 2026-12-27T09:03:47Z |
| ECC math validation and experiments | [52085216517](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216517) | failure | 2026-12-27T09:24:16Z |
| ECC full-window boundary consensus audit | [52085216406](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216406) | success | 2026-12-27T09:03:24Z |
| ECC missing boundary observations audit | [52085216451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216451) | success | 2026-12-27T09:04:06Z |
| ECC boundary discovery with spurious observations | [52085216439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216439) | success | 2026-12-27T09:04:25Z |
| ECC full-window consensus independent holdout | [52085216389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216389) | success | 2026-12-27T09:04:22Z |
| ECC affine segment distortion audit | [52085216458](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085216458) | success | 2026-12-27T09:03:15Z |
| ECC affine segment distortion audit | [52085197186](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197186) | success | 2026-12-27T09:03:09Z |
| ECC full-window consensus independent holdout | [52085197041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197041) | success | 2026-12-27T09:03:25Z |
| ECC boundary discovery with spurious observations | [52085197072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197072) | success | 2026-12-27T09:04:05Z |
| ECC full-window boundary consensus audit | [52085197065](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197065) | success | 2026-12-27T09:03:06Z |
| ECC missing boundary observations audit | [52085197142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197142) | success | 2026-12-27T09:03:47Z |
| ECC math validation and experiments | [52085197124](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085197124) | failure | 2026-12-27T09:17:58Z |
| ECC math validation and experiments | [52085194062](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194062) | failure | 2026-12-27T09:15:04Z |
| ECC boundary discovery with spurious observations | [52085194048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194048) | success | 2026-12-27T09:03:28Z |
| ECC full-window consensus independent holdout | [52085194009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194009) | success | 2026-12-27T09:03:20Z |
| ECC full-window boundary consensus audit | [52085194044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194044) | success | 2026-12-27T09:02:54Z |
| ECC affine segment distortion audit | [52085194040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194040) | success | 2026-12-27T09:02:49Z |
| ECC missing boundary observations audit | [52085194070](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085194070) | success | 2026-12-27T09:03:45Z |
| ECC affine segment distortion audit | [52085110558](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110558) | success | 2026-12-27T09:02:18Z |
| ECC missing boundary observations audit | [52085110521](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110521) | success | 2026-12-27T09:03:08Z |
| ECC full-window boundary consensus audit | [52085110537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110537) | success | 2026-12-27T09:02:18Z |
| ECC full-window consensus independent holdout | [52085110488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110488) | success | 2026-12-27T09:02:41Z |
| ECC boundary discovery with spurious observations | [52085110606](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110606) | success | 2026-12-27T09:02:35Z |
| ECC math validation and experiments | [52085110538](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52085110538) | failure | 2026-12-27T09:17:12Z |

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

- JSON parse run=52094143901 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52094143901 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52094143901 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52094143901 name=ecc-seven-piece-quantization-robustness-52094143901
- JSON parse run=52094143901 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52094143901 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52094143901 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52094143901 name=ecc-trajectory-scale-audit-52094143901
- JSON parse run=52094143901 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52094143901 name=ecc-source-seven-piece-visualization-52094143901
- JSON parse run=52094138677 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52094138677 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52094138677 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52094138677 name=ecc-trajectory-scale-audit-52094138677
- JSON parse run=52094138677 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52094138677 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52094138677 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52094138677 name=ecc-seven-piece-quantization-robustness-52094138677
- JSON parse run=52094138677 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52094138677 name=ecc-source-seven-piece-visualization-52094138677
- JSON parse run=52094110330 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52094110330 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52094110330 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52094110330 name=ecc-seven-piece-quantization-robustness-52094110330
- JSON parse run=52094110330 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52094110330 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52094110330 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52094110330 name=ecc-trajectory-scale-audit-52094110330
- JSON parse run=52094110330 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52094110330 name=ecc-source-seven-piece-visualization-52094110330
