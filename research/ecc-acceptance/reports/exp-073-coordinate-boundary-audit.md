# EXP-073 · secp256k1 坐标边界与曲线成员校验

- 范围：公开仿射点坐标边界、曲线方程成员关系及三实现输入校验一致性。
- 正向样本：3 个公开玩具点及其群取负点。
- 负向样本：x/y 等于字段素数、明显不在曲线上的坐标组合。
- 不涉及秘密恢复或有序轨迹分析。

| 检查项 | 结果 |
|---|---|
| validPointsSatisfyCurveEquation | PASS |
| validPointsAcceptedByAll | PASS |
| invalidPointsFailCurveEquation | PASS |
| invalidPointsRejectedByAll | PASS |
| implementationAgreement | PASS |

## 逐点结果

| 样本 | 曲线方程 | libsecp256k1 | elliptic | ethers |
|---|---|---|---|---|
| generator-multiple-1 | 是 | 接受 | 接受 | 接受 |
| public-point-negation-1 | 是 | 接受 | 接受 | 接受 |
| generator-multiple-2 | 是 | 接受 | 接受 | 接受 |
| public-point-negation-2 | 是 | 接受 | 接受 | 接受 |
| generator-multiple-3 | 是 | 接受 | 接受 | 接受 |
| public-point-negation-3 | 是 | 接受 | 接受 | 接受 |
| x-equals-field-prime | 否 | 拒绝 | 拒绝 | 拒绝 |
| y-equals-field-prime | 否 | 拒绝 | 拒绝 | 拒绝 |
| off-curve-zero-zero | 否 | 拒绝 | 拒绝 | 拒绝 |
| off-curve-y-incremented | 否 | 拒绝 | 拒绝 | 拒绝 |
| off-curve-near-boundary | 否 | 拒绝 | 拒绝 | 拒绝 |

总体状态：**COMPLETE**。
