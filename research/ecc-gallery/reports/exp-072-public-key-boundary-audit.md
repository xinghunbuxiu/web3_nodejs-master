# EXP-072 · secp256k1 公钥输入边界审计

- 实现：elliptic、secp256k1、ethers。
- 正向样本：3 组公开玩具向量，检查压缩/非压缩公钥和格式转换。
- 负向样本：5 类错误长度、错误前缀及越界坐标。
- 仅验证公开公钥编码与拒绝行为，不涉及秘密恢复。

| 检查项 | 结果 |
|---|---|
| validCompressedAcceptedByAll | PASS |
| validUncompressedAcceptedByAll | PASS |
| compressionConversionRoundTrip | PASS |
| malformedInputsRejectedByAll | PASS |
| malformedInputBehaviorAgreement | PASS |

## 异常输入逐项结果

| 输入 | elliptic | secp256k1 | ethers |
|---|---:|---:|---:|
| wrong-length-32 | 拒绝 | 拒绝 | 拒绝 |
| wrong-prefix-05 | 拒绝 | 拒绝 | 拒绝 |
| uncompressed-prefix-wrong-length | 拒绝 | 拒绝 | 拒绝 |
| compressed-x-out-of-field | 拒绝 | 拒绝 | 拒绝 |
| uncompressed-wrong-length-64 | 拒绝 | 拒绝 | 拒绝 |

总体状态：**COMPLETE**。
