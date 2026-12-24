# EXP-079 · SEC1 压缩公钥奇偶分支覆盖审计

- 范围：无序公开合成有限点及其公开负点；覆盖 y 偶数与奇数两种压缩前缀分支。
- 对照：secp256k1 原生压缩转换、elliptic 解压解析器、独立有限域平方根验证。

| 检查项 | 结果 |
|---|---|
| bothYParitiesCovered | PASS |
| evenParityUsesPrefix02 | PASS |
| oddParityUsesPrefix03 | PASS |
| allIndependentDecompressionsMatch | PASS |
| allEllipticDecompressionsMatch | PASS |
| allNativeRoundTripsMatch | PASS |
| allEncodedLengthsValid | PASS |

测试点数量：10；偶数 y：5；奇数 y：5

总体状态：**COMPLETE**。

本结果仅覆盖所列公开测试点，不构成对全部编码输入的形式化证明。
