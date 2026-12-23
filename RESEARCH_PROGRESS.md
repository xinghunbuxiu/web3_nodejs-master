# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 12:18 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**3**
- JSON 文件：**12**
- 原始记录：**18930**
- 有效记录：**2052**
- 跳过记录：**1104**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 628 | 66.9% | 1.00 |
| 4 | 552 | 90.8% | 1.00 |
| 5 | 516 | 97.7% | 1.00 |
| 6 | 356 | 99.2% | 1.00 |

- 总体 Top-1：**86.6%**（1778/2052）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.4%**（1358/1424）
- 错误排名中 score margin 为 0：**241/274**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC missing boundary observations audit | [51330280036](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330280036) | queued | 2026-12-23T12:18:01Z |
| ECC boundary discovery with spurious observations | [51330279810](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330279810) | queued | 2026-12-23T12:18:01Z |
| ECC math validation and experiments | [51330279799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330279799) | queued | 2026-12-23T12:18:01Z |
| ECC full-window boundary consensus audit | [51330279797](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330279797) | queued | 2026-12-23T12:18:01Z |
| ECC affine segment distortion audit | [51330279822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330279822) | queued | 2026-12-23T12:18:01Z |
| ECC full-window consensus independent holdout | [51330279903](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330279903) | queued | 2026-12-23T12:18:01Z |
| ECC full-window consensus independent holdout | [51330272299](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330272299) | queued | 2026-12-23T12:17:59Z |
| ECC full-window boundary consensus audit | [51330272275](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330272275) | queued | 2026-12-23T12:17:59Z |
| ECC missing boundary observations audit | [51330271722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330271722) | queued | 2026-12-23T12:17:58Z |
| ECC affine segment distortion audit | [51330271648](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330271648) | queued | 2026-12-23T12:17:58Z |
| ECC math validation and experiments | [51330271749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330271749) | queued | 2026-12-23T12:17:58Z |
| ECC boundary discovery with spurious observations | [51330271691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330271691) | queued | 2026-12-23T12:17:58Z |
| ECC affine segment distortion audit | [51330217856](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217856) | queued | 2026-12-23T12:17:42Z |
| ECC missing boundary observations audit | [51330217814](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217814) | queued | 2026-12-23T12:17:42Z |
| ECC math validation and experiments | [51330217858](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217858) | queued | 2026-12-23T12:17:42Z |
| ECC full-window boundary consensus audit | [51330217802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217802) | queued | 2026-12-23T12:17:42Z |
| ECC boundary discovery with spurious observations | [51330217788](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217788) | queued | 2026-12-23T12:17:42Z |
| ECC full-window consensus independent holdout | [51330217883](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330217883) | queued | 2026-12-23T12:17:42Z |
| ECC missing boundary observations audit | [51330209439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209439) | queued | 2026-12-23T12:17:39Z |
| ECC affine segment distortion audit | [51330209446](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209446) | queued | 2026-12-23T12:17:39Z |
| ECC math validation and experiments | [51330209341](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209341) | queued | 2026-12-23T12:17:39Z |
| ECC boundary discovery with spurious observations | [51330209370](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209370) | queued | 2026-12-23T12:17:39Z |
| ECC full-window boundary consensus audit | [51330209372](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209372) | queued | 2026-12-23T12:17:39Z |
| ECC full-window consensus independent holdout | [51330209377](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330209377) | queued | 2026-12-23T12:17:39Z |
| ECC math validation and experiments | [51330200946](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330200946) | queued | 2026-12-23T12:17:36Z |
| ECC full-window boundary consensus audit | [51330200948](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330200948) | queued | 2026-12-23T12:17:36Z |
| ECC missing boundary observations audit | [51330200950](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330200950) | queued | 2026-12-23T12:17:36Z |
| ECC boundary discovery with spurious observations | [51330200960](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330200960) | queued | 2026-12-23T12:17:36Z |
| ECC full-window consensus independent holdout | [51330201113](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330201113) | queued | 2026-12-23T12:17:36Z |
| ECC affine segment distortion audit | [51330200990](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330200990) | queued | 2026-12-23T12:17:36Z |
| ECC full-window boundary consensus audit | [51330193666](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193666) | queued | 2026-12-23T12:17:34Z |
| ECC full-window consensus independent holdout | [51330193729](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193729) | queued | 2026-12-23T12:17:34Z |
| ECC math validation and experiments | [51330193686](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193686) | queued | 2026-12-23T12:17:34Z |
| ECC affine segment distortion audit | [51330193722](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193722) | queued | 2026-12-23T12:17:34Z |
| ECC missing boundary observations audit | [51330193730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193730) | queued | 2026-12-23T12:17:34Z |
| ECC boundary discovery with spurious observations | [51330193868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330193868) | queued | 2026-12-23T12:17:34Z |
| ECC math validation and experiments | [51330187129](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187129) | queued | 2026-12-23T12:17:32Z |
| ECC missing boundary observations audit | [51330187141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187141) | queued | 2026-12-23T12:17:32Z |
| ECC full-window boundary consensus audit | [51330187315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187315) | queued | 2026-12-23T12:17:32Z |
| ECC affine segment distortion audit | [51330187101](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187101) | queued | 2026-12-23T12:17:32Z |
| ECC full-window consensus independent holdout | [51330187062](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187062) | queued | 2026-12-23T12:17:32Z |
| ECC boundary discovery with spurious observations | [51330187142](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330187142) | queued | 2026-12-23T12:17:32Z |
| ECC affine segment distortion audit | [51330177326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177326) | queued | 2026-12-23T12:17:29Z |
| ECC full-window consensus independent holdout | [51330177287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177287) | queued | 2026-12-23T12:17:29Z |
| ECC boundary discovery with spurious observations | [51330177177](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177177) | queued | 2026-12-23T12:17:29Z |
| ECC missing boundary observations audit | [51330177223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177223) | queued | 2026-12-23T12:17:29Z |
| ECC full-window boundary consensus audit | [51330177174](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177174) | queued | 2026-12-23T12:17:29Z |
| ECC math validation and experiments | [51330177508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51330177508) | queued | 2026-12-23T12:17:29Z |
| ECC full-window boundary consensus audit | [51329331759](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331759) | queued | 2026-12-23T12:13:07Z |
| ECC affine segment distortion audit | [51329331620](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331620) | queued | 2026-12-23T12:13:07Z |
| ECC missing boundary observations audit | [51329331592](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331592) | in_progress | 2026-12-23T12:18:07Z |
| ECC math validation and experiments | [51329331630](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331630) | queued | 2026-12-23T12:13:07Z |
| ECC boundary discovery with spurious observations | [51329331868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331868) | queued | 2026-12-23T12:13:07Z |
| ECC full-window consensus independent holdout | [51329331612](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329331612) | in_progress | 2026-12-23T12:18:02Z |
| ECC math validation and experiments | [51329268510](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268510) | queued | 2026-12-23T12:12:48Z |
| ECC affine segment distortion audit | [51329268439](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268439) | success | 2026-12-23T12:17:40Z |
| ECC boundary discovery with spurious observations | [51329268408](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268408) | success | 2026-12-23T12:17:27Z |
| ECC missing boundary observations audit | [51329268421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51329268421) | success | 2026-12-23T12:17:56Z |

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
