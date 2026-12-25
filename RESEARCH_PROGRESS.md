# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 13:38 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**45**
- 成功运行：**38**
- JSON 文件：**172**
- 原始记录：**38769**
- 有效记录：**8552**
- 跳过记录：**1195**

## 2. Full-window consensus 实测指标

| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |
|---:|---:|---:|---:|
| 3 | 2268 | 71.1% | 1.00 |
| 4 | 2540 | 91.7% | 1.00 |
| 5 | 2092 | 97.0% | 1.00 |
| 6 | 1652 | 98.0% | 1.00 |

- 总体 Top-1：**88.8%**（7590/8552）
- 中位真实排名：**1.00**
- 共享点数不少于 4 的 Top-1：**95.1%**（5977/6284）
- 错误排名中 score margin 为 0：**859/962**
- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。

## 3. 置信度拒绝机制（冻结阈值 0.005）

- 新种子测试记录：**6000**
- 接受：**4278**；拒绝：**1722**；覆盖率：**71.3%**
- 接受集 Top-1：**100.0%**（4278/4278）
| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |
|---:|---:|---:|---:|
| 3 | 1488 | 966 | 100.0% |
| 4 | 1848 | 1452 | 100.0% |
| 5 | 1440 | 1062 | 100.0% |
| 6 | 1224 | 798 | 100.0% |

## 4. Actions 运行记录

| Workflow | Run | 结论 | 更新时间 |
|---|---:|---|---|
| ECC math validation and experiments | [51793324457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324457) | queued | 2026-12-25T13:35:52Z |
| ECC affine segment distortion audit | [51793324261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324261) | success | 2026-12-25T13:36:41Z |
| ECC missing boundary observations audit | [51793324322](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324322) | success | 2026-12-25T13:36:50Z |
| ECC full-window consensus independent holdout | [51793324508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324508) | success | 2026-12-25T13:36:35Z |
| ECC boundary discovery with spurious observations | [51793324336](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324336) | success | 2026-12-25T13:36:52Z |
| ECC full-window boundary consensus audit | [51793324374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324374) | success | 2026-12-25T13:37:12Z |
| ECC full-window boundary consensus audit | [51793315301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315301) | success | 2026-12-25T13:36:23Z |
| ECC affine segment distortion audit | [51793315283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315283) | success | 2026-12-25T13:36:27Z |
| ECC boundary discovery with spurious observations | [51793315292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315292) | success | 2026-12-25T13:36:40Z |
| ECC full-window consensus independent holdout | [51793315223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315223) | success | 2026-12-25T13:36:43Z |
| ECC missing boundary observations audit | [51793315272](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315272) | success | 2026-12-25T13:36:50Z |
| ECC math validation and experiments | [51793315307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315307) | in_progress | 2026-12-25T13:37:15Z |
| ECC affine segment distortion audit | [51793310928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793310928) | success | 2026-12-25T13:36:03Z |
| ECC full-window boundary consensus audit | [51793311033](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311033) | success | 2026-12-25T13:36:06Z |
| ECC missing boundary observations audit | [51793311096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311096) | success | 2026-12-25T13:36:08Z |
| ECC full-window consensus independent holdout | [51793311042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311042) | success | 2026-12-25T13:36:17Z |
| ECC boundary discovery with spurious observations | [51793310971](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793310971) | success | 2026-12-25T13:36:22Z |
| ECC math validation and experiments | [51793311084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311084) | in_progress | 2026-12-25T13:36:37Z |
| ECC missing boundary observations audit | [51792098054](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098054) | success | 2026-12-25T13:26:19Z |
| ECC full-window consensus independent holdout | [51792098086](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098086) | success | 2026-12-25T13:26:17Z |
| ECC full-window boundary consensus audit | [51792098022](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098022) | success | 2026-12-25T13:26:03Z |
| ECC boundary discovery with spurious observations | [51792098059](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098059) | success | 2026-12-25T13:26:04Z |
| ECC affine segment distortion audit | [51792098089](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098089) | success | 2026-12-25T13:26:03Z |
| ECC math validation and experiments | [51792098046](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098046) | in_progress | 2026-12-25T13:37:26Z |
| ECC full-window boundary consensus audit | [51791769738](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769738) | success | 2026-12-25T13:24:15Z |
| ECC missing boundary observations audit | [51791769676](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769676) | success | 2026-12-25T13:23:45Z |
| ECC full-window consensus independent holdout | [51791769718](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769718) | success | 2026-12-25T13:23:59Z |
| ECC affine segment distortion audit | [51791769636](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769636) | success | 2026-12-25T13:23:59Z |
| ECC boundary discovery with spurious observations | [51791769872](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769872) | success | 2026-12-25T13:24:00Z |
| ECC math validation and experiments | [51791769731](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791769731) | failure | 2026-12-25T13:36:56Z |
| ECC missing boundary observations audit | [51791742980](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791742980) | success | 2026-12-25T13:23:31Z |
| ECC full-window boundary consensus audit | [51791743023](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791743023) | success | 2026-12-25T13:24:05Z |
| ECC affine segment distortion audit | [51791743032](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791743032) | success | 2026-12-25T13:23:59Z |
| ECC full-window consensus independent holdout | [51791743010](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791743010) | success | 2026-12-25T13:23:57Z |
| ECC boundary discovery with spurious observations | [51791743020](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791743020) | success | 2026-12-25T13:23:35Z |
| ECC math validation and experiments | [51791743037](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791743037) | in_progress | 2026-12-25T13:24:46Z |
| ECC boundary discovery with spurious observations | [51791738196](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738196) | success | 2026-12-25T13:23:29Z |
| ECC missing boundary observations audit | [51791738199](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738199) | success | 2026-12-25T13:23:29Z |
| ECC full-window boundary consensus audit | [51791738228](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738228) | success | 2026-12-25T13:23:08Z |
| ECC affine segment distortion audit | [51791738239](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738239) | success | 2026-12-25T13:23:36Z |
| ECC full-window consensus independent holdout | [51791738125](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738125) | success | 2026-12-25T13:24:00Z |
| ECC math validation and experiments | [51791738136](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791738136) | in_progress | 2026-12-25T13:24:29Z |
| ECC full-window boundary consensus audit | [51791730480](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791730480) | success | 2026-12-25T13:23:14Z |
| ECC affine segment distortion audit | [51791730511](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791730511) | success | 2026-12-25T13:23:18Z |
| ECC boundary discovery with spurious observations | [51791730467](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51791730467) | success | 2026-12-25T13:23:30Z |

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

- JSON parse run=51793315307 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51793315307 name=ecc-source-seven-piece-visualization-51793315307
- JSON parse run=51793311084 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51793311084 name=ecc-source-seven-piece-visualization-51793311084
- JSON parse run=51792098046 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51792098046 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51792098046 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51792098046 name=ecc-trajectory-scale-audit-51792098046
- JSON parse run=51792098046 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51792098046 name=ecc-source-seven-piece-visualization-51792098046
- JSON parse run=51792098046 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51792098046 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51792098046 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51792098046 name=ecc-seven-piece-quantization-robustness-51792098046
- JSON parse run=51791769731 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51791769731 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51791769731 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51791769731 name=ecc-seven-piece-quantization-robustness-51791769731
- JSON parse run=51791769731 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51791769731 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51791769731 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51791769731 name=ecc-trajectory-scale-audit-51791769731
- JSON parse run=51791769731 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51791769731 name=ecc-source-seven-piece-visualization-51791769731
- JSON parse run=51791743037 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51791743037 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51791743037 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51791743037 name=ecc-trajectory-scale-audit-51791743037
- JSON parse run=51791743037 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51791743037 name=ecc-source-seven-piece-visualization-51791743037
