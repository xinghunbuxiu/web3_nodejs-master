# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 11:45 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**284**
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
| ECC missing boundary observations audit | [52101713834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713834) | success | 2026-12-27T11:30:26Z |
| ECC boundary discovery with spurious observations | [52101713832](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713832) | success | 2026-12-27T11:30:11Z |
| ECC affine segment distortion audit | [52101713848](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713848) | success | 2026-12-27T11:30:17Z |
| ECC full-window consensus independent holdout | [52101713843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713843) | success | 2026-12-27T11:30:20Z |
| ECC full-window boundary consensus audit | [52101713893](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713893) | success | 2026-12-27T11:30:42Z |
| ECC math validation and experiments | [52101713852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101713852) | in_progress | 2026-12-27T11:34:54Z |
| ECC full-window consensus independent holdout | [52101684737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684737) | success | 2026-12-27T11:29:17Z |
| ECC boundary discovery with spurious observations | [52101684456](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684456) | success | 2026-12-27T11:29:53Z |
| ECC affine segment distortion audit | [52101684480](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684480) | success | 2026-12-27T11:30:13Z |
| ECC missing boundary observations audit | [52101684453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684453) | success | 2026-12-27T11:30:16Z |
| ECC full-window boundary consensus audit | [52101684496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684496) | success | 2026-12-27T11:30:21Z |
| ECC math validation and experiments | [52101684733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101684733) | in_progress | 2026-12-27T11:43:53Z |
| ECC boundary discovery with spurious observations | [52101666028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101666028) | success | 2026-12-27T11:29:38Z |
| ECC full-window consensus independent holdout | [52101666008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101666008) | success | 2026-12-27T11:29:16Z |
| ECC missing boundary observations audit | [52101666016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101666016) | success | 2026-12-27T11:29:42Z |
| ECC full-window boundary consensus audit | [52101665995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101665995) | success | 2026-12-27T11:29:27Z |
| ECC affine segment distortion audit | [52101665969](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101665969) | success | 2026-12-27T11:29:58Z |
| ECC math validation and experiments | [52101666024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101666024) | in_progress | 2026-12-27T11:33:12Z |
| ECC full-window consensus independent holdout | [52101661181](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661181) | success | 2026-12-27T11:29:05Z |
| ECC full-window boundary consensus audit | [52101661171](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661171) | success | 2026-12-27T11:29:23Z |
| ECC missing boundary observations audit | [52101661178](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661178) | success | 2026-12-27T11:29:47Z |
| ECC boundary discovery with spurious observations | [52101661172](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661172) | success | 2026-12-27T11:29:29Z |
| ECC affine segment distortion audit | [52101661174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661174) | success | 2026-12-27T11:29:53Z |
| ECC math validation and experiments | [52101661189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101661189) | in_progress | 2026-12-27T11:43:23Z |
| ECC full-window consensus independent holdout | [52101629675](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629675) | success | 2026-12-27T11:28:49Z |
| ECC full-window boundary consensus audit | [52101629726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629726) | success | 2026-12-27T11:29:02Z |
| ECC missing boundary observations audit | [52101629674](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629674) | success | 2026-12-27T11:29:31Z |
| ECC affine segment distortion audit | [52101629717](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629717) | success | 2026-12-27T11:29:54Z |
| ECC boundary discovery with spurious observations | [52101629739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629739) | success | 2026-12-27T11:29:12Z |
| ECC math validation and experiments | [52101629729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101629729) | in_progress | 2026-12-27T11:32:00Z |
| ECC full-window boundary consensus audit | [52101626101](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626101) | success | 2026-12-27T11:28:58Z |
| ECC full-window consensus independent holdout | [52101626123](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626123) | success | 2026-12-27T11:28:56Z |
| ECC affine segment distortion audit | [52101626103](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626103) | success | 2026-12-27T11:29:48Z |
| ECC missing boundary observations audit | [52101626196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626196) | success | 2026-12-27T11:29:33Z |
| ECC boundary discovery with spurious observations | [52101626114](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626114) | success | 2026-12-27T11:29:11Z |
| ECC math validation and experiments | [52101626102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101626102) | failure | 2026-12-27T11:40:30Z |
| ECC boundary discovery with spurious observations | [52101620670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620670) | success | 2026-12-27T11:28:27Z |
| ECC affine segment distortion audit | [52101620710](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620710) | success | 2026-12-27T11:28:25Z |
| ECC full-window boundary consensus audit | [52101620665](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620665) | success | 2026-12-27T11:28:29Z |
| ECC full-window consensus independent holdout | [52101620542](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620542) | success | 2026-12-27T11:28:41Z |
| ECC missing boundary observations audit | [52101620680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620680) | success | 2026-12-27T11:28:49Z |
| ECC math validation and experiments | [52101620586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101620586) | in_progress | 2026-12-27T11:30:38Z |
| ECC affine segment distortion audit | [52101382342](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382342) | success | 2026-12-27T11:26:15Z |
| ECC boundary discovery with spurious observations | [52101382328](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382328) | success | 2026-12-27T11:26:10Z |
| ECC full-window consensus independent holdout | [52101382327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382327) | success | 2026-12-27T11:26:24Z |
| ECC missing boundary observations audit | [52101382320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382320) | success | 2026-12-27T11:26:14Z |
| ECC full-window boundary consensus audit | [52101382341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382341) | success | 2026-12-27T11:26:43Z |
| ECC math validation and experiments | [52101382343](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101382343) | failure | 2026-12-27T11:42:14Z |
| ECC full-window consensus independent holdout | [52101347869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347869) | success | 2026-12-27T11:25:59Z |
| ECC boundary discovery with spurious observations | [52101347948](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347948) | success | 2026-12-27T11:26:07Z |
| ECC affine segment distortion audit | [52101347932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347932) | success | 2026-12-27T11:25:51Z |
| ECC missing boundary observations audit | [52101347943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347943) | success | 2026-12-27T11:25:51Z |
| ECC full-window boundary consensus audit | [52101347925](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347925) | success | 2026-12-27T11:26:35Z |
| ECC math validation and experiments | [52101347880](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101347880) | failure | 2026-12-27T11:38:56Z |
| ECC affine segment distortion audit | [52101312958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101312958) | success | 2026-12-27T11:26:04Z |
| ECC boundary discovery with spurious observations | [52101313045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101313045) | success | 2026-12-27T11:25:35Z |
| ECC missing boundary observations audit | [52101312984](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101312984) | success | 2026-12-27T11:25:33Z |
| ECC full-window boundary consensus audit | [52101313041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101313041) | success | 2026-12-27T11:26:10Z |
| ECC full-window consensus independent holdout | [52101312968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101312968) | success | 2026-12-27T11:26:10Z |
| ECC math validation and experiments | [52101313004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52101313004) | failure | 2026-12-27T11:43:51Z |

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

- JSON parse run=52101713852 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52101713852 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52101713852 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52101713852 name=ecc-trajectory-scale-audit-52101713852
- JSON parse run=52101713852 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52101713852 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52101713852 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52101713852 name=ecc-seven-piece-quantization-robustness-52101713852
- JSON parse run=52101713852 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52101713852 name=ecc-source-seven-piece-visualization-52101713852
- JSON parse run=52101684733 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52101684733 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52101684733 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52101684733 name=ecc-seven-piece-quantization-robustness-52101684733
- JSON parse run=52101684733 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52101684733 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52101684733 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52101684733 name=ecc-trajectory-scale-audit-52101684733
- JSON parse run=52101684733 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52101684733 name=ecc-source-seven-piece-visualization-52101684733
- JSON parse run=52101666024 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52101666024 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52101666024 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52101666024 name=ecc-trajectory-scale-audit-52101666024
- JSON parse run=52101666024 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52101666024 name=ecc-source-seven-piece-visualization-52101666024
- JSON parse run=52101661189 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52101661189 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52101661189 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52101661189 name=ecc-seven-piece-quantization-robustness-52101661189
