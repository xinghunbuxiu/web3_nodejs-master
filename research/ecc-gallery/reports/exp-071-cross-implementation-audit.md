# EXP-071 · secp256k1 跨实现一致性审计

- 实现：elliptic、secp256k1、ethers。
- 数据：3 组公开玩具测试向量（标量 1、2、3），不使用真实凭据。
- 范围：公钥编码一致性、签名交叉验签、篡改拒绝、low-S、无效点拒绝。
- 不进行私钥恢复或秘密标量搜索。

| 验收项 | 结果 |
|---|---|
| compressedPublicKeysMatch | PASS |
| ellipticToNativeCrossVerification | PASS |
| nativeSelfVerification | PASS |
| ellipticSelfVerification | PASS |
| ethersMessageSignatureVerification | PASS |
| tamperedMessageRejected | PASS |
| lowS | PASS |
| invalidPointRejected | PASS |

总体状态：**COMPLETE**。
