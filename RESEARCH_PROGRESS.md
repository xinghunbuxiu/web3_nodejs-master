# ECC 研究进展（自动汇总）

> 生成时间：2026-12-21 15:39 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**50**
- JSON 文件：**195**
- 原始记录：**42481**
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
| ECC boundary discovery with spurious observations | [50834030872](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030872) | success | 2026-12-21T15:28:42Z |
| ECC full-window boundary consensus audit | [50834030882](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030882) | success | 2026-12-21T15:27:59Z |
| ECC missing boundary observations audit | [50834031193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834031193) | success | 2026-12-21T15:28:03Z |
| ECC affine segment distortion audit | [50834030795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030795) | success | 2026-12-21T15:28:14Z |
| ECC full-window consensus independent holdout | [50834030834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030834) | success | 2026-12-21T15:28:47Z |
| ECC math validation and experiments | [50834030811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030811) | in_progress | 2026-12-21T15:32:43Z |
| ECC missing boundary observations audit | [50833224729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224729) | success | 2026-12-21T15:25:44Z |
| ECC full-window consensus independent holdout | [50833224741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224741) | success | 2026-12-21T15:26:35Z |
| ECC affine segment distortion audit | [50833224759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224759) | success | 2026-12-21T15:26:36Z |
| ECC boundary discovery with spurious observations | [50833224724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224724) | success | 2026-12-21T15:26:37Z |
| ECC full-window boundary consensus audit | [50833224707](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224707) | success | 2026-12-21T15:26:03Z |
| ECC math validation and experiments | [50833224895](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833224895) | in_progress | 2026-12-21T15:31:49Z |
| ECC missing boundary observations audit | [50833197932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833197932) | success | 2026-12-21T15:25:39Z |
| ECC full-window consensus independent holdout | [50833197908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833197908) | success | 2026-12-21T15:25:46Z |
| ECC affine segment distortion audit | [50833197986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833197986) | success | 2026-12-21T15:26:36Z |
| ECC boundary discovery with spurious observations | [50833198143](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833198143) | success | 2026-12-21T15:26:32Z |
| ECC full-window boundary consensus audit | [50833198393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833198393) | success | 2026-12-21T15:25:59Z |
| ECC math validation and experiments | [50833197955](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833197955) | in_progress | 2026-12-21T15:31:16Z |
| ECC full-window boundary consensus audit | [50833165253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165253) | success | 2026-12-21T15:25:20Z |
| ECC missing boundary observations audit | [50833165370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165370) | success | 2026-12-21T15:25:00Z |
| ECC boundary discovery with spurious observations | [50833165284](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165284) | success | 2026-12-21T15:26:41Z |
| ECC affine segment distortion audit | [50833165238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165238) | success | 2026-12-21T15:24:24Z |
| ECC full-window consensus independent holdout | [50833165261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165261) | success | 2026-12-21T15:25:58Z |
| ECC math validation and experiments | [50833165308](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50833165308) | in_progress | 2026-12-21T15:30:42Z |
| ECC missing boundary observations audit | [50832719116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832719116) | success | 2026-12-21T15:25:00Z |
| ECC full-window consensus independent holdout | [50832719136](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832719136) | success | 2026-12-21T15:25:14Z |
| ECC boundary discovery with spurious observations | [50832719142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832719142) | success | 2026-12-21T15:26:16Z |
| ECC affine segment distortion audit | [50832720034](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832720034) | success | 2026-12-21T15:24:23Z |
| ECC full-window boundary consensus audit | [50832719243](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832719243) | success | 2026-12-21T15:24:46Z |
| ECC math validation and experiments | [50832719156](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832719156) | in_progress | 2026-12-21T15:30:06Z |
| ECC full-window consensus independent holdout | [50832674818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674818) | success | 2026-12-21T15:25:06Z |
| ECC missing boundary observations audit | [50832674677](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674677) | success | 2026-12-21T15:24:16Z |
| ECC affine segment distortion audit | [50832674937](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674937) | success | 2026-12-21T15:24:12Z |
| ECC full-window boundary consensus audit | [50832674656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674656) | success | 2026-12-21T15:24:35Z |
| ECC boundary discovery with spurious observations | [50832674776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674776) | success | 2026-12-21T15:26:01Z |
| ECC math validation and experiments | [50832674897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832674897) | in_progress | 2026-12-21T15:29:51Z |
| ECC full-window boundary consensus audit | [50832646622](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646622) | success | 2026-12-21T15:23:30Z |
| ECC missing boundary observations audit | [50832646598](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646598) | success | 2026-12-21T15:23:43Z |
| ECC boundary discovery with spurious observations | [50832646695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646695) | success | 2026-12-21T15:25:54Z |
| ECC affine segment distortion audit | [50832646755](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646755) | success | 2026-12-21T15:23:51Z |
| ECC full-window consensus independent holdout | [50832646682](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646682) | success | 2026-12-21T15:24:48Z |
| ECC math validation and experiments | [50832646673](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832646673) | in_progress | 2026-12-21T15:29:22Z |
| ECC boundary discovery with spurious observations | [50832467803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467803) | success | 2026-12-21T15:21:58Z |
| ECC missing boundary observations audit | [50832467808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467808) | success | 2026-12-21T15:22:53Z |
| ECC affine segment distortion audit | [50832467869](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467869) | success | 2026-12-21T15:23:41Z |
| ECC full-window boundary consensus audit | [50832467787](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467787) | success | 2026-12-21T15:23:07Z |
| ECC full-window consensus independent holdout | [50832467879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467879) | success | 2026-12-21T15:24:48Z |
| ECC math validation and experiments | [50832467907](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832467907) | in_progress | 2026-12-21T15:37:00Z |
| ECC missing boundary observations audit | [50832450465](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450465) | success | 2026-12-21T15:22:29Z |
| ECC full-window boundary consensus audit | [50832450390](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450390) | success | 2026-12-21T15:22:49Z |
| ECC full-window consensus independent holdout | [50832450383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450383) | success | 2026-12-21T15:23:05Z |
| ECC affine segment distortion audit | [50832450515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450515) | success | 2026-12-21T15:23:21Z |
| ECC boundary discovery with spurious observations | [50832450411](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450411) | success | 2026-12-21T15:22:03Z |
| ECC math validation and experiments | [50832450427](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832450427) | in_progress | 2026-12-21T15:36:47Z |
| ECC full-window consensus independent holdout | [50832432093](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432093) | success | 2026-12-21T15:22:34Z |
| ECC affine segment distortion audit | [50832432033](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432033) | success | 2026-12-21T15:22:39Z |
| ECC math validation and experiments | [50832432245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432245) | in_progress | 2026-12-21T15:28:34Z |
| ECC full-window boundary consensus audit | [50832432119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432119) | success | 2026-12-21T15:20:40Z |
| ECC missing boundary observations audit | [50832432073](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432073) | success | 2026-12-21T15:21:03Z |
| ECC boundary discovery with spurious observations | [50832432132](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50832432132) | success | 2026-12-21T15:21:24Z |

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

- JSON parse run=50833165308 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50833165308 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50833165308 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50833165308 name=ecc-trajectory-scale-audit-50833165308
- JSON parse run=50832719156 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50832719156 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50832719156 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50832719156 name=ecc-trajectory-scale-audit-50832719156
- JSON parse run=50832719156 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50832719156 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50832719156 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50832719156 name=ecc-seven-piece-quantization-robustness-50832719156
- JSON parse run=50832674897 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50832674897 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50832674897 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50832674897 name=ecc-trajectory-scale-audit-50832674897
- JSON parse run=50832674897 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50832674897 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50832674897 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50832674897 name=ecc-seven-piece-quantization-robustness-50832674897
- JSON parse run=50832646673 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50832646673 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50832646673 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50832646673 name=ecc-trajectory-scale-audit-50832646673
- JSON parse run=50832467907 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50832467907 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50832467907 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50832467907 name=ecc-seven-piece-quantization-robustness-50832467907
- JSON parse run=50832467907 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50832467907 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
