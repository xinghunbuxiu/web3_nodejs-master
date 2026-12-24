# EXP-083 · SEC1 非压缩公钥坐标 guard 审计

- 规范形状：65 字节，前缀 0x04，后接 32 字节大端 x 与 32 字节大端 y。
- 前置边界：分别要求 x < p 且 y < p；不把边界通过等同于曲线成员资格。

## 检查结果

| 检查项 | 结果 |
|---|---|
| allCanonicalUncompressedFixturesPassGuardAndBothLibraries | PASS |
| allMalformedFixturesRejectedByGuard | PASS |
| nativeVerifierRejectsAllMalformedFixtures | PASS |
| xAndYFieldBoundsCheckedIndependently | PASS |
| malformedFixtureCoverage | PASS |

## 合法样本
- public-fixture-1: guard=true, native=true, elliptic=true, curve=true
- public-fixture-2: guard=true, native=true, elliptic=true, curve=true
- public-fixture-3: guard=true, native=true, elliptic=true, curve=true

## 异常样本
- x-equals-p: guard=false (x-out-of-field), native=false, elliptic=true, curve=false
- x-equals-p-plus-one: guard=false (x-out-of-field), native=false, elliptic=true, curve=false
- y-equals-p: guard=false (y-out-of-field), native=false, elliptic=true, curve=false
- y-equals-p-plus-one: guard=false (y-out-of-field), native=false, elliptic=true, curve=false
- wrong-prefix: guard=false (prefix), native=false, elliptic=false, curve=false
- short-input: guard=false (length), native=false, elliptic=false, curve=false
- long-input: guard=false (length), native=false, elliptic=false, curve=false

## 结论
本实验只检查 SEC1 非压缩编码的长度、前缀和 x/y 有限域边界。曲线方程验证属于后续独立步骤；guard 接受不能替代曲线成员资格验证。

总体状态：COMPLETE
