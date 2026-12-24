# EXP-089 · secp256k1 跨库 SEC1 验证一致性审计

实现：secp256k1、elliptic、ethers。仅使用公开合成公钥编码，不涉及秘密恢复。

| 验收项 | 结果 |
|---|---|
| allValidCompressedAndUncompressedAcceptedByAllLibraries | PASS |
| allNonLiftableCompressedPointsRejectedByAllLibraries | PASS |
| allMalformedAndOutOfRangeInputsRejectedByNativeAndElliptic | PASS |
| ethersShortInputIsRecognizedAsPrivateKeyOverload | PASS |
| ellipticRejectsExactFieldPrimeEncoding | PASS |
| ellipticParserConstructionNotConfusedWithCurveValidity | PASS |
| compressedAndUncompressedValidCoverage | PASS |
| bothCompressedPrefixesCovered | PASS |
| fixtureMatrixComplete | PASS |

| Fixture | 预期 | Native | elliptic parse | elliptic curve | ethers |
|---|---|---:|---:|---:|---:|
| valid-compressed-1 | valid | true | true | true | true |
| valid-uncompressed-1 | valid | true | true | true | true |
| valid-compressed-2 | valid | true | true | true | true |
| valid-uncompressed-2 | valid | true | true | true | true |
| valid-compressed-3 | valid | true | true | true | true |
| valid-uncompressed-3 | valid | true | true | true | true |
| valid-compressed-4 | valid | true | true | true | true |
| valid-uncompressed-4 | valid | true | true | true | true |
| valid-compressed-5 | valid | true | true | true | true |
| valid-uncompressed-5 | valid | true | true | true | true |
| non-liftable-x-0-prefix-2 | non-liftable | false | false | false | false |
| non-liftable-x-0-prefix-3 | non-liftable | false | false | false | false |
| non-liftable-x-5-prefix-2 | non-liftable | false | false | false | false |
| non-liftable-x-5-prefix-3 | non-liftable | false | false | false | false |
| non-liftable-x-7-prefix-2 | non-liftable | false | false | false | false |
| non-liftable-x-7-prefix-3 | non-liftable | false | false | false | false |
| non-liftable-x-9-prefix-2 | non-liftable | false | false | false | false |
| non-liftable-x-9-prefix-3 | non-liftable | false | false | false | false |
| out-of-field-x-p | range | false | false | false | false |
| wrong-prefix | format | false | false | false | false |
| truncated-compressed | format | false | false | false | true |

总体状态：**COMPLETE**。解析器构造成功与曲线成员资格验证是两个不同结果。特别记录 ethers 的 32 字节输入重载：该输入被当作私钥形式处理，而不是 SEC1 点编码；不能误判为接受了截断公钥。
