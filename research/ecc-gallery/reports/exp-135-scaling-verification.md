# EXP-135 — 真实 secp256k1 坐标缩放逐点验证

## 原曲线与变换
- 素数域 p = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f
- 群阶 n = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141
- 原曲线 E: y² = x³ + 7 (mod p)
- 标准生成元 G: x=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798, y=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8
- 选 u=2，a=u²=4，b=u³=8；x'=4x、y'=8y (mod p)。
- A=b²a⁻³=1，B=7b²=448。
- **新曲线 E': y'² = x'³ + 448 (mod p)。**
- 逆变换：x=4⁻¹x'，y=8⁻¹y' (mod p)。

## 逐点数据
| k | 原始 x | 原始 y | 缩放 x' | 缩放 y' | 原曲线 | 新曲线 | 逆变换 |
|---:|---|---|---|---|---|---|---|
| 1 | 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798 | 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8 | 0xe6f999fbe772eeb156818a573a1c2c1c0a6ff36cb738a36567ca056d5be06231 | 0x41d6d3b9351e232aed27dfe070884547e8bda245342aa0cce23e8481d886ad62 | PASS | PASS | PASS |
| 2 | 0xc6047f9441ed7d6d3045406e95c07cd85c778e4b8cef3ca7abac09b95c709ee5 | 0x1ae168fea63dc339a3c58419466ceaeef7f632653266d0e1236431a950cfe52a | 0x1811fe5107b5f5b4c11501ba5701f36171de392e33bcf29eaeb026e871c28707 | 0xd70b47f531ee19cd1e2c20ca33675777bfb19329933687091b218d4a867f2950 | PASS | PASS | PASS |
| 3 | 0xf9308a019258c31049344f85f89d5229b531c845836f99b08601f113bce036f9 | 0x388f7b0f632de8140fe337e62a37f3566500a99934c2231b6cb9fd7584b8e672 | 0xe4c2280649630c4124d13e17e27548a6d4c721160dbe66c21807c451f380e757 | 0xc47bd87b196f40a07f19bf3151bf9ab328054cc9a61118db65cfebad25c73761 | PASS | PASS | PASS |
| 5 | 0x2f8bde4d1a07209355b4a7250a5c5128e88b84bddc619ab7cba8d569b240efe4 | 0xd8ac222636e5e3d6d4dba9dda6c9c426f788271bab0d6840dca87d3aa6ac62d6 | 0xbe2f7934681c824d56d29c94297144a3a22e12f771866adf2ea355a6c903bf90 | 0xc5611131b72f1eb6a6dd4eed364e2137bc4138dd586b4206e543e9db35632d96 | PASS | PASS | PASS |
| 7 | 0x5cbdf0646e5db4eaa398f365f2ea7a0e3d419b7e0330e39ce92bddedcac4f9bc | 0x6aebca40ba255960a3178d6d861a54dba813d0b813fde7b5a5082628087264da | 0x72f7c191b976d3aa8e63cd97cba9e838f5066df80cc38e73a4af77b82b13eac1 | 0x575e5205d12acb0518bc6b6c30d2a6dd409e85c09fef3dad2841314343933243 | PASS | PASS | PASS |
| 11 | 0x774ae7f858a9411e5ef4246b70c65aac5649980be5c17891bbec17895da008cb | 0xd984a032eb6b5e190243dd56d7b7b365372db1e2dff9d6a8301d74c9c953c61b | 0xdd2b9fe162a504797bd091adc3196ab15926602f9705e246efb05e26768026fd | 0xcc2501975b5af0c8121eeab6bdbd9b29b96d8f16ffceb54180eba6544a9e47be | PASS | PASS | PASS |
| 13 | 0xf28773c2d975288bc7d1d205c3748651b075fbc6610e58cddeeddf8f19405aa8 | 0x0ab0902e8d880a89758212eb65cdaf473a1a06da521fa91f29b5cb52db03ed81 | 0xca1dcf0b65d4a22f1f4748170dd21946c1d7ef19843963377bb77e3f65017613 | 0x558481746c40544bac10975b2e6d7a39d0d036d290fd48f94dae5a96d81f6c08 | PASS | PASS | PASS |
| 17 | 0xdefdea4cdb677750a420fee807eacf21eb9898ae79b9768766e4faa04a2d4a34 | 0x4211ab0694635168e997b0ead2a93daeced1f4a04a95c0f6cfb199f69e56eb77 | 0x7bf7a9336d9ddd429083fba01fab3c87ae6262b9e6e5da1d9b93ea8428b53443 | 0x108d5834a31a8b474cbd87569549ed76768fa50254ae07b67d8ccfb6f2b7635a | PASS | PASS | PASS |

## 验证记录
- 原曲线成员资格：8/8 通过，检查 (y²−x³−7) mod p = 0。
- 新曲线成员资格：8/8 通过，检查 (y'²−x'³−448) mod p = 0。
- 逆变换逐点还原：8/8 通过。
- 缩放点唯一性：8/8。
- 群加法保持：64/64 组有序配对通过 φ(iG)+φ(jG)=φ((i+j)G)。
- 负元关系：8/8 通过 φ(−P)=−φ(P)。

## 结论
这组真实 secp256k1 点经过有限域坐标缩放后，全部落在明确的新曲线 y'²=x'³+448 (mod p) 上；逆变换逐点还原，抽样群加法关系保持。这是可逆椭圆曲线坐标模型变换，不是普通图像拉伸或丢弃余数的量化。

## 可复现
由 GitHub Actions 执行 research/ecc-gallery/scripts/exp135_validate.py 生成；机器数据见 data/exp-135-scaling-verification.json。脚本只依赖 Python 标准库。
