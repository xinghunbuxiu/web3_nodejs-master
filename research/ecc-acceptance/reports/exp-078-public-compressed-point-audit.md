# EXP-078 · secp256k1 压缩公钥奇偶性与解压一致性审计

- 范围：无序公开有限点；检查压缩前缀、y 坐标奇偶性、有限域平方根与解压结果。
- 对照：secp256k1 原生转换、elliptic 解析器、独立有限域平方根计算。

| 检查项 | 结果 |
|---|---|
| allCompressedPrefixesMatchParity | PASS |
| allIndependentDecompressionsMatch | PASS |
| allEllipticDecompressionsMatch | PASS |
| allNativeConversionRoundTripsMatch | PASS |
| allEncodedLengthsValid | PASS |

测试点数量：5

总体状态：**COMPLETE**。

本结果仅覆盖所列公开测试点，不构成对全部编码输入的形式化证明。
