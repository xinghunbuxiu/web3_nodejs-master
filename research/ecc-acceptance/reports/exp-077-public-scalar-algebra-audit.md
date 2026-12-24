# EXP-077 · secp256k1 公开标量代数一致性审计

- 范围：无序公开合成点与小型公开测试系数；仅验证正向标量/群代数。
- 独立路径：仿射 double-and-add；对照 elliptic 重复加法。

| 检查类别 | 数量 |
|---|---:|
| 点与系数组合 | 25 |
| 分配律检查 | 125 |
| 标量加法检查 | 125 |

| 检查项 | 结果 |
|---|---|
| allRepeatedMultiplicationMatchesLibrary | PASS |
| allScalarDistributivityCases | PASS |
| allScalarAdditionCases | PASS |
| allLibraryPointAdditionsAgree | PASS |

总体状态：**COMPLETE**。

有限测试集通过只说明本轮覆盖的正向代数关系实现一致，不构成对所有曲线输入的形式化证明。
