# EXP-081 · SEC1 压缩公钥前置规范性校验

- 目标：在调用解析器之前，对原始压缩公钥字节执行严格规范性检查。
- 防御规则：接受 Buffer/Uint8Array；长度恰为 33 字节；前缀为 0x02/0x03；原始 x 严格小于 p。

## 验证断言

| 检查项 | 结果 |
|---|---|
| allCanonicalPublicFixturesPassGuardAndBothLibraries | PASS |
| allMalformedFixturesRejectedByGuard | PASS |
| noncanonicalPPlusOneRejectedBeforeParser | PASS |
| guardDoesNotRejectCanonicalControls | PASS |
| nativeVerifierRejectsAllMalformedFixtures | PASS |
| bufferAndUint8ArrayInputsSupported | PASS |

## 正向样本
- public-fixture-1 (Uint8Array): guard=true, native=true, elliptic=true, curve=true
- public-fixture-2 (Uint8Array): guard=true, native=true, elliptic=true, curve=true
- public-fixture-3 (Uint8Array): guard=true, native=true, elliptic=true, curve=true

## 异常样本
- x-equals-p: guard=false (x-out-of-field), native=false, elliptic=false
- x-equals-p-plus-one: guard=false (x-out-of-field), native=false, elliptic=true
- wrong-prefix: guard=false (prefix), native=false, elliptic=false
- short-input: guard=false (length), native=false, elliptic=false
- long-input: guard=false (length), native=false, elliptic=false

## 结论
本次修订同时接受 Buffer 与 Uint8Array，避免将合法公钥因容器类型而误拒绝；同时在解析前拦截长度、前缀及越界 x。特别是 x=p+1 虽可被 elliptic 解析并约化，但在调用解析器前即被 guard 拒绝。有限样本结果不构成对所有实现或所有输入的形式化证明。

总体状态：COMPLETE
