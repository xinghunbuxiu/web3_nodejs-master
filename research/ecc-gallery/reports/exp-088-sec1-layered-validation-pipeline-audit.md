# EXP-088 · SEC1 分层验证流水线审计

目标：把编码类型/长度/前缀/坐标范围检查，与压缩点提升及曲线成员资格验证放入同一公开合成测试矩阵。

| 检查项 | 结果 |
|---|---|
| validControlsPassGuardNativeAndCurveValidation | PASS |
| nonLiftablePointsPassShapeGuardButFailPointValidation | PASS |
| allMalformedEncodingsRejectedByGuard | PASS |
| nativeVerifierRejectsAllInvalidEncodings | PASS |
| parserNeverMarksInvalidEncodingAsCurvePoint | PASS |
| canonicalRangePrefixAndLengthAreDistinctGuardStages | PASS |
| fixtureCoverageComplete | PASS |

| Fixture | 预期类别 | Guard | Native | Parser | Curve |
|---|---|---:|---:|---:|---:|
| valid-public-control-1 | valid | true | true | true | true |
| valid-public-control-2 | valid | true | true | true | true |
| valid-public-control-3 | valid | true | true | true | true |
| non-liftable-x-0-prefix-2 | non-liftable | true | false | false | false |
| non-liftable-x-0-prefix-3 | non-liftable | true | false | false | false |
| non-liftable-x-5-prefix-2 | non-liftable | true | false | false | false |
| non-liftable-x-5-prefix-3 | non-liftable | true | false | false | false |
| non-liftable-x-7-prefix-2 | non-liftable | true | false | false | false |
| non-liftable-x-7-prefix-3 | non-liftable | true | false | false | false |
| non-liftable-x-9-prefix-2 | non-liftable | true | false | false | false |
| non-liftable-x-9-prefix-3 | non-liftable | true | false | false | false |
| out-of-field-x-p | range | false | false | false | false |
| wrong-prefix | prefix | false | false | false | false |
| short-encoding | length | false | false | false | false |

结论：输入 guard 是流水线的第一层，不是公钥有效性判定。非平方剩余样本能通过结构/范围检查，但必须在点提升阶段拒绝。

总体状态：COMPLETE
