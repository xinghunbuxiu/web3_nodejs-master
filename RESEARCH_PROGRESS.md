# ECC 研究进展（自动汇总）

> 生成时间：2026-12-26 10:58 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**50**
- JSON 文件：**314**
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
| ECC boundary discovery with spurious observations | [51936519023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519023) | success | 2026-12-26T10:45:41Z |
| ECC missing boundary observations audit | [51936519037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519037) | success | 2026-12-26T10:45:48Z |
| ECC full-window boundary consensus audit | [51936519168](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519168) | success | 2026-12-26T10:45:42Z |
| ECC affine segment distortion audit | [51936519017](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519017) | success | 2026-12-26T10:45:50Z |
| ECC full-window consensus independent holdout | [51936519113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519113) | success | 2026-12-26T10:45:54Z |
| ECC math validation and experiments | [51936519111](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936519111) | in_progress | 2026-12-26T10:56:16Z |
| ECC full-window consensus independent holdout | [51936514519](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514519) | success | 2026-12-26T10:45:36Z |
| ECC boundary discovery with spurious observations | [51936514591](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514591) | success | 2026-12-26T10:45:23Z |
| ECC affine segment distortion audit | [51936514577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514577) | success | 2026-12-26T10:45:30Z |
| ECC full-window boundary consensus audit | [51936514514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514514) | success | 2026-12-26T10:45:26Z |
| ECC missing boundary observations audit | [51936514507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514507) | success | 2026-12-26T10:45:26Z |
| ECC math validation and experiments | [51936514505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51936514505) | queued | 2026-12-26T10:56:14Z |
| ECC full-window consensus independent holdout | [51935825039](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825039) | success | 2026-12-26T10:39:14Z |
| ECC full-window boundary consensus audit | [51935825105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825105) | success | 2026-12-26T10:39:09Z |
| ECC affine segment distortion audit | [51935825066](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825066) | success | 2026-12-26T10:39:17Z |
| ECC boundary discovery with spurious observations | [51935825135](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825135) | success | 2026-12-26T10:39:08Z |
| ECC missing boundary observations audit | [51935825088](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825088) | success | 2026-12-26T10:39:05Z |
| ECC math validation and experiments | [51935825057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935825057) | success | 2026-12-26T10:50:22Z |
| ECC boundary discovery with spurious observations | [51935821793](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821793) | success | 2026-12-26T10:38:47Z |
| ECC affine segment distortion audit | [51935821783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821783) | success | 2026-12-26T10:38:48Z |
| ECC full-window boundary consensus audit | [51935821811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821811) | success | 2026-12-26T10:38:45Z |
| ECC missing boundary observations audit | [51935821831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821831) | success | 2026-12-26T10:38:47Z |
| ECC full-window consensus independent holdout | [51935821797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821797) | success | 2026-12-26T10:38:56Z |
| ECC math validation and experiments | [51935821796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935821796) | failure | 2026-12-26T10:55:17Z |
| ECC missing boundary observations audit | [51935706137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706137) | success | 2026-12-26T10:38:00Z |
| ECC affine segment distortion audit | [51935706058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706058) | success | 2026-12-26T10:37:59Z |
| ECC boundary discovery with spurious observations | [51935706083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706083) | success | 2026-12-26T10:38:02Z |
| ECC full-window boundary consensus audit | [51935706130](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706130) | success | 2026-12-26T10:38:28Z |
| ECC full-window consensus independent holdout | [51935706068](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706068) | success | 2026-12-26T10:38:07Z |
| ECC math validation and experiments | [51935706133](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935706133) | success | 2026-12-26T10:55:14Z |
| ECC missing boundary observations audit | [51935700921](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700921) | success | 2026-12-26T10:37:36Z |
| ECC full-window boundary consensus audit | [51935700958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700958) | success | 2026-12-26T10:38:03Z |
| ECC full-window consensus independent holdout | [51935701000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935701000) | success | 2026-12-26T10:38:01Z |
| ECC affine segment distortion audit | [51935700952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700952) | success | 2026-12-26T10:37:40Z |
| ECC boundary discovery with spurious observations | [51935700945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700945) | success | 2026-12-26T10:37:43Z |
| ECC math validation and experiments | [51935700932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935700932) | failure | 2026-12-26T10:50:43Z |
| ECC missing boundary observations audit | [51935391366](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391366) | success | 2026-12-26T10:34:50Z |
| ECC full-window consensus independent holdout | [51935391384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391384) | success | 2026-12-26T10:35:16Z |
| ECC affine segment distortion audit | [51935391456](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391456) | success | 2026-12-26T10:35:16Z |
| ECC boundary discovery with spurious observations | [51935391411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391411) | success | 2026-12-26T10:35:08Z |
| ECC full-window boundary consensus audit | [51935391428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391428) | success | 2026-12-26T10:35:21Z |
| ECC math validation and experiments | [51935391371](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935391371) | failure | 2026-12-26T10:52:03Z |
| ECC math validation and experiments | [51935387507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387507) | success | 2026-12-26T10:46:52Z |
| ECC full-window boundary consensus audit | [51935387465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387465) | success | 2026-12-26T10:34:59Z |
| ECC affine segment distortion audit | [51935387501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387501) | success | 2026-12-26T10:34:46Z |
| ECC boundary discovery with spurious observations | [51935387567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387567) | success | 2026-12-26T10:34:45Z |
| ECC missing boundary observations audit | [51935387631](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387631) | success | 2026-12-26T10:34:45Z |
| ECC full-window consensus independent holdout | [51935387500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935387500) | success | 2026-12-26T10:35:01Z |
| ECC math validation and experiments | [51935018027](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935018027) | failure | 2026-12-26T10:47:52Z |
| ECC affine segment distortion audit | [51935017942](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017942) | success | 2026-12-26T10:31:20Z |
| ECC boundary discovery with spurious observations | [51935017918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017918) | success | 2026-12-26T10:31:24Z |
| ECC missing boundary observations audit | [51935017875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017875) | success | 2026-12-26T10:31:30Z |
| ECC full-window boundary consensus audit | [51935017930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017930) | success | 2026-12-26T10:31:25Z |
| ECC full-window consensus independent holdout | [51935017997](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51935017997) | success | 2026-12-26T10:31:34Z |
| ECC math validation and experiments | [51934697018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934697018) | failure | 2026-12-26T10:38:42Z |
| ECC affine segment distortion audit | [51934697024](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934697024) | success | 2026-12-26T10:28:40Z |
| ECC full-window consensus independent holdout | [51934696977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51934696977) | success | 2026-12-26T10:28:51Z |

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

- JSON parse run=51936519111 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51936519111 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51936519111 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51936519111 name=ecc-trajectory-scale-audit-51936519111
- JSON parse run=51936519111 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51936519111 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51936519111 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51936519111 name=ecc-seven-piece-quantization-robustness-51936519111
- JSON parse run=51936519111 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51936519111 name=ecc-source-seven-piece-visualization-51936519111
- JSON parse run=51936514505 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51936514505 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51936514505 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51936514505 name=ecc-seven-piece-quantization-robustness-51936514505
- JSON parse run=51936514505 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51936514505 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51936514505 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51936514505 name=ecc-trajectory-scale-audit-51936514505
- JSON parse run=51936514505 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51936514505 name=ecc-source-seven-piece-visualization-51936514505
- JSON parse run=51935825057 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51935825057 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51935825057 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51935825057 name=ecc-seven-piece-quantization-robustness-51935825057
- JSON parse run=51935825057 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51935825057 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51935825057 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51935825057 name=ecc-trajectory-scale-audit-51935825057
- JSON parse run=51935825057 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51935825057 name=ecc-source-seven-piece-visualization-51935825057
