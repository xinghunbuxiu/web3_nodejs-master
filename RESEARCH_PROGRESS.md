# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 03:25 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**52**
- JSON 文件：**247**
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
| ECC math validation and experiments | [50960363850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960363850) | in_progress | 2026-12-22T03:23:23Z |
| ECC affine segment distortion audit | [50960347511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347511) | success | 2026-12-22T03:08:48Z |
| ECC boundary discovery with spurious observations | [50960347471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347471) | success | 2026-12-22T03:08:49Z |
| ECC full-window boundary consensus audit | [50960347473](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347473) | success | 2026-12-22T03:08:56Z |
| ECC full-window consensus independent holdout | [50960347419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347419) | success | 2026-12-22T03:09:06Z |
| ECC missing boundary observations audit | [50960347416](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347416) | success | 2026-12-22T03:09:06Z |
| ECC math validation and experiments | [50960347493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960347493) | failure | 2026-12-22T03:20:24Z |
| ECC full-window consensus independent holdout | [50960321812](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321812) | success | 2026-12-22T03:08:46Z |
| ECC affine segment distortion audit | [50960321735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321735) | success | 2026-12-22T03:08:39Z |
| ECC full-window boundary consensus audit | [50960321731](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321731) | success | 2026-12-22T03:08:41Z |
| ECC missing boundary observations audit | [50960321718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321718) | success | 2026-12-22T03:08:51Z |
| ECC boundary discovery with spurious observations | [50960321733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321733) | success | 2026-12-22T03:08:40Z |
| ECC math validation and experiments | [50960321754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50960321754) | failure | 2026-12-22T03:20:19Z |
| ECC affine segment distortion audit | [50959395013](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395013) | success | 2026-12-22T03:02:36Z |
| ECC full-window boundary consensus audit | [50959395030](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395030) | success | 2026-12-22T03:02:38Z |
| ECC missing boundary observations audit | [50959395036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395036) | success | 2026-12-22T03:02:34Z |
| ECC boundary discovery with spurious observations | [50959395148](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395148) | success | 2026-12-22T03:02:40Z |
| ECC full-window consensus independent holdout | [50959395057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395057) | success | 2026-12-22T03:02:44Z |
| ECC math validation and experiments | [50959395029](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50959395029) | success | 2026-12-22T03:19:31Z |
| ECC math validation and experiments | [50955542578](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542578) | failure | 2026-12-22T02:47:08Z |
| ECC full-window boundary consensus audit | [50955542477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542477) | success | 2026-12-22T02:37:11Z |
| ECC full-window consensus independent holdout | [50955542501](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542501) | success | 2026-12-22T02:37:22Z |
| ECC boundary discovery with spurious observations | [50955542511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542511) | success | 2026-12-22T02:37:14Z |
| ECC affine segment distortion audit | [50955542680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542680) | success | 2026-12-22T02:37:02Z |
| ECC missing boundary observations audit | [50955542752](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955542752) | success | 2026-12-22T02:37:05Z |
| ECC math validation and experiments | [50955466656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466656) | success | 2026-12-22T02:52:32Z |
| ECC affine segment distortion audit | [50955466572](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466572) | success | 2026-12-22T02:36:24Z |
| ECC missing boundary observations audit | [50955466701](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466701) | success | 2026-12-22T02:36:30Z |
| ECC full-window boundary consensus audit | [50955466771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466771) | success | 2026-12-22T02:36:31Z |
| ECC boundary discovery with spurious observations | [50955466528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466528) | success | 2026-12-22T02:36:33Z |
| ECC full-window consensus independent holdout | [50955466659](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955466659) | success | 2026-12-22T02:36:38Z |
| ECC math validation and experiments | [50955302847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302847) | failure | 2026-12-22T02:47:03Z |
| ECC missing boundary observations audit | [50955302684](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302684) | success | 2026-12-22T02:35:32Z |
| ECC affine segment distortion audit | [50955302702](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302702) | success | 2026-12-22T02:35:33Z |
| ECC full-window consensus independent holdout | [50955302743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302743) | success | 2026-12-22T02:35:34Z |
| ECC full-window boundary consensus audit | [50955302628](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302628) | success | 2026-12-22T02:35:26Z |
| ECC boundary discovery with spurious observations | [50955302690](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50955302690) | success | 2026-12-22T02:35:42Z |
| ECC boundary discovery with spurious observations | [50834030872](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030872) | success | 2026-12-21T15:28:42Z |
| ECC full-window boundary consensus audit | [50834030882](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030882) | success | 2026-12-21T15:27:59Z |
| ECC missing boundary observations audit | [50834031193](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834031193) | success | 2026-12-21T15:28:03Z |
| ECC affine segment distortion audit | [50834030795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030795) | success | 2026-12-21T15:28:14Z |
| ECC full-window consensus independent holdout | [50834030834](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030834) | success | 2026-12-21T15:28:47Z |
| ECC math validation and experiments | [50834030811](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50834030811) | failure | 2026-12-21T15:47:03Z |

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

- JSON parse run=50960377283 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50960377283 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50960377283 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50960377283 name=ecc-trajectory-scale-audit-50960377283
- JSON parse run=50960377283 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50960377283 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50960377283 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50960377283 name=ecc-seven-piece-quantization-robustness-50960377283
- JSON parse run=50960363850 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50960363850 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50960363850 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50960363850 name=ecc-seven-piece-quantization-robustness-50960363850
- JSON parse run=50960363850 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50960363850 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50960363850 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50960363850 name=ecc-trajectory-scale-audit-50960363850
- JSON parse run=50960347493 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50960347493 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50960347493 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50960347493 name=ecc-seven-piece-quantization-robustness-50960347493
- JSON parse run=50960347493 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50960347493 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50960347493 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50960347493 name=ecc-trajectory-scale-audit-50960347493
- JSON parse run=50960321754 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50960321754 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50960321754 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50960321754 name=ecc-seven-piece-quantization-robustness-50960321754
- JSON parse run=50960321754 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50960321754 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
