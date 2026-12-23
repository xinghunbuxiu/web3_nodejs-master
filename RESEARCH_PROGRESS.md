# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 02:59 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**60**
- 成功运行：**42**
- JSON 文件：**201**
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
| ECC missing boundary observations audit | [51233059705](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059705) | queued | 2026-12-23T02:57:58Z |
| ECC full-window consensus independent holdout | [51233059743](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059743) | queued | 2026-12-23T02:57:58Z |
| ECC affine segment distortion audit | [51233059725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059725) | queued | 2026-12-23T02:57:58Z |
| ECC math validation and experiments | [51233059763](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059763) | queued | 2026-12-23T02:57:58Z |
| ECC full-window boundary consensus audit | [51233059741](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059741) | queued | 2026-12-23T02:57:58Z |
| ECC boundary discovery with spurious observations | [51233059803](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233059803) | queued | 2026-12-23T02:57:58Z |
| ECC affine segment distortion audit | [51233055134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055134) | queued | 2026-12-23T02:57:56Z |
| ECC math validation and experiments | [51233055084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055084) | queued | 2026-12-23T02:57:56Z |
| ECC full-window boundary consensus audit | [51233055112](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055112) | queued | 2026-12-23T02:57:56Z |
| ECC missing boundary observations audit | [51233055115](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055115) | queued | 2026-12-23T02:57:56Z |
| ECC boundary discovery with spurious observations | [51233055131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055131) | queued | 2026-12-23T02:57:56Z |
| ECC full-window consensus independent holdout | [51233055076](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51233055076) | queued | 2026-12-23T02:57:56Z |
| ECC full-window consensus independent holdout | [51231755182](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755182) | success | 2026-12-23T02:50:12Z |
| ECC missing boundary observations audit | [51231755180](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755180) | success | 2026-12-23T02:50:06Z |
| ECC affine segment distortion audit | [51231755169](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755169) | success | 2026-12-23T02:50:01Z |
| ECC boundary discovery with spurious observations | [51231755340](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755340) | success | 2026-12-23T02:50:00Z |
| ECC full-window boundary consensus audit | [51231755131](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755131) | success | 2026-12-23T02:50:05Z |
| ECC math validation and experiments | [51231755241](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231755241) | in_progress | 2026-12-23T02:50:07Z |
| ECC affine segment distortion audit | [51231670329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670329) | success | 2026-12-23T02:49:33Z |
| ECC full-window consensus independent holdout | [51231670460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670460) | success | 2026-12-23T02:49:42Z |
| ECC missing boundary observations audit | [51231670332](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670332) | success | 2026-12-23T02:49:38Z |
| ECC boundary discovery with spurious observations | [51231670393](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670393) | success | 2026-12-23T02:49:45Z |
| ECC full-window boundary consensus audit | [51231670278](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670278) | success | 2026-12-23T02:49:33Z |
| ECC math validation and experiments | [51231670318](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231670318) | in_progress | 2026-12-23T02:57:59Z |
| ECC full-window boundary consensus audit | [51231665134](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665134) | success | 2026-12-23T02:49:20Z |
| ECC boundary discovery with spurious observations | [51231665113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665113) | success | 2026-12-23T02:49:23Z |
| ECC affine segment distortion audit | [51231665129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665129) | success | 2026-12-23T02:49:24Z |
| ECC full-window consensus independent holdout | [51231665127](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665127) | success | 2026-12-23T02:49:25Z |
| ECC missing boundary observations audit | [51231665208](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665208) | success | 2026-12-23T02:49:38Z |
| ECC math validation and experiments | [51231665183](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231665183) | in_progress | 2026-12-23T02:49:38Z |
| ECC math validation and experiments | [51231635928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635928) | in_progress | 2026-12-23T02:49:10Z |
| ECC full-window consensus independent holdout | [51231635876](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635876) | success | 2026-12-23T02:49:17Z |
| ECC boundary discovery with spurious observations | [51231635890](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635890) | success | 2026-12-23T02:49:12Z |
| ECC affine segment distortion audit | [51231635896](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635896) | success | 2026-12-23T02:49:13Z |
| ECC full-window boundary consensus audit | [51231635977](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635977) | success | 2026-12-23T02:49:20Z |
| ECC missing boundary observations audit | [51231635885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51231635885) | success | 2026-12-23T02:49:14Z |
| ECC boundary discovery with spurious observations | [51104070905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104070905) | success | 2026-12-22T16:05:33Z |
| ECC missing boundary observations audit | [51104068732](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068732) | success | 2026-12-22T16:06:31Z |
| ECC full-window consensus independent holdout | [51104068822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068822) | success | 2026-12-22T16:05:09Z |
| ECC full-window boundary consensus audit | [51104068971](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068971) | success | 2026-12-22T16:05:55Z |
| ECC affine segment distortion audit | [51104069158](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104069158) | success | 2026-12-22T16:04:56Z |
| ECC math validation and experiments | [51104068807](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51104068807) | success | 2026-12-22T16:20:35Z |
| ECC math validation and experiments | [51103883408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883408) | success | 2026-12-22T16:23:55Z |
| ECC full-window boundary consensus audit | [51103883400](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883400) | success | 2026-12-22T16:05:37Z |
| ECC missing boundary observations audit | [51103883783](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883783) | success | 2026-12-22T16:05:15Z |
| ECC boundary discovery with spurious observations | [51103883448](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883448) | success | 2026-12-22T16:03:49Z |
| ECC full-window consensus independent holdout | [51103884200](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103884200) | success | 2026-12-22T16:04:21Z |
| ECC affine segment distortion audit | [51103883469](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103883469) | success | 2026-12-22T16:04:52Z |
| ECC math validation and experiments | [51103834443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834443) | failure | 2026-12-22T16:23:50Z |
| ECC full-window boundary consensus audit | [51103834449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834449) | success | 2026-12-22T16:05:29Z |
| ECC missing boundary observations audit | [51103834608](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834608) | success | 2026-12-22T16:04:28Z |
| ECC boundary discovery with spurious observations | [51103834488](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834488) | success | 2026-12-22T16:03:31Z |
| ECC full-window consensus independent holdout | [51103834650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834650) | success | 2026-12-22T16:03:56Z |
| ECC affine segment distortion audit | [51103834459](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103834459) | success | 2026-12-22T16:03:55Z |
| ECC math validation and experiments | [51103707883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707883) | failure | 2026-12-22T16:23:52Z |
| ECC full-window boundary consensus audit | [51103707795](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707795) | success | 2026-12-22T16:04:08Z |
| ECC missing boundary observations audit | [51103707723](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707723) | success | 2026-12-22T16:03:39Z |
| ECC affine segment distortion audit | [51103707746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707746) | success | 2026-12-22T16:03:27Z |
| ECC full-window consensus independent holdout | [51103707889](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707889) | success | 2026-12-22T16:03:15Z |
| ECC boundary discovery with spurious observations | [51103707953](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51103707953) | success | 2026-12-22T16:03:11Z |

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

- JSON parse run=51231755241 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51231755241 name=ecc-source-seven-piece-visualization-51231755241
- JSON parse run=51231670318 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51231670318 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51231670318 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51231670318 name=ecc-seven-piece-quantization-robustness-51231670318
- JSON parse run=51231670318 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51231670318 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51231670318 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51231670318 name=ecc-trajectory-scale-audit-51231670318
- JSON parse run=51231670318 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51231670318 name=ecc-source-seven-piece-visualization-51231670318
- JSON parse run=51231665183 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51231665183 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51231665183 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51231665183 name=ecc-trajectory-scale-audit-51231665183
- JSON parse run=51231665183 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51231665183 name=ecc-source-seven-piece-visualization-51231665183
- JSON parse run=51231635928 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51231635928 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51231635928 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51231635928 name=ecc-trajectory-scale-audit-51231635928
- JSON parse run=51231635928 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51231635928 name=ecc-source-seven-piece-visualization-51231635928
- JSON parse run=51104068807 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51104068807 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51104068807 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51104068807 name=ecc-seven-piece-quantization-robustness-51104068807
- JSON parse run=51104068807 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51104068807 name=ecc-source-seven-piece-visualization-51104068807
