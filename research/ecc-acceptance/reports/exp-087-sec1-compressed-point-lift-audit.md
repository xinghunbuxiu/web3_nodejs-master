# EXP-087 · SEC1 压缩点曲线提升审计

目标：区分压缩编码结构/坐标范围检查与 x 坐标是否能提升为曲线点。对每个非平方剩余样本测试 0x02、0x03 两种前缀。

| 检查项 | 结果 |
|---|---|
| allFixturesHaveCoordinatesInField | PASS |
| guardAcceptsAllWellFormedInFieldEncodings | PASS |
| independentEquationConfirmsNoSquareRoots | PASS |
| nativeVerifierRejectsAllNonLiftablePoints | PASS |
| parserDoesNotYieldValidatedCurvePoints | PASS |
| bothPrefixesCoveredForEveryFixture | PASS |

| x | prefix | guard | native | parser | curve | RHS 是否为平方剩余 |
|---|---:|---:|---:|---:|---:|---:|
| 0x0000000000000000000000000000000000000000000000000000000000000000 | 2 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000000 | 3 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000005 | 2 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000005 | 3 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000007 | 2 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000007 | 3 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000009 | 2 | true | false | false | false | false |
| 0x0000000000000000000000000000000000000000000000000000000000000009 | 3 | true | false | false | false | false |

结论：坐标处于有限域且编码形状合法，仍不足以保证存在对应曲线点；压缩点解析必须完成平方根/点提升检查。

总体状态：COMPLETE
