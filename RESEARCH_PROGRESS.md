# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 11:13 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**42**
- 成功运行：**35**
- JSON 文件：**178**
- 原始记录：**35769**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [52279745289](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745289) | success | 2026-12-28T10:57:29Z |
| ECC missing boundary observations audit | [52279745381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745381) | success | 2026-12-28T10:57:44Z |
| ECC full-window consensus independent holdout | [52279745327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745327) | success | 2026-12-28T10:57:23Z |
| ECC boundary discovery with spurious observations | [52279745233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745233) | success | 2026-12-28T10:57:24Z |
| ECC full-window boundary consensus audit | [52279745316](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745316) | success | 2026-12-28T10:57:27Z |
| ECC math validation and experiments | [52279745330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279745330) | in_progress | 2026-12-28T11:12:08Z |
| ECC boundary discovery with spurious observations | [52279727635](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727635) | success | 2026-12-28T10:56:10Z |
| ECC full-window boundary consensus audit | [52279727668](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727668) | success | 2026-12-28T10:56:07Z |
| ECC affine segment distortion audit | [52279727876](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727876) | success | 2026-12-28T10:56:07Z |
| ECC missing boundary observations audit | [52279727764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727764) | success | 2026-12-28T10:56:05Z |
| ECC full-window consensus independent holdout | [52279727607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727607) | success | 2026-12-28T10:56:33Z |
| ECC math validation and experiments | [52279727762](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279727762) | failure | 2026-12-28T11:11:01Z |
| ECC missing boundary observations audit | [52279678281](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678281) | success | 2026-12-28T10:54:57Z |
| ECC boundary discovery with spurious observations | [52279678343](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678343) | success | 2026-12-28T10:55:07Z |
| ECC full-window boundary consensus audit | [52279678252](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678252) | success | 2026-12-28T10:55:10Z |
| ECC full-window consensus independent holdout | [52279678311](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678311) | success | 2026-12-28T10:55:12Z |
| ECC affine segment distortion audit | [52279678240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678240) | success | 2026-12-28T10:55:20Z |
| ECC math validation and experiments | [52279678345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279678345) | in_progress | 2026-12-28T10:59:34Z |
| ECC missing boundary observations audit | [52279656064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279656064) | success | 2026-12-28T10:53:54Z |
| ECC boundary discovery with spurious observations | [52279655877](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279655877) | success | 2026-12-28T10:53:54Z |
| ECC full-window consensus independent holdout | [52279655825](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279655825) | success | 2026-12-28T10:54:11Z |
| ECC affine segment distortion audit | [52279655956](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279655956) | success | 2026-12-28T10:54:07Z |
| ECC full-window boundary consensus audit | [52279656059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279656059) | success | 2026-12-28T10:54:07Z |
| ECC math validation and experiments | [52279655957](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279655957) | failure | 2026-12-28T11:09:21Z |
| ECC full-window boundary consensus audit | [52279631386](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631386) | success | 2026-12-28T10:53:14Z |
| ECC affine segment distortion audit | [52279631414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631414) | success | 2026-12-28T10:53:05Z |
| ECC missing boundary observations audit | [52279631470](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631470) | success | 2026-12-28T10:53:12Z |
| ECC full-window consensus independent holdout | [52279631418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631418) | success | 2026-12-28T10:53:04Z |
| ECC boundary discovery with spurious observations | [52279631394](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631394) | success | 2026-12-28T10:53:01Z |
| ECC math validation and experiments | [52279631563](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279631563) | failure | 2026-12-28T11:07:22Z |
| ECC full-window consensus independent holdout | [52279466136](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279466136) | success | 2026-12-28T10:52:14Z |
| ECC full-window boundary consensus audit | [52279466053](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279466053) | success | 2026-12-28T10:52:06Z |
| ECC boundary discovery with spurious observations | [52279466039](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279466039) | success | 2026-12-28T10:52:09Z |
| ECC affine segment distortion audit | [52279465945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279465945) | success | 2026-12-28T10:52:07Z |
| ECC missing boundary observations audit | [52279466043](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279466043) | success | 2026-12-28T10:52:21Z |
| ECC math validation and experiments | [52279465936](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279465936) | failure | 2026-12-28T11:11:04Z |
| ECC missing boundary observations audit | [52279452173](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452173) | success | 2026-12-28T10:51:08Z |
| ECC boundary discovery with spurious observations | [52279452224](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452224) | success | 2026-12-28T10:51:12Z |
| ECC full-window boundary consensus audit | [52279452280](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452280) | success | 2026-12-28T10:51:22Z |
| ECC affine segment distortion audit | [52279452223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452223) | success | 2026-12-28T10:51:35Z |
| ECC full-window consensus independent holdout | [52279452233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452233) | success | 2026-12-28T10:51:25Z |
| ECC math validation and experiments | [52279452189](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52279452189) | failure | 2026-12-28T11:03:37Z |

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

- JSON parse run=52279745330 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52279745330 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52279745330 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52279745330 name=ecc-seven-piece-quantization-robustness-52279745330
- JSON parse run=52279745330 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52279745330 name=ecc-source-seven-piece-visualization-52279745330
- JSON parse run=52279727762 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52279727762 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52279727762 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52279727762 name=ecc-seven-piece-quantization-robustness-52279727762
- JSON parse run=52279678345 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52279678345 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52279678345 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52279678345 name=ecc-seven-piece-quantization-robustness-52279678345
- JSON parse run=52279678345 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52279678345 name=ecc-source-seven-piece-visualization-52279678345
- JSON parse run=52279655957 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52279655957 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52279655957 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52279655957 name=ecc-seven-piece-quantization-robustness-52279655957
- JSON parse run=52279655957 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52279655957 name=ecc-source-seven-piece-visualization-52279655957
- JSON parse run=52279631563 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52279631563 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52279631563 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52279631563 name=ecc-seven-piece-quantization-robustness-52279631563
- JSON parse run=52279631563 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52279631563 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52279631563 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52279631563 name=ecc-trajectory-scale-audit-52279631563
