# EXP-082 · SEC1 有限域边界 guard 审计

- 目标：独立验证压缩公钥前置 guard 对 x 坐标边界的判断是否严格等价于 x < p。
- 覆盖：x=0、1、p−2、p−1、p、p+1、2²⁵⁶−1；前缀 0x02/0x03；Buffer/Uint8Array。

## 检查结果

| 检查项 | 结果 |
|---|---|
| allXBoundaryDecisionsMatchStrictLessThanP | PASS |
| bothPrefixesHaveIdenticalFieldBoundaryBehavior | PASS |
| bufferAndUint8ArrayBehaveIdentically | PASS |
| allMalformedShapesRejectedForExpectedReason | PASS |
| boundaryMatrixHasExpectedCoverage | PASS |

## 边界矩阵

| x 样本 | 期望 guard | 0x02 / 0x03 | 容器 |
|---|---:|---|---|
| zero | true | accept / accept | Buffer |
| zero | true | accept / accept | Uint8Array |
| one | true | accept / accept | Buffer |
| one | true | accept / accept | Uint8Array |
| p-minus-two | true | accept / accept | Buffer |
| p-minus-two | true | accept / accept | Uint8Array |
| p-minus-one | true | accept / accept | Buffer |
| p-minus-one | true | accept / accept | Uint8Array |
| p | false | reject / reject | Buffer |
| p | false | reject / reject | Uint8Array |
| p-plus-one | false | reject / reject | Buffer |
| p-plus-one | false | reject / reject | Uint8Array |
| max-u256 | false | reject / reject | Buffer |
| max-u256 | false | reject / reject | Uint8Array |

## 解释
guard 接受只表示编码长度、前缀及 x<p 条件满足，不代表该 x 一定能提升为曲线点，也不代表后续公钥解析一定成功。本实验只审计输入边界判定，不涉及秘密标量。

总体状态：COMPLETE
