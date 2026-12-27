# ECC 研究进展（自动汇总）

> 生成时间：2026-12-27 06:29 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**56**
- 成功运行：**48**
- JSON 文件：**274**
- 原始记录：**40769**
- 有效记录：**10552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2764 | 71.4% | 1.00 |
| 4 | 3156 | 91.7% | 1.00 |
| 5 | 2572 | 97.0% | 1.00 |
| 6 | 2060 | 97.9% | 1.00 |

- 总体 Top-1：**88.9%**（9378/10552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（7405/7788）
- 错误排名中 score margin 为 0：**1049/1174**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**8000**
- 接受：**5704**；拒绝：**2296**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（5704/5704）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1984 | 1288 | 100.0% |
| 4 | 2464 | 1936 | 100.0% |
| 5 | 1920 | 1416 | 100.0% |
| 6 | 1632 | 1064 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [52067363673](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363673) | success | 2026-12-27T06:13:35Z |
| ECC full-window boundary consensus audit | [52067363767](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363767) | success | 2026-12-27T06:13:32Z |
| ECC affine segment distortion audit | [52067363735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363735) | success | 2026-12-27T06:13:41Z |
| ECC boundary discovery with spurious observations | [52067363754](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363754) | success | 2026-12-27T06:13:48Z |
| ECC missing boundary observations audit | [52067363671](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363671) | success | 2026-12-27T06:13:47Z |
| ECC math validation and experiments | [52067363678](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067363678) | in_progress | 2026-12-27T06:27:53Z |
| ECC missing boundary observations audit | [52067085085](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085085) | success | 2026-12-27T06:10:50Z |
| ECC full-window boundary consensus audit | [52067085045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085045) | success | 2026-12-27T06:11:04Z |
| ECC boundary discovery with spurious observations | [52067085078](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085078) | success | 2026-12-27T06:11:04Z |
| ECC affine segment distortion audit | [52067085060](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085060) | success | 2026-12-27T06:11:10Z |
| ECC full-window consensus independent holdout | [52067085110](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085110) | success | 2026-12-27T06:11:23Z |
| ECC math validation and experiments | [52067085052](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067085052) | failure | 2026-12-27T06:23:06Z |
| ECC full-window boundary consensus audit | [52067080739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080739) | success | 2026-12-27T06:10:50Z |
| ECC missing boundary observations audit | [52067080570](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080570) | success | 2026-12-27T06:10:55Z |
| ECC full-window consensus independent holdout | [52067080583](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080583) | success | 2026-12-27T06:10:59Z |
| ECC affine segment distortion audit | [52067080579](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080579) | success | 2026-12-27T06:10:43Z |
| ECC boundary discovery with spurious observations | [52067080709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080709) | success | 2026-12-27T06:11:00Z |
| ECC math validation and experiments | [52067080568](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52067080568) | failure | 2026-12-27T06:23:21Z |
| ECC missing boundary observations audit | [52066899360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899360) | success | 2026-12-27T06:09:00Z |
| ECC full-window boundary consensus audit | [52066899352](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899352) | success | 2026-12-27T06:09:03Z |
| ECC boundary discovery with spurious observations | [52066899327](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899327) | success | 2026-12-27T06:09:15Z |
| ECC affine segment distortion audit | [52066899356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899356) | success | 2026-12-27T06:09:20Z |
| ECC full-window consensus independent holdout | [52066899331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899331) | success | 2026-12-27T06:09:28Z |
| ECC math validation and experiments | [52066899329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066899329) | failure | 2026-12-27T06:26:34Z |
| ECC affine segment distortion audit | [52066896250](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896250) | success | 2026-12-27T06:09:00Z |
| ECC full-window boundary consensus audit | [52066896322](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896322) | success | 2026-12-27T06:09:02Z |
| ECC missing boundary observations audit | [52066896305](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896305) | success | 2026-12-27T06:09:01Z |
| ECC full-window consensus independent holdout | [52066896248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896248) | success | 2026-12-27T06:09:12Z |
| ECC boundary discovery with spurious observations | [52066896269](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896269) | success | 2026-12-27T06:09:09Z |
| ECC math validation and experiments | [52066896261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52066896261) | failure | 2026-12-27T06:20:43Z |
| ECC full-window boundary consensus audit | [52064380438](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380438) | success | 2026-12-27T05:43:54Z |
| ECC affine segment distortion audit | [52064380578](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380578) | success | 2026-12-27T05:44:04Z |
| ECC boundary discovery with spurious observations | [52064380453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380453) | success | 2026-12-27T05:44:02Z |
| ECC missing boundary observations audit | [52064380472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380472) | success | 2026-12-27T05:44:04Z |
| ECC full-window consensus independent holdout | [52064380577](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380577) | success | 2026-12-27T05:44:27Z |
| ECC math validation and experiments | [52064380459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064380459) | failure | 2026-12-27T05:59:31Z |
| ECC affine segment distortion audit | [52064369300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064369300) | success | 2026-12-27T05:43:40Z |
| ECC full-window consensus independent holdout | [52064369384](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064369384) | success | 2026-12-27T05:43:55Z |
| ECC boundary discovery with spurious observations | [52064369452](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064369452) | success | 2026-12-27T05:43:49Z |
| ECC missing boundary observations audit | [52064369361](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064369361) | success | 2026-12-27T05:43:45Z |
| ECC full-window boundary consensus audit | [52064369311](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064369311) | success | 2026-12-27T05:43:45Z |
| ECC missing boundary observations audit | [52064266738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266738) | success | 2026-12-27T05:42:39Z |
| ECC affine segment distortion audit | [52064266669](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266669) | success | 2026-12-27T05:42:44Z |
| ECC full-window boundary consensus audit | [52064266736](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266736) | success | 2026-12-27T05:42:44Z |
| ECC boundary discovery with spurious observations | [52064266674](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266674) | success | 2026-12-27T05:42:46Z |
| ECC full-window consensus independent holdout | [52064266676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266676) | success | 2026-12-27T05:42:58Z |
| ECC math validation and experiments | [52064266763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52064266763) | failure | 2026-12-27T05:59:47Z |
| ECC full-window boundary consensus audit | [52063974307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974307) | success | 2026-12-27T05:40:04Z |
| ECC boundary discovery with spurious observations | [52063974329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974329) | success | 2026-12-27T05:40:06Z |
| ECC full-window consensus independent holdout | [52063974320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974320) | success | 2026-12-27T05:40:01Z |
| ECC affine segment distortion audit | [52063974314](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974314) | success | 2026-12-27T05:39:58Z |
| ECC missing boundary observations audit | [52063974304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974304) | success | 2026-12-27T05:40:18Z |
| ECC math validation and experiments | [52063974315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063974315) | failure | 2026-12-27T05:52:06Z |
| ECC missing boundary observations audit | [52063970931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063970931) | success | 2026-12-27T05:39:48Z |
| ECC affine segment distortion audit | [52063970870](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063970870) | success | 2026-12-27T05:39:45Z |
| ECC boundary discovery with spurious observations | [52063970887](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52063970887) | success | 2026-12-27T05:39:45Z |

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

- JSON parse run=52067363678 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52067363678 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52067363678 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52067363678 name=ecc-seven-piece-quantization-robustness-52067363678
- JSON parse run=52067363678 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52067363678 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52067363678 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52067363678 name=ecc-trajectory-scale-audit-52067363678
- JSON parse run=52067363678 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52067363678 name=ecc-source-seven-piece-visualization-52067363678
- JSON parse run=52067085052 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52067085052 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52067085052 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52067085052 name=ecc-seven-piece-quantization-robustness-52067085052
- JSON parse run=52067085052 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52067085052 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52067085052 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52067085052 name=ecc-trajectory-scale-audit-52067085052
- JSON parse run=52067085052 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52067085052 name=ecc-source-seven-piece-visualization-52067085052
- JSON parse run=52067080568 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52067080568 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52067080568 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52067080568 name=ecc-trajectory-scale-audit-52067080568
- JSON parse run=52067080568 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52067080568 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52067080568 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52067080568 name=ecc-seven-piece-quantization-robustness-52067080568
- JSON parse run=52067080568 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52067080568 name=ecc-source-seven-piece-visualization-52067080568
