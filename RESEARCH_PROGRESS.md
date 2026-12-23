# ECC 研究进展（自动汇总）

> 生成时间：2026-12-23 13:50 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**55**
- 成功运行：**47**
- JSON 文件：**15**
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
| ECC math validation and experiments | [51347188626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347188626) | queued | 2026-12-23T13:44:42Z |
| ECC affine segment distortion audit | [51347188843](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347188843) | success | 2026-12-23T13:45:21Z |
| ECC boundary discovery with spurious observations | [51347189164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347189164) | success | 2026-12-23T13:45:46Z |
| ECC full-window boundary consensus audit | [51347188737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347188737) | success | 2026-12-23T13:45:39Z |
| ECC missing boundary observations audit | [51347188691](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347188691) | success | 2026-12-23T13:45:37Z |
| ECC full-window consensus independent holdout | [51347188790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51347188790) | success | 2026-12-23T13:45:36Z |
| ECC boundary discovery with spurious observations | [51346467855](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346467855) | success | 2026-12-23T13:44:36Z |
| ECC math validation and experiments | [51346467941](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346467941) | queued | 2026-12-23T13:41:05Z |
| ECC full-window consensus independent holdout | [51346467994](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346467994) | success | 2026-12-23T13:44:02Z |
| ECC affine segment distortion audit | [51346467913](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346467913) | success | 2026-12-23T13:44:01Z |
| ECC missing boundary observations audit | [51346468028](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346468028) | success | 2026-12-23T13:44:18Z |
| ECC full-window boundary consensus audit | [51346467916](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51346467916) | success | 2026-12-23T13:44:20Z |
| ECC affine segment distortion audit | [51345593875](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345593875) | success | 2026-12-23T13:42:33Z |
| ECC full-window consensus independent holdout | [51345594315](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345594315) | success | 2026-12-23T13:42:55Z |
| ECC missing boundary observations audit | [51345593898](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345593898) | success | 2026-12-23T13:42:53Z |
| ECC full-window boundary consensus audit | [51345593825](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345593825) | success | 2026-12-23T13:43:03Z |
| ECC boundary discovery with spurious observations | [51345593905](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345593905) | success | 2026-12-23T13:43:04Z |
| ECC math validation and experiments | [51345594022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345594022) | in_progress | 2026-12-23T13:49:22Z |
| ECC missing boundary observations audit | [51345530585](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345530585) | success | 2026-12-23T13:43:06Z |
| ECC affine segment distortion audit | [51345530623](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345530623) | success | 2026-12-23T13:42:30Z |
| ECC full-window boundary consensus audit | [51345530582](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345530582) | success | 2026-12-23T13:42:28Z |
| ECC full-window consensus independent holdout | [51345530574](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345530574) | success | 2026-12-23T13:42:32Z |
| ECC boundary discovery with spurious observations | [51345530464](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345530464) | success | 2026-12-23T13:42:46Z |
| ECC full-window consensus independent holdout | [51345432586](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345432586) | success | 2026-12-23T13:41:52Z |
| ECC full-window boundary consensus audit | [51345433032](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345433032) | success | 2026-12-23T13:42:12Z |
| ECC missing boundary observations audit | [51345432421](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345432421) | success | 2026-12-23T13:41:48Z |
| ECC affine segment distortion audit | [51345432596](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345432596) | success | 2026-12-23T13:41:41Z |
| ECC boundary discovery with spurious observations | [51345432581](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345432581) | success | 2026-12-23T13:42:07Z |
| ECC math validation and experiments | [51345432514](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345432514) | in_progress | 2026-12-23T13:49:04Z |
| ECC missing boundary observations audit | [51345421949](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421949) | success | 2026-12-23T13:41:25Z |
| ECC full-window boundary consensus audit | [51345421632](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421632) | success | 2026-12-23T13:41:14Z |
| ECC full-window consensus independent holdout | [51345421746](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421746) | success | 2026-12-23T13:41:23Z |
| ECC boundary discovery with spurious observations | [51345421685](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421685) | success | 2026-12-23T13:41:37Z |
| ECC affine segment distortion audit | [51345421749](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421749) | success | 2026-12-23T13:41:27Z |
| ECC math validation and experiments | [51345421863](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345421863) | in_progress | 2026-12-23T13:48:26Z |
| ECC full-window consensus independent holdout | [51345414344](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414344) | success | 2026-12-23T13:40:35Z |
| ECC missing boundary observations audit | [51345414347](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414347) | success | 2026-12-23T13:41:06Z |
| ECC full-window boundary consensus audit | [51345414313](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414313) | success | 2026-12-23T13:40:58Z |
| ECC boundary discovery with spurious observations | [51345414359](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414359) | success | 2026-12-23T13:41:04Z |
| ECC affine segment distortion audit | [51345414319](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414319) | success | 2026-12-23T13:41:14Z |
| ECC math validation and experiments | [51345414324](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345414324) | in_progress | 2026-12-23T13:47:51Z |
| ECC full-window consensus independent holdout | [51345406956](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345406956) | success | 2026-12-23T13:40:06Z |
| ECC affine segment distortion audit | [51345407049](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345407049) | success | 2026-12-23T13:39:40Z |
| ECC full-window boundary consensus audit | [51345406965](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345406965) | success | 2026-12-23T13:39:54Z |
| ECC boundary discovery with spurious observations | [51345406945](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345406945) | success | 2026-12-23T13:39:32Z |
| ECC missing boundary observations audit | [51345406973](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345406973) | success | 2026-12-23T13:39:54Z |
| ECC math validation and experiments | [51345407159](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345407159) | in_progress | 2026-12-23T13:47:42Z |
| ECC full-window boundary consensus audit | [51345397912](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345397912) | success | 2026-12-23T13:39:09Z |
| ECC boundary discovery with spurious observations | [51345397780](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345397780) | success | 2026-12-23T13:39:01Z |
| ECC full-window consensus independent holdout | [51345397822](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345397822) | success | 2026-12-23T13:39:04Z |
| ECC affine segment distortion audit | [51345398019](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345398019) | success | 2026-12-23T13:39:20Z |
| ECC missing boundary observations audit | [51345397899](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345397899) | success | 2026-12-23T13:39:19Z |
| ECC math validation and experiments | [51345398364](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345398364) | in_progress | 2026-12-23T13:47:17Z |
| ECC missing boundary observations audit | [51345388309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345388309) | success | 2026-12-23T13:38:35Z |
| ECC boundary discovery with spurious observations | [51345388363](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51345388363) | success | 2026-12-23T13:38:40Z |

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

- List artifacts run=51346467913: HTTP Error 403: Forbidden
- List artifacts run=51346468028: HTTP Error 403: Forbidden
- List artifacts run=51346467916: HTTP Error 403: Forbidden
- List artifacts run=51345593875: HTTP Error 403: Forbidden
- List artifacts run=51345594315: HTTP Error 403: Forbidden
- List artifacts run=51345593898: HTTP Error 403: Forbidden
- List artifacts run=51345593825: HTTP Error 403: Forbidden
- List artifacts run=51345593905: HTTP Error 403: Forbidden
- List artifacts run=51345594022: HTTP Error 403: Forbidden
- List artifacts run=51345530585: HTTP Error 403: Forbidden
- List artifacts run=51345530623: HTTP Error 403: Forbidden
- List artifacts run=51345530582: HTTP Error 403: Forbidden
- List artifacts run=51345530574: HTTP Error 403: Forbidden
- List artifacts run=51345530464: HTTP Error 403: Forbidden
- List artifacts run=51345432586: HTTP Error 403: Forbidden
- List artifacts run=51345433032: HTTP Error 403: Forbidden
- List artifacts run=51345432421: HTTP Error 403: Forbidden
- List artifacts run=51345432596: HTTP Error 403: Forbidden
- List artifacts run=51345432581: HTTP Error 403: Forbidden
- List artifacts run=51345432514: HTTP Error 403: Forbidden
- List artifacts run=51345421949: HTTP Error 403: Forbidden
- List artifacts run=51345421632: HTTP Error 403: Forbidden
- List artifacts run=51345421746: HTTP Error 403: Forbidden
- List artifacts run=51345421685: HTTP Error 403: Forbidden
- List artifacts run=51345421749: HTTP Error 403: Forbidden
- List artifacts run=51345421863: HTTP Error 403: Forbidden
- List artifacts run=51345414344: HTTP Error 403: Forbidden
- List artifacts run=51345414347: HTTP Error 403: Forbidden
- List artifacts run=51345414313: HTTP Error 403: Forbidden
- List artifacts run=51345414359: HTTP Error 403: Forbidden
