# EXP-076 · secp256k1 公开群运算边界与无穷远点审计

- 范围：无序公开合成点；身份元、逆元抵消、同点加倍与无穷远点表示。
- 实现：elliptic 与独立仿射公式；secp256k1 库只生成公开测试点。
- API 边界：原生公钥编码 API 面向有限公钥；无穷远点是群运算内部单位元，不是有效序列化公钥。

| 检查类别 | 数量 |
|---|---:|
| 身份元双侧检查 | 5 |
| 逆元抵消检查 | 5 |
| 同点加倍检查 | 5 |

| 检查项 | 结果 |
|---|---|
| allIdentityLaws | PASS |
| allInversePairsReachInfinity | PASS |
| allDoublingMatchesIndependentFormula | PASS |
| infinityRepresentationConsistent | PASS |

总体状态：**COMPLETE**。

有限测试集通过说明本次覆盖的边界分支符合预期，不构成对所有曲线输入的形式化证明。
