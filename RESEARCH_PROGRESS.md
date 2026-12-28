# ECC 研究进展（自动汇总）

> 生成时间：2026-12-28 03:27 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**43**
- 成功运行：**36**
- JSON 文件：**155**
- 原始记录：**36769**
- 有效记录：**6552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1772 | 70.7% | 1.00 |
| 4 | 1924 | 91.6% | 1.00 |
| 5 | 1612 | 97.1% | 1.00 |
| 6 | 1244 | 98.2% | 1.00 |

- 总体 Top-1：**88.6%**（5802/6552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（4549/4780）
- 错误排名中 score margin 为 0：**669/750**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**4000**
- 接受：**2852**；拒绝：**1148**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2852/2852）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 992 | 644 | 100.0% |
| 4 | 1232 | 968 | 100.0% |
| 5 | 960 | 708 | 100.0% |
| 6 | 816 | 532 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window consensus independent holdout | [52216451678](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451678) | success | 2026-12-28T03:23:58Z |
| ECC affine segment distortion audit | [52216451611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451611) | success | 2026-12-28T03:23:55Z |
| ECC missing boundary observations audit | [52216451672](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451672) | success | 2026-12-28T03:23:43Z |
| ECC full-window boundary consensus audit | [52216451633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451633) | success | 2026-12-28T03:23:37Z |
| ECC boundary discovery with spurious observations | [52216451641](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451641) | success | 2026-12-28T03:23:38Z |
| ECC math validation and experiments | [52216451632](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216451632) | in_progress | 2026-12-28T03:25:02Z |
| ECC affine segment distortion audit | [52216441408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441408) | success | 2026-12-28T03:23:21Z |
| ECC boundary discovery with spurious observations | [52216441494](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441494) | success | 2026-12-28T03:23:21Z |
| ECC full-window consensus independent holdout | [52216441388](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441388) | success | 2026-12-28T03:23:37Z |
| ECC missing boundary observations audit | [52216441462](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441462) | success | 2026-12-28T03:23:35Z |
| ECC full-window boundary consensus audit | [52216441423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441423) | success | 2026-12-28T03:23:26Z |
| ECC math validation and experiments | [52216441391](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52216441391) | in_progress | 2026-12-28T03:24:07Z |
| ECC full-window boundary consensus audit | [52214788695](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788695) | success | 2026-12-28T03:13:06Z |
| ECC full-window consensus independent holdout | [52214788576](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788576) | success | 2026-12-28T03:12:58Z |
| ECC missing boundary observations audit | [52214788534](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788534) | success | 2026-12-28T03:12:46Z |
| ECC boundary discovery with spurious observations | [52214788494](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788494) | success | 2026-12-28T03:12:47Z |
| ECC affine segment distortion audit | [52214788545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788545) | success | 2026-12-28T03:12:41Z |
| ECC math validation and experiments | [52214788775](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214788775) | in_progress | 2026-12-28T03:16:17Z |
| ECC full-window boundary consensus audit | [52214753300](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214753300) | success | 2026-12-28T03:11:56Z |
| ECC affine segment distortion audit | [52214753095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214753095) | success | 2026-12-28T03:11:43Z |
| ECC boundary discovery with spurious observations | [52214752986](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214752986) | success | 2026-12-28T03:11:42Z |
| ECC full-window consensus independent holdout | [52214753257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214753257) | success | 2026-12-28T03:11:48Z |
| ECC missing boundary observations audit | [52214753020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214753020) | success | 2026-12-28T03:12:27Z |
| ECC math validation and experiments | [52214753009](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214753009) | failure | 2026-12-28T03:26:27Z |
| ECC full-window consensus independent holdout | [52214725887](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214725887) | success | 2026-12-28T03:10:48Z |
| ECC missing boundary observations audit | [52214725916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214725916) | success | 2026-12-28T03:10:51Z |
| ECC affine segment distortion audit | [52214726001](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214726001) | success | 2026-12-28T03:10:40Z |
| ECC boundary discovery with spurious observations | [52214725980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214725980) | success | 2026-12-28T03:10:43Z |
| ECC full-window boundary consensus audit | [52214725897](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214725897) | success | 2026-12-28T03:10:43Z |
| ECC math validation and experiments | [52214725888](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214725888) | in_progress | 2026-12-28T03:14:25Z |
| ECC affine segment distortion audit | [52214721280](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721280) | success | 2026-12-28T03:10:14Z |
| ECC boundary discovery with spurious observations | [52214721233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721233) | success | 2026-12-28T03:09:58Z |
| ECC missing boundary observations audit | [52214721248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721248) | success | 2026-12-28T03:10:16Z |
| ECC full-window consensus independent holdout | [52214721316](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721316) | success | 2026-12-28T03:10:08Z |
| ECC full-window boundary consensus audit | [52214721234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721234) | success | 2026-12-28T03:10:08Z |
| ECC math validation and experiments | [52214721235](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214721235) | in_progress | 2026-12-28T03:13:27Z |
| ECC full-window boundary consensus audit | [52214716298](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716298) | success | 2026-12-28T03:09:52Z |
| ECC boundary discovery with spurious observations | [52214716376](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716376) | success | 2026-12-28T03:09:56Z |
| ECC affine segment distortion audit | [52214716337](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716337) | success | 2026-12-28T03:09:51Z |
| ECC full-window consensus independent holdout | [52214716332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716332) | success | 2026-12-28T03:10:01Z |
| ECC missing boundary observations audit | [52214716312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716312) | success | 2026-12-28T03:10:02Z |
| ECC math validation and experiments | [52214716360](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214716360) | in_progress | 2026-12-28T03:26:36Z |
| ECC missing boundary observations audit | [52214603095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/52214603095) | success | 2026-12-28T03:08:59Z |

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

- JSON parse run=52216451632 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52216451632 name=ecc-source-seven-piece-visualization-52216451632
- JSON parse run=52216441391 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52216441391 name=ecc-source-seven-piece-visualization-52216441391
- JSON parse run=52214788775 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52214788775 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52214788775 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52214788775 name=ecc-trajectory-scale-audit-52214788775
- JSON parse run=52214788775 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52214788775 name=ecc-source-seven-piece-visualization-52214788775
- JSON parse run=52214753009 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=52214753009 name=ecc-source-seven-piece-visualization-52214753009
- JSON parse run=52214753009 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52214753009 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52214753009 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52214753009 name=ecc-seven-piece-quantization-robustness-52214753009
- JSON parse run=52214725888 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52214725888 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52214725888 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52214725888 name=ecc-trajectory-scale-audit-52214725888
- JSON parse run=52214725888 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52214725888 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=52214725888 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=52214725888 name=ecc-seven-piece-quantization-robustness-52214725888
- JSON parse run=52214716360 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=52214716360 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=52214716360 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=52214716360 name=ecc-trajectory-scale-audit-52214716360
- JSON parse run=52214716360 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=52214716360 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
