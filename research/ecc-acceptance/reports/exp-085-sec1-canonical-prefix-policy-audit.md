# EXP-085 · SEC1 公钥前缀规范策略审计

范围：使用公开合成点检查规范压缩/非压缩编码、hybrid 编码、无穷远点和保留前缀。

应用层策略：只接受 33 字节 0x02/0x03 压缩格式，以及 65 字节 0x04 非压缩格式。

| 检查项 | 结果 |
|---|---|
| allCanonicalControlsAcceptedByGuardAndBothLibraries | PASS |
| allHybridFormsRejectedByStrictGuard | PASS |
| allSpecialFormsRejectedByStrictGuard | PASS |
| canonicalFixtureCoverage | PASS |
| hybridFixtureCoverage | PASS |

## Hybrid 与特殊格式观察

| 样本 | guard | native | parser | curve |
|---|---:|---:|---:|---:|
| hybrid-correct-parity-1 | false | true | true | true |
| hybrid-mismatched-parity-1 | false | false | false | false |
| hybrid-correct-parity-2 | false | true | true | true |
| hybrid-mismatched-parity-2 | false | false | false | false |
| hybrid-correct-parity-3 | false | true | true | true |
| hybrid-mismatched-parity-3 | false | false | false | false |
| hybrid-correct-parity-5 | false | true | true | true |
| hybrid-mismatched-parity-5 | false | false | false | false |
| point-at-infinity | false | false | false | false |
| reserved-prefix | false | false | false | false |

注意：hybrid 格式的解析器/原生库行为仅记录为当前依赖版本的观察；guard 的拒绝体现应用层规范化策略。

总体状态：COMPLETE
