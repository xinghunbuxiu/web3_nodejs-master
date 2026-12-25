# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 07:23 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**51**
- JSON 文件：**276**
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
| ECC full-window consensus independent holdout | [51744992746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992746) | success | 2026-12-25T07:10:05Z |
| ECC full-window boundary consensus audit | [51744992819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992819) | success | 2026-12-25T07:10:06Z |
| ECC missing boundary observations audit | [51744992743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992743) | success | 2026-12-25T07:09:42Z |
| ECC boundary discovery with spurious observations | [51744992752](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992752) | success | 2026-12-25T07:09:45Z |
| ECC affine segment distortion audit | [51744992733](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992733) | success | 2026-12-25T07:09:58Z |
| ECC math validation and experiments | [51744992794](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744992794) | in_progress | 2026-12-25T07:20:52Z |
| ECC boundary discovery with spurious observations | [51744987533](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987533) | success | 2026-12-25T07:09:31Z |
| ECC missing boundary observations audit | [51744987532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987532) | success | 2026-12-25T07:09:32Z |
| ECC affine segment distortion audit | [51744987585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987585) | success | 2026-12-25T07:09:22Z |
| ECC full-window consensus independent holdout | [51744987523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987523) | success | 2026-12-25T07:09:40Z |
| ECC math validation and experiments | [51744987513](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987513) | in_progress | 2026-12-25T07:09:35Z |
| ECC full-window boundary consensus audit | [51744987554](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744987554) | success | 2026-12-25T07:09:41Z |
| ECC boundary discovery with spurious observations | [51744419719](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419719) | success | 2026-12-25T07:05:26Z |
| ECC full-window boundary consensus audit | [51744419679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419679) | success | 2026-12-25T07:05:18Z |
| ECC affine segment distortion audit | [51744419764](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419764) | success | 2026-12-25T07:05:34Z |
| ECC full-window consensus independent holdout | [51744419663](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419663) | success | 2026-12-25T07:05:49Z |
| ECC missing boundary observations audit | [51744419758](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419758) | success | 2026-12-25T07:05:38Z |
| ECC math validation and experiments | [51744419669](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744419669) | success | 2026-12-25T07:14:35Z |
| ECC boundary discovery with spurious observations | [51744137253](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137253) | success | 2026-12-25T07:03:17Z |
| ECC missing boundary observations audit | [51744137263](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137263) | success | 2026-12-25T07:03:36Z |
| ECC full-window consensus independent holdout | [51744137199](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137199) | success | 2026-12-25T07:03:42Z |
| ECC full-window boundary consensus audit | [51744137219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137219) | success | 2026-12-25T07:03:29Z |
| ECC math validation and experiments | [51744137660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137660) | failure | 2026-12-25T07:14:39Z |
| ECC affine segment distortion audit | [51744137150](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744137150) | success | 2026-12-25T07:03:22Z |
| ECC full-window consensus independent holdout | [51744042748](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042748) | success | 2026-12-25T07:02:38Z |
| ECC full-window boundary consensus audit | [51744042738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042738) | success | 2026-12-25T07:02:22Z |
| ECC affine segment distortion audit | [51744042784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042784) | success | 2026-12-25T07:03:03Z |
| ECC missing boundary observations audit | [51744042819](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042819) | success | 2026-12-25T07:03:41Z |
| ECC boundary discovery with spurious observations | [51744042724](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042724) | success | 2026-12-25T07:02:56Z |
| ECC math validation and experiments | [51744042800](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744042800) | failure | 2026-12-25T07:18:11Z |
| ECC missing boundary observations audit | [51744037052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744037052) | success | 2026-12-25T07:02:44Z |
| ECC full-window consensus independent holdout | [51744037117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744037117) | success | 2026-12-25T07:02:29Z |
| ECC affine segment distortion audit | [51744037074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744037074) | success | 2026-12-25T07:02:24Z |
| ECC full-window boundary consensus audit | [51744036983](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744036983) | success | 2026-12-25T07:02:26Z |
| ECC boundary discovery with spurious observations | [51744036988](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744036988) | success | 2026-12-25T07:02:19Z |
| ECC math validation and experiments | [51744037064](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51744037064) | success | 2026-12-25T07:13:50Z |
| ECC math validation and experiments | [51743267670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267670) | success | 2026-12-25T07:11:06Z |
| ECC affine segment distortion audit | [51743267725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267725) | success | 2026-12-25T06:56:30Z |
| ECC full-window consensus independent holdout | [51743267689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267689) | success | 2026-12-25T06:56:47Z |
| ECC boundary discovery with spurious observations | [51743267709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267709) | success | 2026-12-25T06:56:36Z |
| ECC missing boundary observations audit | [51743267791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267791) | success | 2026-12-25T06:56:33Z |
| ECC full-window boundary consensus audit | [51743267650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267650) | success | 2026-12-25T06:56:35Z |
| ECC math validation and experiments | [51743262687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262687) | failure | 2026-12-25T07:11:37Z |
| ECC full-window consensus independent holdout | [51743262696](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262696) | success | 2026-12-25T06:56:28Z |
| ECC affine segment distortion audit | [51743262713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262713) | success | 2026-12-25T06:56:12Z |
| ECC missing boundary observations audit | [51743262666](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262666) | success | 2026-12-25T06:56:14Z |
| ECC boundary discovery with spurious observations | [51743262689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262689) | success | 2026-12-25T06:56:19Z |
| ECC full-window boundary consensus audit | [51743262737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262737) | success | 2026-12-25T06:56:19Z |
| ECC math validation and experiments | [51741652594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652594) | success | 2026-12-25T06:55:50Z |
| ECC full-window consensus independent holdout | [51741652629](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652629) | success | 2026-12-25T06:44:18Z |
| ECC boundary discovery with spurious observations | [51741652548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652548) | success | 2026-12-25T06:44:18Z |
| ECC affine segment distortion audit | [51741652600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652600) | success | 2026-12-25T06:44:02Z |
| ECC missing boundary observations audit | [51741652532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652532) | success | 2026-12-25T06:44:01Z |
| ECC full-window boundary consensus audit | [51741652545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652545) | success | 2026-12-25T06:43:58Z |
| ECC missing boundary observations audit | [51741648402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648402) | success | 2026-12-25T06:43:42Z |
| ECC affine segment distortion audit | [51741648364](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648364) | success | 2026-12-25T06:43:47Z |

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

- JSON parse run=51744992794 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51744992794 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51744992794 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51744992794 name=ecc-seven-piece-quantization-robustness-51744992794
- JSON parse run=51744992794 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51744992794 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51744992794 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51744992794 name=ecc-trajectory-scale-audit-51744992794
- JSON parse run=51744992794 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51744992794 name=ecc-source-seven-piece-visualization-51744992794
- JSON parse run=51744987513 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51744987513 name=ecc-source-seven-piece-visualization-51744987513
- JSON parse run=51744987513 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51744987513 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51744987513 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51744987513 name=ecc-trajectory-scale-audit-51744987513
- JSON parse run=51744419669 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51744419669 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51744419669 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51744419669 name=ecc-trajectory-scale-audit-51744419669
- JSON parse run=51744419669 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51744419669 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51744419669 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51744419669 name=ecc-seven-piece-quantization-robustness-51744419669
- JSON parse run=51744419669 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51744419669 name=ecc-source-seven-piece-visualization-51744419669
- JSON parse run=51744137660 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51744137660 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- JSON parse run=51744137660 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- Artifact contained no JSON run=51744137660 name=ecc-seven-piece-quantization-robustness-51744137660
