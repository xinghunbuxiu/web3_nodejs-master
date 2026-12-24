# EXP-084 · 坐标范围与曲线成员资格分层审计

目标：验证 SEC1 坐标范围 guard 与曲线成员资格检查是两个不同阶段。

| 检查项 | 结果 |
|---|---|
| allCoordinateBoundsAcceptedByGuard | PASS |
| validControlsAcceptedAndCurveValidated | PASS |
| offCurveInputsRejectedByNative | PASS |
| offCurveInputsFailCurveValidation | PASS |
| guardAcceptanceDoesNotImplyCurveMembership | PASS |

## 样本结果

| 样本 | guard | 原生 verifier | parser | 曲线验证 | 独立方程 |
|---|---|---|---|---|---|
| valid-public-1 | true | true | true | true | true |
| valid-public-2 | true | true | true | true | true |
| in-field-off-curve-1-1 | true | false | true | false | false |
| in-field-off-curve-2-3 | true | false | true | false | false |
| in-field-off-curve-0-0 | true | false | true | false | false |
| in-field-off-curve-1-2 | true | false | true | false | false |

结论：坐标都在有限域范围内，只能说明满足坐标范围条件；仍必须执行曲线方程/成员资格验证。

总体状态：COMPLETE
