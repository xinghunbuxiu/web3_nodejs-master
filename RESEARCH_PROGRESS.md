# ECC 研究进展（自动汇总）

> 生成时间：2026-12-24 02:48 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**58**
- 成功运行：**49**
- JSON 文件：**120**
- 原始记录：**22521**
- 有效记录：**5552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 1524 | 70.4% | 1.00 |
| 4 | 1616 | 91.5% | 1.00 |
| 5 | 1372 | 97.2% | 1.00 |
| 6 | 1040 | 98.3% | 1.00 |

- 总体 Top-1：**88.4%**（4908/5552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.2%**（3835/4028）
- 错误排名中 score margin 为 0：**574/644**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**3000**
- 接受：**2139**；拒绝：**861**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（2139/2139）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 744 | 483 | 100.0% |
| 4 | 924 | 726 | 100.0% |
| 5 | 720 | 531 | 100.0% |
| 6 | 612 | 399 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51494138981](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494138981) | queued | 2026-12-24T02:44:31Z |
| ECC full-window consensus independent holdout | [51494139041](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494139041) | success | 2026-12-24T02:46:28Z |
| ECC missing boundary observations audit | [51494138954](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494138954) | success | 2026-12-24T02:46:33Z |
| ECC boundary discovery with spurious observations | [51494139018](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494139018) | success | 2026-12-24T02:46:59Z |
| ECC affine segment distortion audit | [51494138962](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494138962) | success | 2026-12-24T02:46:41Z |
| ECC full-window boundary consensus audit | [51494138958](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494138958) | success | 2026-12-24T02:47:01Z |
| ECC math validation and experiments | [51494130660](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130660) | queued | 2026-12-24T02:44:27Z |
| ECC full-window consensus independent holdout | [51494130709](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130709) | success | 2026-12-24T02:46:19Z |
| ECC affine segment distortion audit | [51494130789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130789) | success | 2026-12-24T02:46:26Z |
| ECC missing boundary observations audit | [51494130739](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130739) | success | 2026-12-24T02:46:35Z |
| ECC boundary discovery with spurious observations | [51494130776](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130776) | success | 2026-12-24T02:46:45Z |
| ECC full-window boundary consensus audit | [51494130607](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494130607) | success | 2026-12-24T02:46:54Z |
| ECC math validation and experiments | [51494125745](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125745) | queued | 2026-12-24T02:44:25Z |
| ECC missing boundary observations audit | [51494125718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125718) | success | 2026-12-24T02:46:23Z |
| ECC full-window consensus independent holdout | [51494125786](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125786) | success | 2026-12-24T02:46:18Z |
| ECC affine segment distortion audit | [51494125837](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125837) | success | 2026-12-24T02:45:44Z |
| ECC boundary discovery with spurious observations | [51494125756](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125756) | success | 2026-12-24T02:46:35Z |
| ECC full-window boundary consensus audit | [51494125730](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494125730) | success | 2026-12-24T02:46:54Z |
| ECC math validation and experiments | [51494119956](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119956) | queued | 2026-12-24T02:44:23Z |
| ECC missing boundary observations audit | [51494119726](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119726) | success | 2026-12-24T02:45:45Z |
| ECC boundary discovery with spurious observations | [51494119680](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119680) | success | 2026-12-24T02:46:22Z |
| ECC full-window boundary consensus audit | [51494119711](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119711) | success | 2026-12-24T02:45:56Z |
| ECC affine segment distortion audit | [51494119694](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119694) | success | 2026-12-24T02:45:48Z |
| ECC full-window consensus independent holdout | [51494119679](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494119679) | success | 2026-12-24T02:46:03Z |
| ECC math validation and experiments | [51494113277](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113277) | queued | 2026-12-24T02:44:20Z |
| ECC affine segment distortion audit | [51494113266](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113266) | success | 2026-12-24T02:45:15Z |
| ECC full-window boundary consensus audit | [51494113312](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113312) | success | 2026-12-24T02:45:34Z |
| ECC boundary discovery with spurious observations | [51494113176](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113176) | success | 2026-12-24T02:46:14Z |
| ECC missing boundary observations audit | [51494113229](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113229) | success | 2026-12-24T02:45:36Z |
| ECC full-window consensus independent holdout | [51494113227](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494113227) | success | 2026-12-24T02:46:02Z |
| ECC math validation and experiments | [51494107535](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107535) | queued | 2026-12-24T02:44:18Z |
| ECC affine segment distortion audit | [51494107561](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107561) | success | 2026-12-24T02:45:03Z |
| ECC full-window boundary consensus audit | [51494107520](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107520) | success | 2026-12-24T02:45:32Z |
| ECC missing boundary observations audit | [51494107428](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107428) | success | 2026-12-24T02:45:23Z |
| ECC boundary discovery with spurious observations | [51494107507](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107507) | success | 2026-12-24T02:46:07Z |
| ECC full-window consensus independent holdout | [51494107418](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494107418) | success | 2026-12-24T02:45:58Z |
| ECC boundary discovery with spurious observations | [51494102611](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102611) | success | 2026-12-24T02:44:41Z |
| ECC full-window boundary consensus audit | [51494102716](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102716) | success | 2026-12-24T02:45:00Z |
| ECC math validation and experiments | [51494102624](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102624) | queued | 2026-12-24T02:44:16Z |
| ECC affine segment distortion audit | [51494102645](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102645) | success | 2026-12-24T02:45:05Z |
| ECC missing boundary observations audit | [51494102721](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102721) | success | 2026-12-24T02:45:15Z |
| ECC full-window consensus independent holdout | [51494102637](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51494102637) | success | 2026-12-24T02:45:27Z |
| ECC missing boundary observations audit | [51493829420](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829420) | success | 2026-12-24T02:44:51Z |
| ECC math validation and experiments | [51493829445](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829445) | in_progress | 2026-12-24T02:47:48Z |
| ECC affine segment distortion audit | [51493829443](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829443) | success | 2026-12-24T02:44:01Z |
| ECC boundary discovery with spurious observations | [51493829358](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829358) | success | 2026-12-24T02:44:10Z |
| ECC full-window boundary consensus audit | [51493829451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829451) | success | 2026-12-24T02:44:24Z |
| ECC full-window consensus independent holdout | [51493829414](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493829414) | success | 2026-12-24T02:45:03Z |
| ECC full-window consensus independent holdout | [51493764141](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764141) | success | 2026-12-24T02:44:50Z |
| ECC boundary discovery with spurious observations | [51493764105](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764105) | success | 2026-12-24T02:43:47Z |
| ECC affine segment distortion audit | [51493764137](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764137) | success | 2026-12-24T02:43:49Z |
| ECC full-window boundary consensus audit | [51493764046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764046) | success | 2026-12-24T02:44:27Z |
| ECC missing boundary observations audit | [51493764119](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764119) | success | 2026-12-24T02:44:09Z |
| ECC math validation and experiments | [51493764074](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493764074) | in_progress | 2026-12-24T02:47:30Z |
| ECC affine segment distortion audit | [51493757706](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493757706) | success | 2026-12-24T02:43:21Z |
| ECC full-window consensus independent holdout | [51493757626](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493757626) | success | 2026-12-24T02:44:36Z |
| ECC boundary discovery with spurious observations | [51493757732](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493757732) | success | 2026-12-24T02:43:50Z |
| ECC full-window boundary consensus audit | [51493757714](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51493757714) | success | 2026-12-24T02:44:08Z |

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

- JSON parse run=51493829445 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51493829445 name=ecc-source-seven-piece-visualization-51493829445
- JSON parse run=51493764074 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51493764074 name=ecc-source-seven-piece-visualization-51493764074
