# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 06:42 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**49**
- JSON 文件：**236**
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
| ECC full-window consensus independent holdout | [51527694233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694233) | success | 2026-12-24T06:34:48Z |
| ECC full-window boundary consensus audit | [51527694301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694301) | success | 2026-12-24T06:34:39Z |
| ECC boundary discovery with spurious observations | [51527694275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694275) | success | 2026-12-24T06:35:01Z |
| ECC missing boundary observations audit | [51527694283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694283) | success | 2026-12-24T06:34:52Z |
| ECC math validation and experiments | [51527694260](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694260) | in_progress | 2026-12-24T06:34:53Z |
| ECC affine segment distortion audit | [51527694234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527694234) | success | 2026-12-24T06:34:43Z |
| ECC full-window boundary consensus audit | [51527688660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688660) | success | 2026-12-24T06:34:19Z |
| ECC math validation and experiments | [51527688808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688808) | in_progress | 2026-12-24T06:34:25Z |
| ECC full-window consensus independent holdout | [51527688816](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688816) | success | 2026-12-24T06:34:46Z |
| ECC missing boundary observations audit | [51527688643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688643) | success | 2026-12-24T06:34:26Z |
| ECC affine segment distortion audit | [51527688720](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688720) | success | 2026-12-24T06:34:38Z |
| ECC boundary discovery with spurious observations | [51527688761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527688761) | success | 2026-12-24T06:34:20Z |
| ECC full-window boundary consensus audit | [51527477960](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527477960) | success | 2026-12-24T06:32:58Z |
| ECC affine segment distortion audit | [51527478048](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527478048) | success | 2026-12-24T06:33:24Z |
| ECC full-window consensus independent holdout | [51527478047](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527478047) | success | 2026-12-24T06:33:14Z |
| ECC boundary discovery with spurious observations | [51527478060](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527478060) | success | 2026-12-24T06:33:14Z |
| ECC missing boundary observations audit | [51527478020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527478020) | success | 2026-12-24T06:32:56Z |
| ECC math validation and experiments | [51527478036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527478036) | in_progress | 2026-12-24T06:41:08Z |
| ECC missing boundary observations audit | [51527472847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472847) | success | 2026-12-24T06:33:00Z |
| ECC affine segment distortion audit | [51527472838](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472838) | success | 2026-12-24T06:33:03Z |
| ECC full-window consensus independent holdout | [51527472850](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472850) | success | 2026-12-24T06:33:04Z |
| ECC boundary discovery with spurious observations | [51527472837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472837) | success | 2026-12-24T06:32:52Z |
| ECC full-window boundary consensus audit | [51527472915](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472915) | success | 2026-12-24T06:32:53Z |
| ECC math validation and experiments | [51527472886](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51527472886) | in_progress | 2026-12-24T06:32:45Z |
| ECC full-window boundary consensus audit | [51517097977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097977) | success | 2026-12-24T05:22:56Z |
| ECC boundary discovery with spurious observations | [51517097989](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097989) | success | 2026-12-24T05:23:37Z |
| ECC full-window consensus independent holdout | [51517097957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097957) | success | 2026-12-24T05:24:09Z |
| ECC affine segment distortion audit | [51517097953](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097953) | success | 2026-12-24T05:23:22Z |
| ECC missing boundary observations audit | [51517097884](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097884) | success | 2026-12-24T05:24:14Z |
| ECC math validation and experiments | [51517097932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517097932) | failure | 2026-12-24T05:39:53Z |
| ECC math validation and experiments | [51517092468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092468) | failure | 2026-12-24T05:43:21Z |
| ECC full-window boundary consensus audit | [51517092481](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092481) | success | 2026-12-24T05:22:57Z |
| ECC missing boundary observations audit | [51517092490](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092490) | success | 2026-12-24T05:23:07Z |
| ECC affine segment distortion audit | [51517092484](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092484) | success | 2026-12-24T05:23:11Z |
| ECC boundary discovery with spurious observations | [51517092607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092607) | success | 2026-12-24T05:23:03Z |
| ECC full-window consensus independent holdout | [51517092479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51517092479) | success | 2026-12-24T05:24:13Z |
| ECC math validation and experiments | [51516618967](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618967) | success | 2026-12-24T05:42:55Z |
| ECC full-window consensus independent holdout | [51516618926](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618926) | success | 2026-12-24T05:22:20Z |
| ECC boundary discovery with spurious observations | [51516618952](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618952) | success | 2026-12-24T05:20:36Z |
| ECC full-window boundary consensus audit | [51516618914](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618914) | success | 2026-12-24T05:21:41Z |
| ECC missing boundary observations audit | [51516618936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516618936) | success | 2026-12-24T05:21:28Z |
| ECC affine segment distortion audit | [51516619057](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516619057) | success | 2026-12-24T05:22:14Z |
| ECC boundary discovery with spurious observations | [51516614327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614327) | success | 2026-12-24T05:20:32Z |
| ECC full-window boundary consensus audit | [51516614301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614301) | success | 2026-12-24T05:21:05Z |
| ECC affine segment distortion audit | [51516614345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614345) | success | 2026-12-24T05:22:03Z |
| ECC missing boundary observations audit | [51516614316](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614316) | success | 2026-12-24T05:21:40Z |
| ECC full-window consensus independent holdout | [51516614273](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614273) | success | 2026-12-24T05:21:39Z |
| ECC math validation and experiments | [51516614333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516614333) | success | 2026-12-24T05:35:58Z |
| ECC missing boundary observations audit | [51516586954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586954) | success | 2026-12-24T05:20:44Z |
| ECC full-window consensus independent holdout | [51516586829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586829) | success | 2026-12-24T05:21:09Z |
| ECC affine segment distortion audit | [51516586911](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586911) | success | 2026-12-24T05:21:48Z |
| ECC full-window boundary consensus audit | [51516586862](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586862) | success | 2026-12-24T05:20:04Z |
| ECC boundary discovery with spurious observations | [51516587190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516587190) | success | 2026-12-24T05:20:25Z |
| ECC math validation and experiments | [51516586906](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516586906) | success | 2026-12-24T05:38:26Z |
| ECC affine segment distortion audit | [51516582253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51516582253) | success | 2026-12-24T05:21:34Z |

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

- JSON parse run=51527694260 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51527694260 name=ecc-source-seven-piece-visualization-51527694260
- JSON parse run=51527694260 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51527694260 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51527694260 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51527694260 name=ecc-trajectory-scale-audit-51527694260
- JSON parse run=51527688808 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51527688808 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51527688808 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51527688808 name=ecc-trajectory-scale-audit-51527688808
- JSON parse run=51527688808 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51527688808 name=ecc-source-seven-piece-visualization-51527688808
- JSON parse run=51527478036 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51527478036 name=ecc-source-seven-piece-visualization-51527478036
- JSON parse run=51527478036 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51527478036 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51527478036 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51527478036 name=ecc-trajectory-scale-audit-51527478036
- JSON parse run=51527478036 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51527478036 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51527478036 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51527478036 name=ecc-seven-piece-quantization-robustness-51527478036
- JSON parse run=51527472886 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51527472886 name=ecc-source-seven-piece-visualization-51527472886
- JSON parse run=51517097932 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51517097932 name=ecc-source-seven-piece-visualization-51517097932
- JSON parse run=51517097932 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51517097932 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51517097932 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51517097932 name=ecc-seven-piece-quantization-robustness-51517097932
