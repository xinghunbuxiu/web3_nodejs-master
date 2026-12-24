# EXP-090 · SEC1 API 重载与输入长度边界审计

实现：ethers v6 SigningKey.computePublicKey；仅使用公开合成公钥字节，不涉及秘密恢复。

| 检查 | 结果 |
|---|---|
| canonicalCompressedAndUncompressedAccepted | PASS |
| allNonCanonicalLengthsRejectedByGuard | PASS |
| truncated32ByteInputExposesOverload | PASS |
| guardPreventsAmbiguous32ByteDispatch | PASS |
| fixtureMatrixComplete | PASS |

| 样本 | 长度 | 前缀 | 预期 | 原始 API | SEC1 guard | guard 后 API |
|---|---:|---:|---|---:|---:|---:|
| length-31 | 31 | 0x02 | reject | false | false | false |
| length-32-truncated-sec1 | 32 | 0x02 | reject | true | false | false |
| length-33-compressed | 33 | 0x02 | accept | true | true | true |
| length-64-truncated-uncompressed | 64 | 0x04 | reject | false | false | false |
| length-65-uncompressed | 65 | 0x04 | accept | true | true | true |
| length-66-extra-byte | 66 | 0x04 | reject | false | false | false |

结论：32 字节截断 SEC1 输入会被 ethers 的重载 API 当作私钥形式接受；它不是有效 SEC1 公钥。调用前执行严格的 33/65 字节与前缀 guard，可阻止这种输入语义混淆。
