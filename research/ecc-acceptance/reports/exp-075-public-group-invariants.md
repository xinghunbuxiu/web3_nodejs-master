# EXP-075 · secp256k1 公开群运算不变量审计

- 范围：无序公开合成点；只验证群运算公理，不分析有序轨迹或秘密恢复。
- 实现：独立仿射公式与 elliptic；secp256k1 库仅用于生成公开测试点。

| 指标 | 数量 |
|---|---:|
| 公开测试点 | 6 |
| 有序输入对检查 | 36 |
| 三元组结合律检查 | 216 |
| 逆元检查 | 6 |

| 检查项 | 结果 |
|---|---|
| allPairCommutativity | PASS |
| allPairImplementationsAgree | PASS |
| allPairResultsOnCurve | PASS |
| allTripleAssociativity | PASS |
| ellipticAssociativityAgrees | PASS |
| allTripleResultsOnCurve | PASS |
| allInversePairsCancel | PASS |
| allNegationsOnCurve | PASS |
| bothIdentityLaws | PASS |

总体状态：**COMPLETE**。

注意：有限测试集通过只能说明本次样本上的实现一致性与代数性质符合预期，不构成对所有输入的形式化证明。
