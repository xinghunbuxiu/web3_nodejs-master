# EXP-074 · secp256k1 公开点加法一致性审计

- 范围：公开点正向加法，不涉及秘密恢复或有序轨迹分析。
- 交叉验证：elliptic、secp256k1、ethers 公钥解析。
- 独立校验：单独实现的仿射群加法公式及曲线方程。

| 检查项 | 结果 |
|---|---|
| ellipticMatchesAllExpected | PASS |
| secp256k1MatchesAllExpected | PASS |
| implementationsAgree | PASS |
| independentAffineFormulaMatches | PASS |
| allResultsOnCurve | PASS |
| ethersAcceptsAllResults | PASS |

## 测试组合

| 公开点组合 | 预期结果标签 | elliptic | secp256k1 | 仿射公式 | 曲线上 | ethers 可解析 |
|---|---:|---|---|---|---|---|
| 1 + 1 | 2 | 一致 | 一致 | 一致 | 是 | 是 |
| 1 + 2 | 3 | 一致 | 一致 | 一致 | 是 | 是 |
| 2 + 2 | 4 | 一致 | 一致 | 一致 | 是 | 是 |
| 1 + 3 | 4 | 一致 | 一致 | 一致 | 是 | 是 |
| 2 + 3 | 5 | 一致 | 一致 | 一致 | 是 | 是 |

总体状态：**COMPLETE**。
