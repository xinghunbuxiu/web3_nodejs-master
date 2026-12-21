# ECC 研究进展（自动汇总）

> 生成时间：2026-12-21 15:09 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**49**
- JSON 文件：**164**
- 原始记录：**33481**
- 有效记录：**3552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1028 | 69.4% | 1.00 |
| 4 | 1000 | 91.3% | 1.00 |
| 5 | 892 | 97.5% | 1.00 |
| 6 | 632 | 98.7% | 1.00 |

- 总体 Top-1：**87.8%**（3120/3552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.4%**（2407/2524）
- 错误排名中 score margin 为 0：**384/432**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**1000**
- 接受：**713**；拒绝：**287**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（713/713）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 248 | 161 | 100.0% |
| 4 | 308 | 242 | 100.0% |
| 5 | 240 | 177 | 100.0% |
| 6 | 204 | 133 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC boundary discovery with spurious observations | [50830189569](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189569) | success | 2026-12-21T15:08:49Z |
| ECC affine segment distortion audit | [50830189381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189381) | success | 2026-12-21T15:08:46Z |
| ECC full-window consensus independent holdout | [50830189479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189479) | in_progress | 2026-12-21T15:08:32Z |
| ECC math validation and experiments | [50830189472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189472) | in_progress | 2026-12-21T15:08:51Z |
| ECC full-window boundary consensus audit | [50830189454](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189454) | in_progress | 2026-12-21T15:08:44Z |
| ECC missing boundary observations audit | [50830189462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50830189462) | success | 2026-12-21T15:08:48Z |
| ECC affine segment distortion audit | [50829326201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829326201) | success | 2026-12-21T15:04:55Z |
| ECC math validation and experiments | [50829323839](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829323839) | in_progress | 2026-12-21T15:04:48Z |
| ECC missing boundary observations audit | [50829323879](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829323879) | success | 2026-12-21T15:04:47Z |
| ECC full-window consensus independent holdout | [50829323918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829323918) | success | 2026-12-21T15:05:08Z |
| ECC full-window boundary consensus audit | [50829323783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829323783) | success | 2026-12-21T15:04:59Z |
| ECC boundary discovery with spurious observations | [50829323917](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829323917) | success | 2026-12-21T15:04:51Z |
| ECC missing boundary observations audit | [50829296097](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829296097) | success | 2026-12-21T15:04:27Z |
| ECC full-window consensus independent holdout | [50829296277](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829296277) | success | 2026-12-21T15:04:36Z |
| ECC boundary discovery with spurious observations | [50829295905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829295905) | success | 2026-12-21T15:04:39Z |
| ECC full-window boundary consensus audit | [50829295847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829295847) | success | 2026-12-21T15:04:25Z |
| ECC affine segment distortion audit | [50829295911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829295911) | success | 2026-12-21T15:04:25Z |
| ECC math validation and experiments | [50829296400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829296400) | in_progress | 2026-12-21T15:04:13Z |
| ECC missing boundary observations audit | [50829197638](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829197638) | success | 2026-12-21T15:03:58Z |
| ECC full-window consensus independent holdout | [50829197730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829197730) | success | 2026-12-21T15:04:05Z |
| ECC affine segment distortion audit | [50829197777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829197777) | success | 2026-12-21T15:04:14Z |
| ECC boundary discovery with spurious observations | [50829197752](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829197752) | success | 2026-12-21T15:03:58Z |
| ECC full-window boundary consensus audit | [50829197778](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829197778) | success | 2026-12-21T15:03:53Z |
| ECC boundary discovery with spurious observations | [50829028921](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829028921) | success | 2026-12-21T15:03:03Z |
| ECC affine segment distortion audit | [50829028808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829028808) | success | 2026-12-21T15:03:05Z |
| ECC full-window consensus independent holdout | [50829028850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829028850) | success | 2026-12-21T15:03:20Z |
| ECC math validation and experiments | [50829028933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829028933) | in_progress | 2026-12-21T15:03:06Z |
| ECC full-window boundary consensus audit | [50829028801](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829028801) | success | 2026-12-21T15:03:07Z |
| ECC missing boundary observations audit | [50829029161](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50829029161) | success | 2026-12-21T15:03:04Z |
| ECC affine segment distortion audit | [50828954766](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828954766) | success | 2026-12-21T15:02:44Z |
| ECC full-window boundary consensus audit | [50828955000](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828955000) | success | 2026-12-21T15:03:00Z |
| ECC full-window consensus independent holdout | [50828954485](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828954485) | success | 2026-12-21T15:02:49Z |
| ECC missing boundary observations audit | [50828954477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828954477) | success | 2026-12-21T15:02:41Z |
| ECC math validation and experiments | [50828954474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828954474) | in_progress | 2026-12-21T15:02:28Z |
| ECC boundary discovery with spurious observations | [50828954558](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828954558) | success | 2026-12-21T15:02:39Z |
| ECC boundary discovery with spurious observations | [50828730528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730528) | success | 2026-12-21T15:01:32Z |
| ECC missing boundary observations audit | [50828730357](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730357) | success | 2026-12-21T15:01:37Z |
| ECC affine segment distortion audit | [50828730376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730376) | success | 2026-12-21T15:01:36Z |
| ECC full-window boundary consensus audit | [50828730317](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730317) | success | 2026-12-21T15:01:32Z |
| ECC full-window consensus independent holdout | [50828730389](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730389) | success | 2026-12-21T15:01:46Z |
| ECC math validation and experiments | [50828730355](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50828730355) | in_progress | 2026-12-21T15:01:21Z |
| ECC full-window consensus independent holdout | [50827102011](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827102011) | success | 2026-12-21T14:53:27Z |
| ECC missing boundary observations audit | [50827101889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827101889) | success | 2026-12-21T14:53:31Z |
| ECC affine segment distortion audit | [50827102008](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827102008) | success | 2026-12-21T14:53:12Z |
| ECC full-window boundary consensus audit | [50827101851](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827101851) | success | 2026-12-21T14:53:13Z |
| ECC boundary discovery with spurious observations | [50827101843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827101843) | success | 2026-12-21T14:53:15Z |
| ECC math validation and experiments | [50827102155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827102155) | in_progress | 2026-12-21T15:08:51Z |
| ECC full-window boundary consensus audit | [50827082944](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827082944) | success | 2026-12-21T14:53:20Z |
| ECC missing boundary observations audit | [50827082999](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827082999) | success | 2026-12-21T14:53:09Z |
| ECC affine segment distortion audit | [50827083050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827083050) | success | 2026-12-21T14:53:03Z |
| ECC boundary discovery with spurious observations | [50827082927](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827082927) | success | 2026-12-21T14:53:04Z |
| ECC full-window consensus independent holdout | [50827082954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827082954) | success | 2026-12-21T14:53:15Z |
| ECC math validation and experiments | [50827082967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50827082967) | in_progress | 2026-12-21T15:07:31Z |
| ECC missing boundary observations audit | [50826795584](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795584) | success | 2026-12-21T14:51:39Z |
| ECC math validation and experiments | [50826795647](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795647) | failure | 2026-12-21T15:00:26Z |
| ECC boundary discovery with spurious observations | [50826795445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795445) | success | 2026-12-21T14:51:37Z |
| ECC full-window consensus independent holdout | [50826795548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795548) | success | 2026-12-21T14:51:48Z |
| ECC full-window boundary consensus audit | [50826795529](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795529) | success | 2026-12-21T14:51:35Z |
| ECC affine segment distortion audit | [50826795468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50826795468) | success | 2026-12-21T14:51:53Z |
| ECC full-window consensus independent holdout | [50824647469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50824647469) | success | 2026-12-21T14:40:50Z |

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

- JSON parse run=50829323839 confidence-gate-summary.json: Extra data: line 16076 column 2 (char 372724)
- Artifact contained no JSON run=50829323839 name=ecc-confidence-gate-confirmation-50829323839
- JSON parse run=50829296400 confidence-gate-summary.json: Extra data: line 16076 column 2 (char 372724)
- Artifact contained no JSON run=50829296400 name=ecc-confidence-gate-confirmation-50829296400
- JSON parse run=50829028933 confidence-gate-summary.json: Extra data: line 16076 column 2 (char 372724)
- Artifact contained no JSON run=50829028933 name=ecc-confidence-gate-confirmation-50829028933
- JSON parse run=50828730355 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50828730355 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50828730355 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50828730355 name=ecc-trajectory-scale-audit-50828730355
- JSON parse run=50827102155 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50827102155 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50827102155 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50827102155 name=ecc-trajectory-scale-audit-50827102155
- JSON parse run=50827102155 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50827102155 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50827102155 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50827102155 name=ecc-seven-piece-quantization-robustness-50827102155
- JSON parse run=50827102155 confidence-gate-summary.json: Extra data: line 16076 column 2 (char 372724)
- Artifact contained no JSON run=50827102155 name=ecc-confidence-gate-confirmation-50827102155
- JSON parse run=50827082967 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50827082967 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=50827082967 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=50827082967 name=ecc-seven-piece-quantization-robustness-50827082967
- JSON parse run=50827082967 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=50827082967 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=50827082967 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=50827082967 name=ecc-trajectory-scale-audit-50827082967
- JSON parse run=50826795647 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=50826795647 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
