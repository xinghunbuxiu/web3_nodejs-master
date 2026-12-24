# EXP-086 · SEC1 guard 输入容器与视图边界审计

使用同一个公开压缩公钥，比较 Buffer、Uint8Array、带偏移视图、subarray，以及不支持的容器类型。

| 检查项 | 结果 |
|---|---|
| allExpectedContainerDecisionsMatch | PASS |
| allSupportedViewsAcceptedByNativeAndGuard | PASS |
| allUint8ArrayInputsRemainUnchanged | PASS |
| offsetViewUsesOnlyItsVisibleBytes | PASS |
| unsupportedContainersRejected | PASS |
| malformedLengthRejected | PASS |

## 样本

| 样本 | guard | native | 输入未变 | 原因 |
|---|---:|---:|---:|---|
| buffer | true | true | true | — |
| plain-uint8array | true | true | true | — |
| offset-uint8array-view | true | true | true | — |
| subarray-view | true | true | true | — |
| dataview | false | false | n/a | type |
| plain-number-array | false | false | n/a | type |
| arraybuffer | false | false | n/a | type |
| short-uint8array | false | false | true | length |

结论仅适用于本次 guard 与依赖版本；输入容器支持范围应由应用接口明确规定。

总体状态：COMPLETE
