# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 12:44 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**52**
- JSON 文件：**207**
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
| ECC full-window consensus independent holdout | [51060103746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103746) | success | 2026-12-22T12:42:04Z |
| ECC full-window boundary consensus audit | [51060103759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103759) | success | 2026-12-22T12:42:02Z |
| ECC affine segment distortion audit | [51060104744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060104744) | success | 2026-12-22T12:42:15Z |
| ECC boundary discovery with spurious observations | [51060103808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103808) | success | 2026-12-22T12:42:01Z |
| ECC missing boundary observations audit | [51060103831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103831) | success | 2026-12-22T12:41:59Z |
| ECC math validation and experiments | [51060103761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103761) | in_progress | 2026-12-22T12:41:58Z |
| ECC affine segment distortion audit | [51059507420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507420) | success | 2026-12-22T12:39:07Z |
| ECC full-window boundary consensus audit | [51059507367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507367) | success | 2026-12-22T12:39:11Z |
| ECC missing boundary observations audit | [51059507493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507493) | success | 2026-12-22T12:39:09Z |
| ECC boundary discovery with spurious observations | [51059507468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507468) | success | 2026-12-22T12:39:14Z |
| ECC math validation and experiments | [51059507415](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507415) | in_progress | 2026-12-22T12:39:11Z |
| ECC full-window consensus independent holdout | [51059507500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507500) | success | 2026-12-22T12:39:22Z |
| ECC full-window boundary consensus audit | [51059474662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474662) | success | 2026-12-22T12:38:49Z |
| ECC boundary discovery with spurious observations | [51059474656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474656) | success | 2026-12-22T12:38:47Z |
| ECC math validation and experiments | [51059474633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474633) | in_progress | 2026-12-22T12:38:39Z |
| ECC missing boundary observations audit | [51059474595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474595) | success | 2026-12-22T12:39:00Z |
| ECC affine segment distortion audit | [51059474552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474552) | success | 2026-12-22T12:38:51Z |
| ECC full-window consensus independent holdout | [51059474561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474561) | success | 2026-12-22T12:39:01Z |
| ECC boundary discovery with spurious observations | [51059225050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059225050) | success | 2026-12-22T12:37:33Z |
| ECC missing boundary observations audit | [51059224909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224909) | success | 2026-12-22T12:37:35Z |
| ECC affine segment distortion audit | [51059224987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224987) | success | 2026-12-22T12:37:35Z |
| ECC full-window boundary consensus audit | [51059224940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224940) | success | 2026-12-22T12:37:40Z |
| ECC full-window consensus independent holdout | [51059224930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224930) | success | 2026-12-22T12:37:45Z |
| ECC math validation and experiments | [51059224955](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224955) | in_progress | 2026-12-22T12:37:40Z |
| ECC boundary discovery with spurious observations | [51059163759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163759) | success | 2026-12-22T12:37:18Z |
| ECC full-window boundary consensus audit | [51059163764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163764) | success | 2026-12-22T12:37:13Z |
| ECC full-window consensus independent holdout | [51059163751](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163751) | success | 2026-12-22T12:37:22Z |
| ECC math validation and experiments | [51059163632](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163632) | in_progress | 2026-12-22T12:37:09Z |
| ECC affine segment distortion audit | [51059163643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163643) | success | 2026-12-22T12:37:15Z |
| ECC missing boundary observations audit | [51059163540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059163540) | success | 2026-12-22T12:37:15Z |
| ECC boundary discovery with spurious observations | [51058956385](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956385) | success | 2026-12-22T12:36:12Z |
| ECC missing boundary observations audit | [51058956451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956451) | success | 2026-12-22T12:36:11Z |
| ECC full-window boundary consensus audit | [51058956355](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956355) | success | 2026-12-22T12:36:12Z |
| ECC affine segment distortion audit | [51058956415](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956415) | success | 2026-12-22T12:36:11Z |
| ECC math validation and experiments | [51058956330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956330) | in_progress | 2026-12-22T12:36:01Z |
| ECC full-window consensus independent holdout | [51058956309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058956309) | success | 2026-12-22T12:36:23Z |
| ECC missing boundary observations audit | [51058739192](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739192) | success | 2026-12-22T12:35:06Z |
| ECC full-window boundary consensus audit | [51058739102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739102) | success | 2026-12-22T12:35:07Z |
| ECC affine segment distortion audit | [51058739163](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739163) | success | 2026-12-22T12:35:07Z |
| ECC full-window consensus independent holdout | [51058739077](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739077) | success | 2026-12-22T12:35:18Z |
| ECC boundary discovery with spurious observations | [51058739189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739189) | success | 2026-12-22T12:35:21Z |
| ECC math validation and experiments | [51058739261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058739261) | in_progress | 2026-12-22T12:43:27Z |
| ECC math validation and experiments | [51058535755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535755) | in_progress | 2026-12-22T12:33:53Z |
| ECC missing boundary observations audit | [51058535647](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535647) | success | 2026-12-22T12:34:05Z |
| ECC boundary discovery with spurious observations | [51058535672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535672) | success | 2026-12-22T12:34:06Z |
| ECC full-window boundary consensus audit | [51058535685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535685) | success | 2026-12-22T12:34:06Z |
| ECC affine segment distortion audit | [51058535665](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535665) | success | 2026-12-22T12:34:08Z |
| ECC full-window consensus independent holdout | [51058535612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51058535612) | success | 2026-12-22T12:34:11Z |
| ECC full-window boundary consensus audit | [51053230451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230451) | success | 2026-12-22T12:07:03Z |
| ECC full-window consensus independent holdout | [51053230072](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230072) | success | 2026-12-22T12:07:12Z |
| ECC boundary discovery with spurious observations | [51053230069](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230069) | success | 2026-12-22T12:07:12Z |
| ECC affine segment distortion audit | [51053230089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230089) | success | 2026-12-22T12:07:05Z |
| ECC missing boundary observations audit | [51053230056](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230056) | success | 2026-12-22T12:07:02Z |
| ECC math validation and experiments | [51053230424](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51053230424) | success | 2026-12-22T12:24:52Z |
| ECC full-window consensus independent holdout | [51052109496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109496) | success | 2026-12-22T12:01:33Z |
| ECC affine segment distortion audit | [51052109334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109334) | success | 2026-12-22T12:01:27Z |
| ECC boundary discovery with spurious observations | [51052109352](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109352) | success | 2026-12-22T12:01:29Z |
| ECC full-window boundary consensus audit | [51052109304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109304) | success | 2026-12-22T12:01:23Z |
| ECC missing boundary observations audit | [51052109392](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109392) | success | 2026-12-22T12:01:18Z |
| ECC math validation and experiments | [51052109315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51052109315) | success | 2026-12-22T12:11:21Z |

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

- JSON parse run=51060103761 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51060103761 name=ecc-source-seven-piece-visualization-51060103761
- JSON parse run=51059507415 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51059507415 name=ecc-source-seven-piece-visualization-51059507415
- JSON parse run=51059474633 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51059474633 name=ecc-source-seven-piece-visualization-51059474633
- JSON parse run=51059224955 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51059224955 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51059224955 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51059224955 name=ecc-trajectory-scale-audit-51059224955
- JSON parse run=51059224955 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51059224955 name=ecc-source-seven-piece-visualization-51059224955
- JSON parse run=51059163632 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51059163632 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51059163632 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51059163632 name=ecc-trajectory-scale-audit-51059163632
- JSON parse run=51059163632 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51059163632 name=ecc-source-seven-piece-visualization-51059163632
- JSON parse run=51058956330 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51058956330 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51058956330 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51058956330 name=ecc-seven-piece-quantization-robustness-51058956330
- JSON parse run=51058956330 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51058956330 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51058956330 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51058956330 name=ecc-trajectory-scale-audit-51058956330
- JSON parse run=51058956330 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51058956330 name=ecc-source-seven-piece-visualization-51058956330
- JSON parse run=51058739261 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51058739261 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
