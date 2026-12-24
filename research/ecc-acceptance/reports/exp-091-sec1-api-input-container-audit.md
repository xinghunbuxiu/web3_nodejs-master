# EXP-091 · SEC1 API 输入容器一致性审计

实现：ethers v6 SigningKey.computePublicKey；仅使用公开合成公钥编码。

| 检查 | 结果 |
|---|---|
| allCanonicalContainersAccepted | PASS |
| canonicalContainersProduceIdenticalPublicKey | PASS |
| malformedHexRejectedBeforeApi | PASS |
| unsupportedContainersRejected | PASS |
| truncatedTypedArrayRejectedBeforeDispatch | PASS |
| fixtureMatrixComplete | PASS |

| 样本 | 输入类型 | 预期 | 原始 API | Guard | Guard 后 API |
|---|---|---:|---:|---:|---:|
| compressed-hex | hex-string | true | true | true | true |
| compressed-buffer | buffer | true | true | true | true |
| compressed-uint8array | uint8array | true | true | true | true |
| uncompressed-hex | hex-string | true | true | true | true |
| uncompressed-buffer | buffer | true | true | true | true |
| uncompressed-uint8array | uint8array | true | true | true | true |
| hex-without-prefix | hex-string | false | false | false | false |
| odd-length-hex | hex-string | false | false | false | false |
| invalid-hex-character | hex-string | false | false | false | false |
| data-view | data-view | false | false | false | false |
| number-array | array | false | false | false | false |
| truncated-32-byte-uint8array | uint8array | false | true | false | false |

结论：规范 SEC1 公钥可通过 hex、Buffer、Uint8Array 三种容器一致处理；不规范字符串、非支持容器及截断输入应在 API 分派前拒绝。Guard 只验证输入形状，不代表曲线成员资格。
