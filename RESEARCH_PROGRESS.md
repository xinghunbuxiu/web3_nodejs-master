# ECC 研究进展（自动汇总）

> 生成时间：2026-12-25 15:19 UTC  
> 分支：research/ecc-math-validation  
> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。

## 1. 自动采集概况

- 匹配的 Actions 运行：**49**
- 成功运行：**46**
- JSON 文件：**259**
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
| ECC boundary discovery with spurious observations | [51804710860](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710860) | success | 2026-12-25T15:09:14Z |
| ECC full-window boundary consensus audit | [51804710799](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710799) | success | 2026-12-25T15:09:16Z |
| ECC missing boundary observations audit | [51804710948](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710948) | success | 2026-12-25T15:09:16Z |
| ECC full-window consensus independent holdout | [51804710789](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710789) | success | 2026-12-25T15:09:27Z |
| ECC affine segment distortion audit | [51804710790](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710790) | success | 2026-12-25T15:09:09Z |
| ECC math validation and experiments | [51804710782](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51804710782) | in_progress | 2026-12-25T15:17:37Z |
| ECC affine segment distortion audit | [51799897854](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897854) | success | 2026-12-25T14:30:11Z |
| ECC missing boundary observations audit | [51799897848](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897848) | success | 2026-12-25T14:30:16Z |
| ECC boundary discovery with spurious observations | [51799897920](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897920) | success | 2026-12-25T14:30:15Z |
| ECC full-window boundary consensus audit | [51799897868](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897868) | success | 2026-12-25T14:30:13Z |
| ECC full-window consensus independent holdout | [51799897859](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897859) | success | 2026-12-25T14:30:25Z |
| ECC math validation and experiments | [51799897929](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51799897929) | success | 2026-12-25T14:47:40Z |
| ECC math validation and experiments | [51796782262](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782262) | success | 2026-12-25T14:17:25Z |
| ECC missing boundary observations audit | [51796782164](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782164) | success | 2026-12-25T14:04:50Z |
| ECC full-window boundary consensus audit | [51796782167](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782167) | success | 2026-12-25T14:04:51Z |
| ECC affine segment distortion audit | [51796782098](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782098) | success | 2026-12-25T14:04:53Z |
| ECC full-window consensus independent holdout | [51796782190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782190) | success | 2026-12-25T14:05:03Z |
| ECC boundary discovery with spurious observations | [51796782201](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51796782201) | success | 2026-12-25T14:05:08Z |
| ECC boundary discovery with spurious observations | [51794729802](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729802) | success | 2026-12-25T13:47:54Z |
| ECC full-window boundary consensus audit | [51794729780](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729780) | success | 2026-12-25T13:47:52Z |
| ECC missing boundary observations audit | [51794729809](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729809) | success | 2026-12-25T13:47:52Z |
| ECC affine segment distortion audit | [51794729920](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729920) | success | 2026-12-25T13:47:53Z |
| ECC full-window consensus independent holdout | [51794729792](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729792) | success | 2026-12-25T13:48:05Z |
| ECC math validation and experiments | [51794729791](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794729791) | success | 2026-12-25T14:03:58Z |
| ECC affine segment distortion audit | [51794392472](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392472) | success | 2026-12-25T13:45:04Z |
| ECC boundary discovery with spurious observations | [51794392442](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392442) | success | 2026-12-25T13:45:10Z |
| ECC missing boundary observations audit | [51794392490](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392490) | success | 2026-12-25T13:45:09Z |
| ECC full-window boundary consensus audit | [51794392451](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392451) | success | 2026-12-25T13:45:08Z |
| ECC full-window consensus independent holdout | [51794392491](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392491) | success | 2026-12-25T13:45:19Z |
| ECC math validation and experiments | [51794392436](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51794392436) | success | 2026-12-25T13:57:16Z |
| ECC affine segment distortion audit | [51793324261](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324261) | success | 2026-12-25T13:36:41Z |
| ECC missing boundary observations audit | [51793324322](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324322) | success | 2026-12-25T13:36:50Z |
| ECC full-window consensus independent holdout | [51793324508](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324508) | success | 2026-12-25T13:36:35Z |
| ECC boundary discovery with spurious observations | [51793324336](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324336) | success | 2026-12-25T13:36:52Z |
| ECC full-window boundary consensus audit | [51793324374](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324374) | success | 2026-12-25T13:37:12Z |
| ECC math validation and experiments | [51793324457](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793324457) | success | 2026-12-25T13:49:05Z |
| ECC full-window boundary consensus audit | [51793315301](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315301) | success | 2026-12-25T13:36:23Z |
| ECC affine segment distortion audit | [51793315283](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315283) | success | 2026-12-25T13:36:27Z |
| ECC boundary discovery with spurious observations | [51793315292](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315292) | success | 2026-12-25T13:36:40Z |
| ECC full-window consensus independent holdout | [51793315223](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315223) | success | 2026-12-25T13:36:43Z |
| ECC missing boundary observations audit | [51793315272](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315272) | success | 2026-12-25T13:36:50Z |
| ECC math validation and experiments | [51793315307](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793315307) | failure | 2026-12-25T13:49:09Z |
| ECC affine segment distortion audit | [51793310928](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793310928) | success | 2026-12-25T13:36:03Z |
| ECC full-window boundary consensus audit | [51793311033](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311033) | success | 2026-12-25T13:36:06Z |
| ECC missing boundary observations audit | [51793311096](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311096) | success | 2026-12-25T13:36:08Z |
| ECC full-window consensus independent holdout | [51793311042](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311042) | success | 2026-12-25T13:36:17Z |
| ECC boundary discovery with spurious observations | [51793310971](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793310971) | success | 2026-12-25T13:36:22Z |
| ECC math validation and experiments | [51793311084](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51793311084) | failure | 2026-12-25T13:50:39Z |
| ECC missing boundary observations audit | [51792098054](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51792098054) | success | 2026-12-25T13:26:19Z |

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

- JSON parse run=51804710782 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51804710782 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51804710782 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51804710782 name=ecc-trajectory-scale-audit-51804710782
- JSON parse run=51804710782 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51804710782 name=ecc-source-seven-piece-visualization-51804710782
- JSON parse run=51804710782 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51804710782 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51804710782 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51804710782 name=ecc-seven-piece-quantization-robustness-51804710782
- JSON parse run=51799897929 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51799897929 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51799897929 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51799897929 name=ecc-trajectory-scale-audit-51799897929
- JSON parse run=51799897929 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51799897929 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51799897929 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51799897929 name=ecc-seven-piece-quantization-robustness-51799897929
- JSON parse run=51799897929 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51799897929 name=ecc-source-seven-piece-visualization-51799897929
- JSON parse run=51796782262 seed-20270151.json: Extra data: line 170014 column 2 (char 4176289)
- JSON parse run=51796782262 seed-20270152.json: Extra data: line 170014 column 2 (char 4173217)
- JSON parse run=51796782262 seed-20270153.json: Extra data: line 170014 column 2 (char 4176049)
- Artifact contained no JSON run=51796782262 name=ecc-seven-piece-quantization-robustness-51796782262
- JSON parse run=51796782262 seed-20261221.json: Extra data: line 3350 column 2 (char 124399)
- JSON parse run=51796782262 seed-20261222.json: Extra data: line 3350 column 2 (char 124386)
- JSON parse run=51796782262 seed-20261220.json: Extra data: line 3350 column 2 (char 124405)
- Artifact contained no JSON run=51796782262 name=ecc-trajectory-scale-audit-51796782262
- JSON parse run=51796782262 summary.json: Extra data: line 113 column 2 (char 2069)
- Artifact contained no JSON run=51796782262 name=ecc-source-seven-piece-visualization-51796782262
