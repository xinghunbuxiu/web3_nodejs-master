# EXP-083 · SEC1 编码规范性与曲线点有效性区分审计

- 目标：验证 x<p 的规范编码不等于存在曲线点。
- 方法：独立计算 rhs=x³+7 mod p 的 Legendre 符号及平方根，再与 secp256k1 原生验证器、elliptic 的点验证比较。
- 覆盖：8 个公开 x 样本 × 2 个压缩奇偶前缀。

## 检查结果

| 检查项 | 结果 |
|---|---|
| allCanonicalFieldEncodingsPassGuard | PASS |
| independentSquareRootClassificationVerified | PASS |
| nativeVerifierMatchesIndependentPointValidity | PASS |
| ellipticValidationMatchesIndependentPointValidity | PASS |
| bothParityBranchesCoveredForResidueAndNonResidue | PASS |
| parserValidationIsDistinctFromGuardAcceptance | PASS |

## 样本结果

| x | prefix | guard | sqrt exists | native | elliptic validate | expected |
|---|---|---:|---:|---:|---:|---:|
| 00000000 | 0x02 | true | false | false | false | false |
| 00000000 | 0x03 | true | false | false | false | false |
| 00000001 | 0x02 | true | true | true | true | true |
| 00000001 | 0x03 | true | true | true | true | true |
| 00000002 | 0x02 | true | true | true | true | true |
| 00000002 | 0x03 | true | true | true | true | true |
| 00000003 | 0x02 | true | true | true | true | true |
| 00000003 | 0x03 | true | true | true | true | true |
| 00000004 | 0x02 | true | true | true | true | true |
| 00000004 | 0x03 | true | true | true | true | true |
| 00000005 | 0x02 | true | false | false | false | false |
| 00000005 | 0x03 | true | false | false | false | false |
| 00000007 | 0x02 | true | false | false | false | false |
| 00000007 | 0x03 | true | false | false | false | false |
| fffffc2e | 0x02 | true | false | false | false | false |
| fffffc2e | 0x03 | true | false | false | false | false |

## 结论
前置 guard 只负责 SEC1 字节形态与 x<p 的编码规范性；曲线点有效性还需要验证 x³+7 是否为有限域平方剩余，并正确处理压缩前缀指定的 y 奇偶性。两层检查不能互相替代。

总体状态：COMPLETE
