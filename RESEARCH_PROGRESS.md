# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 15:15 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**47**
- JSON 文件：**181**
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
| ECC math validation and experiments | [51092547771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092547771) | queued | 2026-12-22T15:13:22Z |
| ECC full-window consensus independent holdout | [51092547777](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092547777) | in_progress | 2026-12-22T15:13:49Z |
| ECC affine segment distortion audit | [51092547888](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092547888) | success | 2026-12-22T15:13:57Z |
| ECC boundary discovery with spurious observations | [51092548343](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092548343) | success | 2026-12-22T15:13:50Z |
| ECC missing boundary observations audit | [51092547918](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092547918) | success | 2026-12-22T15:13:55Z |
| ECC full-window boundary consensus audit | [51092547852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092547852) | in_progress | 2026-12-22T15:13:54Z |
| ECC missing boundary observations audit | [51092513225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092513225) | success | 2026-12-22T15:13:57Z |
| ECC math validation and experiments | [51092512784](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092512784) | in_progress | 2026-12-22T15:13:57Z |
| ECC full-window consensus independent holdout | [51092512823](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092512823) | success | 2026-12-22T15:13:44Z |
| ECC affine segment distortion audit | [51092512731](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092512731) | success | 2026-12-22T15:13:37Z |
| ECC boundary discovery with spurious observations | [51092512719](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092512719) | success | 2026-12-22T15:13:36Z |
| ECC full-window boundary consensus audit | [51092512750](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092512750) | in_progress | 2026-12-22T15:13:52Z |
| ECC full-window boundary consensus audit | [51092431847](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431847) | success | 2026-12-22T15:13:13Z |
| ECC math validation and experiments | [51092431865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431865) | in_progress | 2026-12-22T15:13:14Z |
| ECC affine segment distortion audit | [51092431548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431548) | success | 2026-12-22T15:13:11Z |
| ECC boundary discovery with spurious observations | [51092431982](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431982) | success | 2026-12-22T15:13:08Z |
| ECC missing boundary observations audit | [51092431306](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431306) | success | 2026-12-22T15:13:17Z |
| ECC full-window consensus independent holdout | [51092431474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51092431474) | success | 2026-12-22T15:13:34Z |
| ECC affine segment distortion audit | [51091804372](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804372) | success | 2026-12-22T15:10:33Z |
| ECC full-window consensus independent holdout | [51091804802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804802) | success | 2026-12-22T15:10:42Z |
| ECC missing boundary observations audit | [51091804418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804418) | success | 2026-12-22T15:11:02Z |
| ECC boundary discovery with spurious observations | [51091804347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804347) | success | 2026-12-22T15:11:02Z |
| ECC full-window boundary consensus audit | [51091804492](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804492) | success | 2026-12-22T15:10:53Z |
| ECC math validation and experiments | [51091804634](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091804634) | in_progress | 2026-12-22T15:11:15Z |
| ECC boundary discovery with spurious observations | [51091777167](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091777167) | success | 2026-12-22T15:10:38Z |
| ECC affine segment distortion audit | [51091776934](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091776934) | success | 2026-12-22T15:10:32Z |
| ECC full-window boundary consensus audit | [51091777040](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091777040) | success | 2026-12-22T15:10:46Z |
| ECC full-window consensus independent holdout | [51091776941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091776941) | success | 2026-12-22T15:10:44Z |
| ECC missing boundary observations audit | [51091777147](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091777147) | success | 2026-12-22T15:11:01Z |
| ECC math validation and experiments | [51091776996](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091776996) | in_progress | 2026-12-22T15:10:53Z |
| ECC full-window boundary consensus audit | [51091736387](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091736387) | success | 2026-12-22T15:10:14Z |
| ECC boundary discovery with spurious observations | [51091736471](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091736471) | success | 2026-12-22T15:10:25Z |
| ECC full-window consensus independent holdout | [51091736608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091736608) | success | 2026-12-22T15:10:35Z |
| ECC missing boundary observations audit | [51091736447](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091736447) | success | 2026-12-22T15:10:15Z |
| ECC affine segment distortion audit | [51091737821](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091737821) | success | 2026-12-22T15:10:22Z |
| ECC math validation and experiments | [51091736477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51091736477) | in_progress | 2026-12-22T15:10:21Z |
| ECC affine segment distortion audit | [51090253287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253287) | success | 2026-12-22T15:04:29Z |
| ECC boundary discovery with spurious observations | [51090253010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253010) | success | 2026-12-22T15:04:26Z |
| ECC missing boundary observations audit | [51090253041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253041) | success | 2026-12-22T15:04:53Z |
| ECC full-window consensus independent holdout | [51090253044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253044) | success | 2026-12-22T15:04:55Z |
| ECC full-window boundary consensus audit | [51090253098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090253098) | success | 2026-12-22T15:05:04Z |
| ECC math validation and experiments | [51090252995](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090252995) | in_progress | 2026-12-22T15:05:47Z |
| ECC boundary discovery with spurious observations | [51090226657](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226657) | success | 2026-12-22T15:03:56Z |
| ECC affine segment distortion audit | [51090226507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226507) | success | 2026-12-22T15:04:09Z |
| ECC full-window consensus independent holdout | [51090226419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226419) | success | 2026-12-22T15:04:10Z |
| ECC full-window boundary consensus audit | [51090226681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226681) | success | 2026-12-22T15:04:36Z |
| ECC missing boundary observations audit | [51090226274](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226274) | success | 2026-12-22T15:04:32Z |
| ECC math validation and experiments | [51090226618](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090226618) | in_progress | 2026-12-22T15:05:36Z |
| ECC math validation and experiments | [51090202257](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090202257) | in_progress | 2026-12-22T15:13:57Z |
| ECC full-window consensus independent holdout | [51090200930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090200930) | success | 2026-12-22T15:03:55Z |
| ECC missing boundary observations audit | [51090201058](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201058) | success | 2026-12-22T15:04:12Z |
| ECC boundary discovery with spurious observations | [51090201155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201155) | success | 2026-12-22T15:03:51Z |
| ECC affine segment distortion audit | [51090200898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090200898) | success | 2026-12-22T15:04:04Z |
| ECC full-window boundary consensus audit | [51090201129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51090201129) | success | 2026-12-22T15:04:40Z |
| ECC boundary discovery with spurious observations | [51089788900](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788900) | success | 2026-12-22T15:01:59Z |
| ECC affine segment distortion audit | [51089788979](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788979) | success | 2026-12-22T15:02:01Z |
| ECC full-window boundary consensus audit | [51089789262](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789262) | success | 2026-12-22T15:02:06Z |
| ECC full-window consensus independent holdout | [51089788940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089788940) | success | 2026-12-22T15:02:29Z |
| ECC missing boundary observations audit | [51089789508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789508) | success | 2026-12-22T15:02:43Z |
| ECC math validation and experiments | [51089789232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51089789232) | queued | 2026-12-22T15:13:41Z |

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

- JSON parse run=51092512784 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51092512784 name=ecc-source-seven-piece-visualization-51092512784
- JSON parse run=51092431865 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51092431865 name=ecc-source-seven-piece-visualization-51092431865
- JSON parse run=51091804634 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51091804634 name=ecc-source-seven-piece-visualization-51091804634
- JSON parse run=51091776996 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51091776996 name=ecc-source-seven-piece-visualization-51091776996
- JSON parse run=51091736477 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51091736477 name=ecc-source-seven-piece-visualization-51091736477
- JSON parse run=51090252995 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51090252995 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51090252995 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51090252995 name=ecc-trajectory-scale-audit-51090252995
- JSON parse run=51090252995 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51090252995 name=ecc-source-seven-piece-visualization-51090252995
- JSON parse run=51090252995 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51090252995 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51090252995 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51090252995 name=ecc-seven-piece-quantization-robustness-51090252995
- JSON parse run=51090226618 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51090226618 name=ecc-source-seven-piece-visualization-51090226618
- JSON parse run=51090226618 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51090226618 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51090226618 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51090226618 name=ecc-trajectory-scale-audit-51090226618
- JSON parse run=51090202257 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51090202257 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51090202257 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51090202257 name=ecc-seven-piece-quantization-robustness-51090202257
