# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 10:05 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**50**
- JSON 文件：**205**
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
| ECC boundary discovery with spurious observations | [51766619255](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619255) | success | 2026-12-25T09:57:31Z |
| ECC full-window boundary consensus audit | [51766619204](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619204) | success | 2026-12-25T09:57:39Z |
| ECC math validation and experiments | [51766619182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619182) | in_progress | 2026-12-25T09:57:55Z |
| ECC full-window consensus independent holdout | [51766619261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619261) | success | 2026-12-25T09:57:57Z |
| ECC missing boundary observations audit | [51766619286](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619286) | success | 2026-12-25T09:57:52Z |
| ECC affine segment distortion audit | [51766619295](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766619295) | success | 2026-12-25T09:58:14Z |
| ECC boundary discovery with spurious observations | [51766612908](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766612908) | success | 2026-12-25T09:57:17Z |
| ECC full-window consensus independent holdout | [51766612928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766612928) | success | 2026-12-25T09:57:29Z |
| ECC math validation and experiments | [51766613032](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766613032) | in_progress | 2026-12-25T09:57:37Z |
| ECC missing boundary observations audit | [51766612954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766612954) | success | 2026-12-25T09:57:55Z |
| ECC affine segment distortion audit | [51766613014](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766613014) | success | 2026-12-25T09:57:48Z |
| ECC full-window boundary consensus audit | [51766612878](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766612878) | success | 2026-12-25T09:57:34Z |
| ECC missing boundary observations audit | [51766608655](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608655) | success | 2026-12-25T09:57:14Z |
| ECC full-window boundary consensus audit | [51766608687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608687) | success | 2026-12-25T09:57:15Z |
| ECC affine segment distortion audit | [51766608700](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608700) | success | 2026-12-25T09:57:16Z |
| ECC math validation and experiments | [51766608771](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608771) | in_progress | 2026-12-25T09:57:11Z |
| ECC boundary discovery with spurious observations | [51766608730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608730) | success | 2026-12-25T09:57:35Z |
| ECC full-window consensus independent holdout | [51766608711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766608711) | success | 2026-12-25T09:57:31Z |
| ECC math validation and experiments | [51766295250](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295250) | in_progress | 2026-12-25T09:54:57Z |
| ECC boundary discovery with spurious observations | [51766295117](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295117) | success | 2026-12-25T09:54:45Z |
| ECC affine segment distortion audit | [51766295330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295330) | success | 2026-12-25T09:54:55Z |
| ECC full-window consensus independent holdout | [51766295151](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295151) | success | 2026-12-25T09:54:56Z |
| ECC full-window boundary consensus audit | [51766295226](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295226) | success | 2026-12-25T09:54:46Z |
| ECC missing boundary observations audit | [51766295336](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766295336) | success | 2026-12-25T09:54:50Z |
| ECC boundary discovery with spurious observations | [51766262105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262105) | success | 2026-12-25T09:54:25Z |
| ECC full-window consensus independent holdout | [51766262080](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262080) | success | 2026-12-25T09:54:27Z |
| ECC full-window boundary consensus audit | [51766262049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262049) | success | 2026-12-25T09:54:26Z |
| ECC missing boundary observations audit | [51766262079](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262079) | success | 2026-12-25T09:54:21Z |
| ECC math validation and experiments | [51766262091](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262091) | in_progress | 2026-12-25T09:54:43Z |
| ECC affine segment distortion audit | [51766262129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766262129) | success | 2026-12-25T09:54:38Z |
| ECC affine segment distortion audit | [51766257849](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257849) | success | 2026-12-25T09:54:30Z |
| ECC boundary discovery with spurious observations | [51766257818](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257818) | success | 2026-12-25T09:54:21Z |
| ECC full-window consensus independent holdout | [51766257852](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257852) | success | 2026-12-25T09:54:27Z |
| ECC missing boundary observations audit | [51766257796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257796) | success | 2026-12-25T09:54:23Z |
| ECC full-window boundary consensus audit | [51766257866](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257866) | success | 2026-12-25T09:54:18Z |
| ECC math validation and experiments | [51766257943](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51766257943) | in_progress | 2026-12-25T10:03:53Z |
| ECC boundary discovery with spurious observations | [51764265677](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265677) | success | 2026-12-25T09:38:35Z |
| ECC affine segment distortion audit | [51764265652](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265652) | success | 2026-12-25T09:38:37Z |
| ECC full-window boundary consensus audit | [51764265650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265650) | success | 2026-12-25T09:38:28Z |
| ECC missing boundary observations audit | [51764265679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265679) | success | 2026-12-25T09:38:20Z |
| ECC full-window consensus independent holdout | [51764265636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265636) | success | 2026-12-25T09:38:28Z |
| ECC math validation and experiments | [51764265735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764265735) | failure | 2026-12-25T09:51:28Z |
| ECC math validation and experiments | [51764229331](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229331) | success | 2026-12-25T09:50:13Z |
| ECC full-window boundary consensus audit | [51764229245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229245) | success | 2026-12-25T09:37:57Z |
| ECC boundary discovery with spurious observations | [51764229268](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229268) | success | 2026-12-25T09:38:00Z |
| ECC affine segment distortion audit | [51764229276](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229276) | success | 2026-12-25T09:38:11Z |
| ECC full-window consensus independent holdout | [51764229233](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229233) | success | 2026-12-25T09:38:22Z |
| ECC missing boundary observations audit | [51764229238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764229238) | success | 2026-12-25T09:38:14Z |
| ECC missing boundary observations audit | [51764224349](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224349) | success | 2026-12-25T09:37:53Z |
| ECC boundary discovery with spurious observations | [51764224369](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224369) | success | 2026-12-25T09:37:57Z |
| ECC affine segment distortion audit | [51764224381](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224381) | success | 2026-12-25T09:37:56Z |
| ECC full-window boundary consensus audit | [51764224313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224313) | success | 2026-12-25T09:37:57Z |
| ECC full-window consensus independent holdout | [51764224392](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224392) | success | 2026-12-25T09:38:02Z |
| ECC math validation and experiments | [51764224345](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51764224345) | failure | 2026-12-25T09:50:17Z |
| ECC missing boundary observations audit | [51763423643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423643) | success | 2026-12-25T09:31:51Z |
| ECC boundary discovery with spurious observations | [51763423735](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423735) | success | 2026-12-25T09:31:52Z |
| ECC affine segment distortion audit | [51763423681](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423681) | success | 2026-12-25T09:31:54Z |
| ECC full-window boundary consensus audit | [51763423796](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51763423796) | success | 2026-12-25T09:32:01Z |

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

- JSON parse run=51766619182 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51766619182 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51766619182 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51766619182 name=ecc-trajectory-scale-audit-51766619182
- JSON parse run=51766619182 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766619182 name=ecc-source-seven-piece-visualization-51766619182
- JSON parse run=51766613032 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766613032 name=ecc-source-seven-piece-visualization-51766613032
- JSON parse run=51766608771 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766608771 name=ecc-source-seven-piece-visualization-51766608771
- JSON parse run=51766295250 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51766295250 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51766295250 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51766295250 name=ecc-trajectory-scale-audit-51766295250
- JSON parse run=51766295250 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766295250 name=ecc-source-seven-piece-visualization-51766295250
- JSON parse run=51766262091 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51766262091 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51766262091 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51766262091 name=ecc-trajectory-scale-audit-51766262091
- JSON parse run=51766262091 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766262091 name=ecc-source-seven-piece-visualization-51766262091
- JSON parse run=51766257943 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51766257943 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51766257943 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51766257943 name=ecc-seven-piece-quantization-robustness-51766257943
- JSON parse run=51766257943 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51766257943 name=ecc-source-seven-piece-visualization-51766257943
- JSON parse run=51766257943 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51766257943 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
