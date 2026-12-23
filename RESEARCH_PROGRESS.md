# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 12:15 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**59**
- 成功运行：**24**
- JSON 文件：**57**
- 原始记录：**19521**
- 有效记录：**2552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 780 | 68.3% | 1.00 |
| 4 | 692 | 91.0% | 1.00 |
| 5 | 652 | 97.9% | 1.00 |
| 6 | 428 | 99.3% | 1.00 |

- 总体 Top-1：**87.2%**（2226/2552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.5%**（1693/1772）
- 错误排名中 score margin 为 0：**289/326**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC full-window boundary consensus audit | [51329331759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331759) | queued | 2026-12-23T12:13:07Z |
| ECC affine segment distortion audit | [51329331620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331620) | queued | 2026-12-23T12:13:07Z |
| ECC full-window consensus independent holdout | [51329331612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331612) | queued | 2026-12-23T12:13:07Z |
| ECC missing boundary observations audit | [51329331592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331592) | queued | 2026-12-23T12:13:07Z |
| ECC math validation and experiments | [51329331630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331630) | queued | 2026-12-23T12:13:07Z |
| ECC boundary discovery with spurious observations | [51329331868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331868) | queued | 2026-12-23T12:13:07Z |
| ECC full-window consensus independent holdout | [51329268593](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268593) | queued | 2026-12-23T12:12:48Z |
| ECC affine segment distortion audit | [51329268439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268439) | queued | 2026-12-23T12:12:48Z |
| ECC math validation and experiments | [51329268510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268510) | queued | 2026-12-23T12:12:48Z |
| ECC missing boundary observations audit | [51329268421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268421) | queued | 2026-12-23T12:12:48Z |
| ECC boundary discovery with spurious observations | [51329268408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268408) | queued | 2026-12-23T12:12:48Z |
| ECC full-window boundary consensus audit | [51329268609](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268609) | queued | 2026-12-23T12:12:48Z |
| ECC missing boundary observations audit | [51329260545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260545) | queued | 2026-12-23T12:12:45Z |
| ECC full-window boundary consensus audit | [51329260526](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260526) | queued | 2026-12-23T12:12:45Z |
| ECC math validation and experiments | [51329260706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260706) | queued | 2026-12-23T12:12:45Z |
| ECC boundary discovery with spurious observations | [51329260751](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260751) | queued | 2026-12-23T12:12:45Z |
| ECC full-window consensus independent holdout | [51329260760](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260760) | queued | 2026-12-23T12:12:45Z |
| ECC affine segment distortion audit | [51329260549](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329260549) | queued | 2026-12-23T12:12:45Z |
| ECC full-window boundary consensus audit | [51329251083](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251083) | queued | 2026-12-23T12:12:42Z |
| ECC missing boundary observations audit | [51329251094](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251094) | queued | 2026-12-23T12:12:42Z |
| ECC full-window consensus independent holdout | [51329251087](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251087) | queued | 2026-12-23T12:12:42Z |
| ECC math validation and experiments | [51329251033](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251033) | queued | 2026-12-23T12:12:42Z |
| ECC boundary discovery with spurious observations | [51329251074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251074) | queued | 2026-12-23T12:12:42Z |
| ECC affine segment distortion audit | [51329251106](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329251106) | queued | 2026-12-23T12:12:42Z |
| ECC math validation and experiments | [51329242463](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242463) | queued | 2026-12-23T12:12:39Z |
| ECC affine segment distortion audit | [51329242403](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242403) | queued | 2026-12-23T12:12:39Z |
| ECC full-window consensus independent holdout | [51329242362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242362) | queued | 2026-12-23T12:12:39Z |
| ECC missing boundary observations audit | [51329242409](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242409) | queued | 2026-12-23T12:12:39Z |
| ECC boundary discovery with spurious observations | [51329242419](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242419) | queued | 2026-12-23T12:12:39Z |
| ECC full-window boundary consensus audit | [51329242358](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329242358) | queued | 2026-12-23T12:12:39Z |
| ECC full-window boundary consensus audit | [51329235288](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235288) | queued | 2026-12-23T12:12:37Z |
| ECC math validation and experiments | [51329235248](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235248) | queued | 2026-12-23T12:12:37Z |
| ECC boundary discovery with spurious observations | [51329235518](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235518) | success | 2026-12-23T12:14:21Z |
| ECC full-window consensus independent holdout | [51329235475](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235475) | success | 2026-12-23T12:14:17Z |
| ECC affine segment distortion audit | [51329235397](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235397) | success | 2026-12-23T12:14:35Z |
| ECC missing boundary observations audit | [51329235317](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329235317) | success | 2026-12-23T12:14:36Z |
| ECC math validation and experiments | [51329226234](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226234) | queued | 2026-12-23T12:12:34Z |
| ECC affine segment distortion audit | [51329226215](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226215) | success | 2026-12-23T12:13:12Z |
| ECC missing boundary observations audit | [51329226232](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226232) | success | 2026-12-23T12:13:15Z |
| ECC boundary discovery with spurious observations | [51329226176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226176) | success | 2026-12-23T12:13:00Z |
| ECC full-window consensus independent holdout | [51329226242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226242) | success | 2026-12-23T12:13:09Z |
| ECC full-window boundary consensus audit | [51329226244](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329226244) | success | 2026-12-23T12:14:35Z |
| ECC math validation and experiments | [51326526537](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526537) | queued | 2026-12-23T11:58:17Z |
| ECC full-window boundary consensus audit | [51326526457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526457) | success | 2026-12-23T12:11:31Z |
| ECC boundary discovery with spurious observations | [51326526483](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526483) | success | 2026-12-23T12:11:17Z |
| ECC full-window consensus independent holdout | [51326526528](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526528) | success | 2026-12-23T12:11:33Z |
| ECC affine segment distortion audit | [51326526464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526464) | success | 2026-12-23T12:11:06Z |
| ECC missing boundary observations audit | [51326526532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326526532) | success | 2026-12-23T12:11:10Z |
| ECC math validation and experiments | [51326517768](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517768) | queued | 2026-12-23T11:58:14Z |
| ECC boundary discovery with spurious observations | [51326517842](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517842) | success | 2026-12-23T12:10:57Z |
| ECC missing boundary observations audit | [51326517965](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517965) | success | 2026-12-23T12:11:02Z |
| ECC full-window boundary consensus audit | [51326517682](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517682) | success | 2026-12-23T12:10:43Z |
| ECC affine segment distortion audit | [51326517708](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517708) | success | 2026-12-23T12:10:42Z |
| ECC full-window consensus independent holdout | [51326517691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326517691) | success | 2026-12-23T12:10:53Z |
| ECC missing boundary observations audit | [51326510324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510324) | success | 2026-12-23T12:09:55Z |
| ECC affine segment distortion audit | [51326510329](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510329) | success | 2026-12-23T12:10:02Z |
| ECC boundary discovery with spurious observations | [51326510460](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510460) | success | 2026-12-23T12:10:22Z |
| ECC full-window boundary consensus audit | [51326510382](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510382) | success | 2026-12-23T12:10:11Z |
| ECC full-window consensus independent holdout | [51326510320](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51326510320) | success | 2026-12-23T12:10:33Z |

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
