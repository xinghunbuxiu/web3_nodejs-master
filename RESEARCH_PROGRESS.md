# ECC 研究进展（自动汇总）

> 生成时间：2026-12-22 12:49 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**49**
- JSON 文件：**187**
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
| ECC full-window boundary consensus audit | [51061289510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289510) | success | 2026-12-22T12:48:07Z |
| ECC missing boundary observations audit | [51061289407](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289407) | success | 2026-12-22T12:48:11Z |
| ECC math validation and experiments | [51061289421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289421) | queued | 2026-12-22T12:47:36Z |
| ECC affine segment distortion audit | [51061289432](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289432) | success | 2026-12-22T12:48:01Z |
| ECC full-window consensus independent holdout | [51061289423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289423) | in_progress | 2026-12-22T12:48:19Z |
| ECC boundary discovery with spurious observations | [51061289477](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061289477) | success | 2026-12-22T12:48:37Z |
| ECC missing boundary observations audit | [51061249045](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249045) | success | 2026-12-22T12:47:54Z |
| ECC full-window consensus independent holdout | [51061249194](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249194) | success | 2026-12-22T12:48:17Z |
| ECC affine segment distortion audit | [51061249102](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249102) | success | 2026-12-22T12:48:00Z |
| ECC boundary discovery with spurious observations | [51061249155](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249155) | success | 2026-12-22T12:48:26Z |
| ECC full-window boundary consensus audit | [51061249082](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249082) | success | 2026-12-22T12:47:59Z |
| ECC math validation and experiments | [51061249095](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061249095) | in_progress | 2026-12-22T12:48:36Z |
| ECC missing boundary observations audit | [51061205540](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205540) | success | 2026-12-22T12:47:50Z |
| ECC affine segment distortion audit | [51061205651](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205651) | success | 2026-12-22T12:47:54Z |
| ECC math validation and experiments | [51061205620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205620) | in_progress | 2026-12-22T12:48:10Z |
| ECC full-window consensus independent holdout | [51061205592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205592) | success | 2026-12-22T12:47:45Z |
| ECC full-window boundary consensus audit | [51061205539](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205539) | success | 2026-12-22T12:47:45Z |
| ECC boundary discovery with spurious observations | [51061205567](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061205567) | success | 2026-12-22T12:48:24Z |
| ECC math validation and experiments | [51061158003](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158003) | in_progress | 2026-12-22T12:47:13Z |
| ECC affine segment distortion audit | [51061158219](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158219) | success | 2026-12-22T12:47:18Z |
| ECC missing boundary observations audit | [51061158031](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158031) | success | 2026-12-22T12:47:21Z |
| ECC full-window boundary consensus audit | [51061158301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158301) | success | 2026-12-22T12:47:41Z |
| ECC full-window consensus independent holdout | [51061158154](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158154) | success | 2026-12-22T12:47:41Z |
| ECC boundary discovery with spurious observations | [51061158106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51061158106) | success | 2026-12-22T12:47:38Z |
| ECC math validation and experiments | [51060837970](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060837970) | in_progress | 2026-12-22T12:46:11Z |
| ECC full-window consensus independent holdout | [51060837985](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060837985) | success | 2026-12-22T12:46:12Z |
| ECC missing boundary observations audit | [51060838373](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060838373) | success | 2026-12-22T12:45:56Z |
| ECC full-window boundary consensus audit | [51060837941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060837941) | success | 2026-12-22T12:45:59Z |
| ECC affine segment distortion audit | [51060837961](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060837961) | success | 2026-12-22T12:46:00Z |
| ECC boundary discovery with spurious observations | [51060838233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060838233) | success | 2026-12-22T12:46:00Z |
| ECC math validation and experiments | [51060814026](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060814026) | in_progress | 2026-12-22T12:45:42Z |
| ECC full-window consensus independent holdout | [51060814016](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060814016) | success | 2026-12-22T12:45:38Z |
| ECC boundary discovery with spurious observations | [51060813999](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060813999) | success | 2026-12-22T12:45:39Z |
| ECC full-window boundary consensus audit | [51060813932](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060813932) | success | 2026-12-22T12:45:32Z |
| ECC affine segment distortion audit | [51060813960](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060813960) | success | 2026-12-22T12:45:36Z |
| ECC missing boundary observations audit | [51060814035](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060814035) | success | 2026-12-22T12:45:48Z |
| ECC affine segment distortion audit | [51060104744](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060104744) | success | 2026-12-22T12:42:15Z |
| ECC boundary discovery with spurious observations | [51060103808](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103808) | success | 2026-12-22T12:42:01Z |
| ECC missing boundary observations audit | [51060103831](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103831) | success | 2026-12-22T12:41:59Z |
| ECC math validation and experiments | [51060103761](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103761) | in_progress | 2026-12-22T12:41:58Z |
| ECC full-window consensus independent holdout | [51060103746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103746) | success | 2026-12-22T12:42:04Z |
| ECC full-window boundary consensus audit | [51060103759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51060103759) | success | 2026-12-22T12:42:02Z |
| ECC affine segment distortion audit | [51059507420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507420) | success | 2026-12-22T12:39:07Z |
| ECC full-window boundary consensus audit | [51059507367](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507367) | success | 2026-12-22T12:39:11Z |
| ECC missing boundary observations audit | [51059507493](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507493) | success | 2026-12-22T12:39:09Z |
| ECC boundary discovery with spurious observations | [51059507468](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507468) | success | 2026-12-22T12:39:14Z |
| ECC math validation and experiments | [51059507415](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507415) | in_progress | 2026-12-22T12:39:11Z |
| ECC full-window consensus independent holdout | [51059507500](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059507500) | success | 2026-12-22T12:39:22Z |
| ECC full-window boundary consensus audit | [51059474662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474662) | success | 2026-12-22T12:38:49Z |
| ECC boundary discovery with spurious observations | [51059474656](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474656) | success | 2026-12-22T12:38:47Z |
| ECC math validation and experiments | [51059474633](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474633) | in_progress | 2026-12-22T12:38:39Z |
| ECC missing boundary observations audit | [51059474595](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474595) | success | 2026-12-22T12:39:00Z |
| ECC affine segment distortion audit | [51059474552](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474552) | success | 2026-12-22T12:38:51Z |
| ECC full-window consensus independent holdout | [51059474561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059474561) | success | 2026-12-22T12:39:01Z |
| ECC boundary discovery with spurious observations | [51059225050](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059225050) | success | 2026-12-22T12:37:33Z |
| ECC missing boundary observations audit | [51059224909](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224909) | success | 2026-12-22T12:37:35Z |
| ECC affine segment distortion audit | [51059224987](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224987) | success | 2026-12-22T12:37:35Z |
| ECC full-window boundary consensus audit | [51059224940](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224940) | success | 2026-12-22T12:37:40Z |
| ECC full-window consensus independent holdout | [51059224930](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224930) | success | 2026-12-22T12:37:45Z |
| ECC math validation and experiments | [51059224955](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51059224955) | queued | 2026-12-22T12:47:28Z |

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

- JSON parse run=51061249095 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51061249095 name=ecc-source-seven-piece-visualization-51061249095
- JSON parse run=51061205620 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51061205620 name=ecc-source-seven-piece-visualization-51061205620
- JSON parse run=51061158003 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51061158003 name=ecc-source-seven-piece-visualization-51061158003
- JSON parse run=51060837970 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51060837970 name=ecc-source-seven-piece-visualization-51060837970
- JSON parse run=51060814026 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51060814026 name=ecc-source-seven-piece-visualization-51060814026
- JSON parse run=51060103761 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51060103761 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51060103761 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51060103761 name=ecc-trajectory-scale-audit-51060103761
- JSON parse run=51060103761 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51060103761 name=ecc-source-seven-piece-visualization-51060103761
- JSON parse run=51059507415 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51059507415 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51059507415 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51059507415 name=ecc-trajectory-scale-audit-51059507415
- JSON parse run=51059507415 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51059507415 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51059507415 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51059507415 name=ecc-seven-piece-quantization-robustness-51059507415
- JSON parse run=51059507415 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51059507415 name=ecc-source-seven-piece-visualization-51059507415
- JSON parse run=51059474633 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51059474633 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51059474633 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51059474633 name=ecc-trajectory-scale-audit-51059474633
