# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:39 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**49**
- JSON 文件：**199**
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
| ECC full-window boundary consensus audit | [51492816808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816808) | success | 2026-12-24T02:35:59Z |
| ECC affine segment distortion audit | [51492816687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816687) | success | 2026-12-24T02:36:02Z |
| ECC missing boundary observations audit | [51492816660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816660) | success | 2026-12-24T02:35:55Z |
| ECC full-window consensus independent holdout | [51492816722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816722) | success | 2026-12-24T02:36:15Z |
| ECC boundary discovery with spurious observations | [51492816642](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816642) | success | 2026-12-24T02:36:09Z |
| ECC math validation and experiments | [51492816676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492816676) | in_progress | 2026-12-24T02:38:10Z |
| ECC full-window boundary consensus audit | [51492694483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694483) | success | 2026-12-24T02:36:02Z |
| ECC missing boundary observations audit | [51492694532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694532) | success | 2026-12-24T02:35:54Z |
| ECC affine segment distortion audit | [51492694542](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694542) | success | 2026-12-24T02:35:14Z |
| ECC full-window consensus independent holdout | [51492694511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694511) | success | 2026-12-24T02:35:40Z |
| ECC boundary discovery with spurious observations | [51492694519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694519) | success | 2026-12-24T02:35:42Z |
| ECC math validation and experiments | [51492694478](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492694478) | in_progress | 2026-12-24T02:37:37Z |
| ECC affine segment distortion audit | [51492687697](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687697) | success | 2026-12-24T02:35:18Z |
| ECC full-window boundary consensus audit | [51492687706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687706) | success | 2026-12-24T02:35:20Z |
| ECC missing boundary observations audit | [51492687862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687862) | success | 2026-12-24T02:35:57Z |
| ECC math validation and experiments | [51492687695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687695) | in_progress | 2026-12-24T02:37:00Z |
| ECC full-window consensus independent holdout | [51492687681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687681) | success | 2026-12-24T02:35:34Z |
| ECC boundary discovery with spurious observations | [51492687776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492687776) | success | 2026-12-24T02:35:41Z |
| ECC full-window boundary consensus audit | [51492680555](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492680555) | success | 2026-12-24T02:35:02Z |
| ECC missing boundary observations audit | [51492680549](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492680549) | success | 2026-12-24T02:35:31Z |
| ECC affine segment distortion audit | [51492680520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492680520) | success | 2026-12-24T02:35:09Z |
| ECC boundary discovery with spurious observations | [51492680628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492680628) | success | 2026-12-24T02:35:37Z |
| ECC full-window consensus independent holdout | [51492681056](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492681056) | success | 2026-12-24T02:35:38Z |
| ECC math validation and experiments | [51492680644](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492680644) | in_progress | 2026-12-24T02:35:37Z |
| ECC boundary discovery with spurious observations | [51492673501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673501) | success | 2026-12-24T02:35:04Z |
| ECC full-window consensus independent holdout | [51492673384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673384) | success | 2026-12-24T02:35:05Z |
| ECC missing boundary observations audit | [51492673426](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673426) | success | 2026-12-24T02:34:59Z |
| ECC full-window boundary consensus audit | [51492673363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673363) | success | 2026-12-24T02:34:58Z |
| ECC affine segment distortion audit | [51492673407](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673407) | success | 2026-12-24T02:34:54Z |
| ECC math validation and experiments | [51492673471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51492673471) | in_progress | 2026-12-24T02:34:57Z |
| ECC affine segment distortion audit | [51490639783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639783) | success | 2026-12-24T02:22:39Z |
| ECC boundary discovery with spurious observations | [51490639563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639563) | success | 2026-12-24T02:21:59Z |
| ECC full-window consensus independent holdout | [51490639602](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639602) | success | 2026-12-24T02:21:56Z |
| ECC missing boundary observations audit | [51490639610](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639610) | success | 2026-12-24T02:22:11Z |
| ECC full-window boundary consensus audit | [51490639560](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639560) | success | 2026-12-24T02:22:02Z |
| ECC math validation and experiments | [51490639566](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490639566) | in_progress | 2026-12-24T02:38:02Z |
| ECC full-window consensus independent holdout | [51490608284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608284) | success | 2026-12-24T02:21:33Z |
| ECC boundary discovery with spurious observations | [51490608220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608220) | success | 2026-12-24T02:21:58Z |
| ECC full-window boundary consensus audit | [51490608320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608320) | success | 2026-12-24T02:21:48Z |
| ECC affine segment distortion audit | [51490608323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608323) | success | 2026-12-24T02:22:03Z |
| ECC missing boundary observations audit | [51490608513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608513) | success | 2026-12-24T02:22:03Z |
| ECC math validation and experiments | [51490608598](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490608598) | success | 2026-12-24T02:35:27Z |
| ECC boundary discovery with spurious observations | [51490573784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573784) | success | 2026-12-24T02:21:53Z |
| ECC full-window consensus independent holdout | [51490573791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573791) | success | 2026-12-24T02:21:43Z |
| ECC missing boundary observations audit | [51490573750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573750) | success | 2026-12-24T02:21:41Z |
| ECC affine segment distortion audit | [51490573764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573764) | success | 2026-12-24T02:21:28Z |
| ECC full-window boundary consensus audit | [51490573847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573847) | success | 2026-12-24T02:21:30Z |
| ECC math validation and experiments | [51490573794](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490573794) | in_progress | 2026-12-24T02:37:59Z |
| ECC full-window consensus independent holdout | [51490567636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567636) | success | 2026-12-24T02:21:17Z |
| ECC affine segment distortion audit | [51490567667](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567667) | success | 2026-12-24T02:21:09Z |
| ECC full-window boundary consensus audit | [51490567607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567607) | success | 2026-12-24T02:21:04Z |
| ECC missing boundary observations audit | [51490567714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567714) | success | 2026-12-24T02:21:08Z |
| ECC boundary discovery with spurious observations | [51490567600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567600) | success | 2026-12-24T02:21:07Z |
| ECC math validation and experiments | [51490567619](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490567619) | in_progress | 2026-12-24T02:38:10Z |
| ECC full-window consensus independent holdout | [51490561244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561244) | success | 2026-12-24T02:21:18Z |
| ECC boundary discovery with spurious observations | [51490561356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561356) | success | 2026-12-24T02:21:13Z |
| ECC full-window boundary consensus audit | [51490561236](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51490561236) | success | 2026-12-24T02:21:01Z |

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

- JSON parse run=51492816676 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51492816676 name=ecc-source-seven-piece-visualization-51492816676
- JSON parse run=51492694478 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51492694478 name=ecc-source-seven-piece-visualization-51492694478
- JSON parse run=51492687695 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51492687695 name=ecc-source-seven-piece-visualization-51492687695
- JSON parse run=51492680644 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51492680644 name=ecc-source-seven-piece-visualization-51492680644
- JSON parse run=51492673471 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51492673471 name=ecc-source-seven-piece-visualization-51492673471
- JSON parse run=51490639566 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51490639566 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51490639566 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51490639566 name=ecc-seven-piece-quantization-robustness-51490639566
- JSON parse run=51490639566 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51490639566 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51490639566 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51490639566 name=ecc-trajectory-scale-audit-51490639566
- JSON parse run=51490639566 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490639566 name=ecc-source-seven-piece-visualization-51490639566
- JSON parse run=51490608598 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51490608598 name=ecc-source-seven-piece-visualization-51490608598
- JSON parse run=51490608598 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51490608598 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51490608598 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51490608598 name=ecc-trajectory-scale-audit-51490608598
- JSON parse run=51490608598 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51490608598 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51490608598 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51490608598 name=ecc-seven-piece-quantization-robustness-51490608598
