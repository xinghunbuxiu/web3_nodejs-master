# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:27 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**49**
- JSON 文件：**198**
- 原始记录：**40769**
- 有效记录：**10552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2764 | 71.4% | 1.00 |
| 4 | 3156 | 91.7% | 1.00 |
| 5 | 2572 | 97.0% | 1.00 |
| 6 | 2060 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（9378/10552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（7405/7788）
- 错误排名中 score margin 为 0：**1049/1174**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**8000**
- 接受：**5704**；拒绝：**2296**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（5704/5704）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1984 | 1288 | 100.0% |
| 4 | 2464 | 1936 | 100.0% |
| 5 | 1920 | 1416 | 100.0% |
| 6 | 1632 | 1064 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [51490639783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639783) | success | 2026-12-24T02:22:39Z |
| ECC boundary discovery with spurious observations | [51490639563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639563) | success | 2026-12-24T02:21:59Z |
| ECC full-window consensus independent holdout | [51490639602](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639602) | success | 2026-12-24T02:21:56Z |
| ECC missing boundary observations audit | [51490639610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639610) | success | 2026-12-24T02:22:11Z |
| ECC math validation and experiments | [51490639566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639566) | in_progress | 2026-12-24T02:23:05Z |
| ECC full-window boundary consensus audit | [51490639560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639560) | success | 2026-12-24T02:22:02Z |
| ECC full-window consensus independent holdout | [51490608284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608284) | success | 2026-12-24T02:21:33Z |
| ECC boundary discovery with spurious observations | [51490608220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608220) | success | 2026-12-24T02:21:58Z |
| ECC full-window boundary consensus audit | [51490608320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608320) | success | 2026-12-24T02:21:48Z |
| ECC affine segment distortion audit | [51490608323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608323) | success | 2026-12-24T02:22:03Z |
| ECC missing boundary observations audit | [51490608513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608513) | success | 2026-12-24T02:22:03Z |
| ECC math validation and experiments | [51490608598](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608598) | in_progress | 2026-12-24T02:22:54Z |
| ECC math validation and experiments | [51490573794](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573794) | in_progress | 2026-12-24T02:22:20Z |
| ECC boundary discovery with spurious observations | [51490573784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573784) | success | 2026-12-24T02:21:53Z |
| ECC full-window consensus independent holdout | [51490573791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573791) | success | 2026-12-24T02:21:43Z |
| ECC missing boundary observations audit | [51490573750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573750) | success | 2026-12-24T02:21:41Z |
| ECC affine segment distortion audit | [51490573764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573764) | success | 2026-12-24T02:21:28Z |
| ECC full-window boundary consensus audit | [51490573847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573847) | success | 2026-12-24T02:21:30Z |
| ECC full-window consensus independent holdout | [51490567636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567636) | success | 2026-12-24T02:21:17Z |
| ECC affine segment distortion audit | [51490567667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567667) | success | 2026-12-24T02:21:09Z |
| ECC full-window boundary consensus audit | [51490567607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567607) | success | 2026-12-24T02:21:04Z |
| ECC missing boundary observations audit | [51490567714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567714) | success | 2026-12-24T02:21:08Z |
| ECC boundary discovery with spurious observations | [51490567600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567600) | success | 2026-12-24T02:21:07Z |
| ECC math validation and experiments | [51490567619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567619) | in_progress | 2026-12-24T02:22:05Z |
| ECC full-window consensus independent holdout | [51490561244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561244) | success | 2026-12-24T02:21:18Z |
| ECC boundary discovery with spurious observations | [51490561356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561356) | success | 2026-12-24T02:21:13Z |
| ECC full-window boundary consensus audit | [51490561236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561236) | success | 2026-12-24T02:21:01Z |
| ECC affine segment distortion audit | [51490561234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561234) | success | 2026-12-24T02:21:04Z |
| ECC missing boundary observations audit | [51490561327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561327) | success | 2026-12-24T02:21:20Z |
| ECC missing boundary observations audit | [51489768557](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768557) | success | 2026-12-24T02:16:07Z |
| ECC full-window consensus independent holdout | [51489768581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768581) | success | 2026-12-24T02:16:07Z |
| ECC boundary discovery with spurious observations | [51489768572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768572) | success | 2026-12-24T02:15:54Z |
| ECC full-window boundary consensus audit | [51489768552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768552) | success | 2026-12-24T02:15:51Z |
| ECC affine segment distortion audit | [51489768559](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768559) | success | 2026-12-24T02:15:52Z |
| ECC math validation and experiments | [51489768653](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51489768653) | in_progress | 2026-12-24T02:26:33Z |
| ECC affine segment distortion audit | [51488737663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737663) | success | 2026-12-24T02:08:59Z |
| ECC full-window consensus independent holdout | [51488737643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737643) | success | 2026-12-24T02:09:13Z |
| ECC boundary discovery with spurious observations | [51488737742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737742) | success | 2026-12-24T02:09:08Z |
| ECC full-window boundary consensus audit | [51488737713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737713) | success | 2026-12-24T02:09:10Z |
| ECC missing boundary observations audit | [51488737747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737747) | success | 2026-12-24T02:09:08Z |
| ECC math validation and experiments | [51488737695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488737695) | failure | 2026-12-24T02:21:57Z |
| ECC boundary discovery with spurious observations | [51488695103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695103) | success | 2026-12-24T02:08:48Z |
| ECC affine segment distortion audit | [51488695134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695134) | success | 2026-12-24T02:08:47Z |
| ECC full-window boundary consensus audit | [51488695146](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695146) | success | 2026-12-24T02:08:52Z |
| ECC missing boundary observations audit | [51488695235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695235) | success | 2026-12-24T02:08:54Z |
| ECC full-window consensus independent holdout | [51488695198](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695198) | success | 2026-12-24T02:09:11Z |
| ECC math validation and experiments | [51488695107](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488695107) | success | 2026-12-24T02:18:34Z |
| ECC missing boundary observations audit | [51488638382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638382) | success | 2026-12-24T02:08:35Z |
| ECC full-window boundary consensus audit | [51488638346](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638346) | success | 2026-12-24T02:08:53Z |
| ECC boundary discovery with spurious observations | [51488638491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638491) | success | 2026-12-24T02:08:47Z |
| ECC full-window consensus independent holdout | [51488638357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638357) | success | 2026-12-24T02:08:43Z |
| ECC affine segment distortion audit | [51488638440](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638440) | success | 2026-12-24T02:08:34Z |
| ECC math validation and experiments | [51488638290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488638290) | success | 2026-12-24T02:25:18Z |
| ECC affine segment distortion audit | [51488628139](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628139) | success | 2026-12-24T02:08:18Z |
| ECC full-window boundary consensus audit | [51488628253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51488628253) | success | 2026-12-24T02:08:28Z |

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

- JSON parse run=51490639566 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490639566 name=ecc-source-seven-piece-visualization-51490639566
- JSON parse run=51490608598 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490608598 name=ecc-source-seven-piece-visualization-51490608598
- JSON parse run=51490573794 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490573794 name=ecc-source-seven-piece-visualization-51490573794
- JSON parse run=51490567619 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490567619 name=ecc-source-seven-piece-visualization-51490567619
- JSON parse run=51489768653 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51489768653 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51489768653 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51489768653 name=ecc-seven-piece-quantization-robustness-51489768653
- JSON parse run=51489768653 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51489768653 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51489768653 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51489768653 name=ecc-trajectory-scale-audit-51489768653
- JSON parse run=51489768653 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51489768653 name=ecc-source-seven-piece-visualization-51489768653
- JSON parse run=51488737695 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51488737695 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51488737695 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51488737695 name=ecc-trajectory-scale-audit-51488737695
- JSON parse run=51488737695 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51488737695 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51488737695 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51488737695 name=ecc-seven-piece-quantization-robustness-51488737695
- JSON parse run=51488737695 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51488737695 name=ecc-source-seven-piece-visualization-51488737695
- JSON parse run=51488695107 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51488695107 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
