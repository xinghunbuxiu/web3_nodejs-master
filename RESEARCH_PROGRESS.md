# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 06:58 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**57**
- 成功运行：**52**
- JSON 文件：**13**
- 原始记录：**20521**
- 有效记录：**3552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1028 | 69.4% | 1.00 |
| 4 | 1000 | 91.3% | 1.00 |
| 5 | 892 | 97.5% | 1.00 |
| 6 | 632 | 98.7% | 1.00 |

- 总体 Top-1：**87.8%**（3120/3552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.4%**（2407/2524）
- 错误排名中 score margin 为 0：**384/432**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**1000**
- 接受：**713**；拒绝：**287**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（713/713）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 248 | 161 | 100.0% |
| 4 | 308 | 242 | 100.0% |
| 5 | 240 | 177 | 100.0% |
| 6 | 204 | 133 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC affine segment distortion audit | [51743267725](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267725) | success | 2026-12-25T06:56:30Z |
| ECC math validation and experiments | [51743267670](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267670) | in_progress | 2026-12-25T06:56:30Z |
| ECC full-window consensus independent holdout | [51743267689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267689) | success | 2026-12-25T06:56:47Z |
| ECC boundary discovery with spurious observations | [51743267709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267709) | success | 2026-12-25T06:56:36Z |
| ECC missing boundary observations audit | [51743267791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267791) | success | 2026-12-25T06:56:33Z |
| ECC full-window boundary consensus audit | [51743267650](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743267650) | success | 2026-12-25T06:56:35Z |
| ECC full-window consensus independent holdout | [51743262696](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262696) | success | 2026-12-25T06:56:28Z |
| ECC affine segment distortion audit | [51743262713](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262713) | success | 2026-12-25T06:56:12Z |
| ECC missing boundary observations audit | [51743262666](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262666) | success | 2026-12-25T06:56:14Z |
| ECC math validation and experiments | [51743262687](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262687) | in_progress | 2026-12-25T06:56:18Z |
| ECC boundary discovery with spurious observations | [51743262689](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262689) | success | 2026-12-25T06:56:19Z |
| ECC full-window boundary consensus audit | [51743262737](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51743262737) | success | 2026-12-25T06:56:19Z |
| ECC full-window consensus independent holdout | [51741652629](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652629) | success | 2026-12-25T06:44:18Z |
| ECC boundary discovery with spurious observations | [51741652548](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652548) | success | 2026-12-25T06:44:18Z |
| ECC affine segment distortion audit | [51741652600](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652600) | success | 2026-12-25T06:44:02Z |
| ECC missing boundary observations audit | [51741652532](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652532) | success | 2026-12-25T06:44:01Z |
| ECC full-window boundary consensus audit | [51741652545](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652545) | success | 2026-12-25T06:43:58Z |
| ECC math validation and experiments | [51741652594](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741652594) | success | 2026-12-25T06:55:50Z |
| ECC missing boundary observations audit | [51741648402](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648402) | success | 2026-12-25T06:43:42Z |
| ECC affine segment distortion audit | [51741648364](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648364) | success | 2026-12-25T06:43:47Z |
| ECC full-window consensus independent holdout | [51741648362](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648362) | success | 2026-12-25T06:43:55Z |
| ECC boundary discovery with spurious observations | [51741648303](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648303) | success | 2026-12-25T06:43:40Z |
| ECC full-window boundary consensus audit | [51741648326](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648326) | success | 2026-12-25T06:43:45Z |
| ECC math validation and experiments | [51741648281](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741648281) | in_progress | 2026-12-25T06:58:21Z |
| ECC full-window consensus independent holdout | [51741012524](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012524) | success | 2026-12-25T06:39:22Z |
| ECC affine segment distortion audit | [51741012571](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012571) | success | 2026-12-25T06:39:07Z |
| ECC full-window boundary consensus audit | [51741012553](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012553) | success | 2026-12-25T06:39:09Z |
| ECC missing boundary observations audit | [51741012453](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012453) | success | 2026-12-25T06:39:12Z |
| ECC boundary discovery with spurious observations | [51741012457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012457) | success | 2026-12-25T06:39:31Z |
| ECC math validation and experiments | [51741012544](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741012544) | success | 2026-12-25T06:51:33Z |
| ECC missing boundary observations audit | [51741008245](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008245) | success | 2026-12-25T06:38:51Z |
| ECC full-window boundary consensus audit | [51741008240](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008240) | success | 2026-12-25T06:38:48Z |
| ECC boundary discovery with spurious observations | [51741008188](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008188) | success | 2026-12-25T06:38:48Z |
| ECC affine segment distortion audit | [51741008238](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008238) | success | 2026-12-25T06:38:47Z |
| ECC full-window consensus independent holdout | [51741008383](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008383) | success | 2026-12-25T06:39:18Z |
| ECC math validation and experiments | [51741008225](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51741008225) | failure | 2026-12-25T06:55:53Z |
| ECC full-window consensus independent holdout | [51740460309](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460309) | success | 2026-12-25T06:35:23Z |
| ECC missing boundary observations audit | [51740460220](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460220) | success | 2026-12-25T06:35:26Z |
| ECC full-window boundary consensus audit | [51740460242](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460242) | success | 2026-12-25T06:35:17Z |
| ECC math validation and experiments | [51740460294](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460294) | failure | 2026-12-25T06:47:45Z |
| ECC boundary discovery with spurious observations | [51740460226](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460226) | success | 2026-12-25T06:34:53Z |
| ECC affine segment distortion audit | [51740460205](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740460205) | success | 2026-12-25T06:34:55Z |
| ECC affine segment distortion audit | [51740455356](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455356) | success | 2026-12-25T06:34:51Z |
| ECC boundary discovery with spurious observations | [51740455287](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455287) | success | 2026-12-25T06:34:55Z |
| ECC full-window boundary consensus audit | [51740455378](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455378) | success | 2026-12-25T06:34:55Z |
| ECC missing boundary observations audit | [51740455241](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455241) | success | 2026-12-25T06:34:59Z |
| ECC full-window consensus independent holdout | [51740455330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455330) | success | 2026-12-25T06:35:18Z |
| ECC math validation and experiments | [51740455185](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51740455185) | success | 2026-12-25T06:47:07Z |
| ECC boundary discovery with spurious observations | [51739958330](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958330) | success | 2026-12-25T06:31:05Z |
| ECC affine segment distortion audit | [51739958323](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958323) | success | 2026-12-25T06:31:06Z |
| ECC missing boundary observations audit | [51739958290](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958290) | success | 2026-12-25T06:31:09Z |
| ECC full-window consensus independent holdout | [51739958307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958307) | success | 2026-12-25T06:31:25Z |
| ECC full-window boundary consensus audit | [51739958466](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958466) | success | 2026-12-25T06:31:27Z |
| EXP-139 Ordered trajectory test | [51739958423](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958423) | success | 2026-12-25T06:31:38Z |
| ECC math validation and experiments | [51739958461](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739958461) | success | 2026-12-25T06:40:56Z |
| ECC full-window consensus independent holdout | [51739952865](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952865) | success | 2026-12-25T06:31:01Z |
| ECC boundary discovery with spurious observations | [51739952721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51739952721) | success | 2026-12-25T06:30:49Z |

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

- JSON parse run=51743267670 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51743267670 name=ecc-source-seven-piece-visualization-51743267670
- Download artifact run=51743262696 ecc-full-window-consensus-holdout-51743262696: error downloading ecc-full-window-consensus-holdout-51743262696: HTTP 403: API rate limit exceeded for installation. If you reach out to GitHub Support for help, please include the request ID 040C:2C1C17:188F6F2:277D55A:6B2E1419 and timestamp 2026-12-25 06:58:33 UTC. For more on scraping GitHub and how it may affect your rights, please review our Terms of Service (https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (https://api.github.com/repos/xinghunbuxiu/web3_nodejs-master/actions/artifacts/17831882207/zip)
- List artifacts run=51743262713: HTTP Error 403: Forbidden
- List artifacts run=51743262666: HTTP Error 403: Forbidden
- List artifacts run=51743262687: HTTP Error 403: Forbidden
- List artifacts run=51743262689: HTTP Error 403: Forbidden
- List artifacts run=51743262737: HTTP Error 403: Forbidden
- List artifacts run=51741652629: HTTP Error 403: Forbidden
- List artifacts run=51741652548: HTTP Error 403: Forbidden
- List artifacts run=51741652600: HTTP Error 403: Forbidden
- List artifacts run=51741652532: HTTP Error 403: Forbidden
- List artifacts run=51741652545: HTTP Error 403: Forbidden
- List artifacts run=51741652594: HTTP Error 403: Forbidden
- List artifacts run=51741648402: HTTP Error 403: Forbidden
- List artifacts run=51741648364: HTTP Error 403: Forbidden
- List artifacts run=51741648362: HTTP Error 403: Forbidden
- List artifacts run=51741648303: HTTP Error 403: Forbidden
- List artifacts run=51741648326: HTTP Error 403: Forbidden
- List artifacts run=51741648281: HTTP Error 403: Forbidden
- List artifacts run=51741012524: HTTP Error 403: Forbidden
- List artifacts run=51741012571: HTTP Error 403: Forbidden
- List artifacts run=51741012553: HTTP Error 403: Forbidden
- List artifacts run=51741012453: HTTP Error 403: Forbidden
- List artifacts run=51741012457: HTTP Error 403: Forbidden
- List artifacts run=51741012544: HTTP Error 403: Forbidden
- List artifacts run=51741008245: HTTP Error 403: Forbidden
- List artifacts run=51741008240: HTTP Error 403: Forbidden
- List artifacts run=51741008188: HTTP Error 403: Forbidden
- List artifacts run=51741008238: HTTP Error 403: Forbidden
