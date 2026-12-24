# EXP-080 · 压缩公钥非规范输入审计

- 范围：SEC1 压缩公钥原始编码规范性与解析器行为。
- 对照：secp256k1 publicKeyVerify、elliptic parser 与 point.validate。

## 验证结果

| 检查项 | 结果 |
|---|---|
| nativeVerifierRejectsAllFixtures | PASS |
| ellipticRejectsXEqualFieldPrime | PASS |
| ellipticAcceptsAndReducesXAboveFieldPrime | PASS |
| reducedPointMatchesCanonicalXOne | PASS |
| nonResidueRejected | PASS |
| wrongPrefixesAndLengthsRejected | PASS |

## 关键发现

elliptic 接受 x=p+1 的输入，将其约化为 x=1，并生成通过曲线验证的点；原生 secp256k1.publicKeyVerify 拒绝原始编码。

工程含义：若调用方要求规范 SEC1 编码，应在解析前验证原始 x 坐标严格小于 p。不能仅凭解析器成功或 point.validate() 判断原始字节编码规范。

## 样本明细

- wrong-prefix-04: native=false, parser=false, validated=false, parsedX=n/a
- wrong-prefix-05: native=false, parser=false, validated=false, parsedX=n/a
- x-equals-field-prime: native=false, parser=false, validated=false, parsedX=n/a
- x-above-field-prime: native=false, parser=true, validated=true, parsedX=0000000000000000000000000000000000000000000000000000000000000001
- x-with-nonresidue-rhs: native=false, parser=false, validated=false, parsedX=n/a
- short-32-byte-input: native=false, parser=false, validated=false, parsedX=n/a
- long-34-byte-input: native=false, parser=false, validated=false, parsedX=n/a

总体状态：COMPLETE。本实验说明特定版本/接口组合的行为，不单独构成可利用漏洞结论。
