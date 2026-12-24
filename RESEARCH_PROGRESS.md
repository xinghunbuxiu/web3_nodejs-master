# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 04:29 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**44**
- JSON 文件：**110**
- 原始记录：**21521**
- 有效记录：**4552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1276 | 70.0% | 1.00 |
| 4 | 1308 | 91.4% | 1.00 |
| 5 | 1132 | 97.3% | 1.00 |
| 6 | 836 | 98.4% | 1.00 |

- 总体 Top-1：**88.2%**（4014/4552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.3%**（3121/3276）
- 错误排名中 score margin 为 0：**479/538**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**2000**
- 接受：**1426**；拒绝：**574**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（1426/1426）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 496 | 322 | 100.0% |
| 4 | 616 | 484 | 100.0% |
| 5 | 480 | 354 | 100.0% |
| 6 | 408 | 266 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51509190978](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190978) | queued | 2026-12-24T04:27:31Z |
| ECC missing boundary observations audit | [51509191004](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191004) | in_progress | 2026-12-24T04:28:37Z |
| ECC affine segment distortion audit | [51509191012](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509191012) | success | 2026-12-24T04:28:38Z |
| ECC full-window consensus independent holdout | [51509190968](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190968) | success | 2026-12-24T04:28:44Z |
| ECC boundary discovery with spurious observations | [51509190916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190916) | success | 2026-12-24T04:28:24Z |
| ECC full-window boundary consensus audit | [51509190931](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509190931) | in_progress | 2026-12-24T04:28:46Z |
| ECC math validation and experiments | [51509136885](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136885) | queued | 2026-12-24T04:27:07Z |
| ECC missing boundary observations audit | [51509136845](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136845) | success | 2026-12-24T04:27:29Z |
| ECC affine segment distortion audit | [51509136904](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136904) | success | 2026-12-24T04:28:04Z |
| ECC boundary discovery with spurious observations | [51509136933](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136933) | success | 2026-12-24T04:28:06Z |
| ECC full-window consensus independent holdout | [51509136829](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136829) | success | 2026-12-24T04:28:45Z |
| ECC full-window boundary consensus audit | [51509136873](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509136873) | success | 2026-12-24T04:28:45Z |
| ECC math validation and experiments | [51509110474](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110474) | queued | 2026-12-24T04:26:56Z |
| ECC missing boundary observations audit | [51509110497](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110497) | success | 2026-12-24T04:27:26Z |
| ECC affine segment distortion audit | [51509110531](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110531) | success | 2026-12-24T04:27:57Z |
| ECC full-window consensus independent holdout | [51509110529](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110529) | success | 2026-12-24T04:28:32Z |
| ECC full-window boundary consensus audit | [51509110530](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110530) | success | 2026-12-24T04:28:43Z |
| ECC boundary discovery with spurious observations | [51509110449](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509110449) | success | 2026-12-24T04:27:29Z |
| ECC affine segment distortion audit | [51509107354](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107354) | success | 2026-12-24T04:27:37Z |
| ECC boundary discovery with spurious observations | [51509107333](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107333) | success | 2026-12-24T04:27:22Z |
| ECC math validation and experiments | [51509107334](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107334) | queued | 2026-12-24T04:26:54Z |
| ECC missing boundary observations audit | [51509107342](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107342) | success | 2026-12-24T04:27:24Z |
| ECC full-window boundary consensus audit | [51509107380](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107380) | success | 2026-12-24T04:28:06Z |
| ECC full-window consensus independent holdout | [51509107382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51509107382) | success | 2026-12-24T04:28:09Z |
| ECC math validation and experiments | [51508859496](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859496) | queued | 2026-12-24T04:25:11Z |
| ECC missing boundary observations audit | [51508859520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859520) | success | 2026-12-24T04:27:05Z |
| ECC affine segment distortion audit | [51508859428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859428) | success | 2026-12-24T04:27:21Z |
| ECC boundary discovery with spurious observations | [51508859412](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859412) | success | 2026-12-24T04:26:44Z |
| ECC full-window consensus independent holdout | [51508859439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859439) | success | 2026-12-24T04:27:47Z |
| ECC full-window boundary consensus audit | [51508859529](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508859529) | success | 2026-12-24T04:27:46Z |
| ECC math validation and experiments | [51508831747](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831747) | queued | 2026-12-24T04:25:00Z |
| ECC missing boundary observations audit | [51508831643](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831643) | success | 2026-12-24T04:26:23Z |
| ECC affine segment distortion audit | [51508831742](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831742) | success | 2026-12-24T04:26:01Z |
| ECC boundary discovery with spurious observations | [51508831616](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831616) | success | 2026-12-24T04:25:58Z |
| ECC full-window consensus independent holdout | [51508831685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831685) | success | 2026-12-24T04:27:14Z |
| ECC full-window boundary consensus audit | [51508831662](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508831662) | success | 2026-12-24T04:27:11Z |
| ECC math validation and experiments | [51508827330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827330) | queued | 2026-12-24T04:24:58Z |
| ECC missing boundary observations audit | [51508827321](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827321) | success | 2026-12-24T04:26:16Z |
| ECC affine segment distortion audit | [51508827322](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827322) | success | 2026-12-24T04:25:30Z |
| ECC boundary discovery with spurious observations | [51508827304](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827304) | success | 2026-12-24T04:25:54Z |
| ECC full-window consensus independent holdout | [51508827336](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827336) | success | 2026-12-24T04:26:46Z |
| ECC full-window boundary consensus audit | [51508827328](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51508827328) | success | 2026-12-24T04:27:05Z |
| ECC math validation and experiments | [51507810044](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810044) | in_progress | 2026-12-24T04:28:48Z |
| ECC affine segment distortion audit | [51507810116](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810116) | success | 2026-12-24T04:19:37Z |
| ECC missing boundary observations audit | [51507810127](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810127) | success | 2026-12-24T04:20:21Z |
| ECC full-window consensus independent holdout | [51507810180](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810180) | success | 2026-12-24T04:21:41Z |
| ECC full-window boundary consensus audit | [51507810129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810129) | success | 2026-12-24T04:20:48Z |
| ECC boundary discovery with spurious observations | [51507810203](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507810203) | success | 2026-12-24T04:20:46Z |
| ECC affine segment distortion audit | [51507769401](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769401) | success | 2026-12-24T04:19:18Z |
| ECC missing boundary observations audit | [51507769505](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769505) | success | 2026-12-24T04:19:58Z |
| ECC full-window consensus independent holdout | [51507769515](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769515) | success | 2026-12-24T04:21:18Z |
| ECC boundary discovery with spurious observations | [51507769479](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769479) | success | 2026-12-24T04:20:37Z |
| ECC full-window boundary consensus audit | [51507769523](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769523) | success | 2026-12-24T04:20:38Z |
| ECC math validation and experiments | [51507769551](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507769551) | in_progress | 2026-12-24T04:26:41Z |
| ECC affine segment distortion audit | [51507761691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51507761691) | success | 2026-12-24T04:19:08Z |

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

- JSON parse run=51507810044 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51507810044 name=ecc-source-seven-piece-visualization-51507810044
- JSON parse run=51507769551 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51507769551 name=ecc-source-seven-piece-visualization-51507769551
