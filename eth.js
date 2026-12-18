
const { pbkdf2 } = require("ethers");
const { forEach } = require("mathjs");
const { MongoClient } = require("mongodb");

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);

const lookTables = [
    { x: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"), y: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8") },
    { x: BigInt("0xc6047f9441ed7d6d3045406e95c07cd85c778e4b8cef3ca7abac09b95c709ee5"), y: BigInt("0x1ae168fea63dc339a3c58419466ceaeef7f632653266d0e1236431a950cfe52a") },
    { x: BigInt("0x6576d5548b4d88d48cd0b2d618e4a8ad86960638347f3a26be27d057b10fd304"), y: BigInt("0xb481e63e3a1e8c394ba282bd7471a2cdde91c8ff19dca53c3214fbf674b35a7e") },
    { x: BigInt("0x524c041ab5a03bc640b04aae36c04dcc120c303453ab233266f7c44bab657396"), y: BigInt("0xc4fb1659c25f792b75d3844024d00a14cc4014830bee7b5a0f38cc50c04dd43"), },
    { x: BigInt("0x29c47eab891e3cc052565e809339ae0725e21c3681b3f4aa3e73fcc8f7866196"), y: BigInt("0x4e0d94b788b83df0d55a8dec6aca3ef43e49815b2ff10fdf3d9d8aa926ac3dcd"), },
    { x: BigInt("0xf98f72f0aaf192d6a2d0b856484a1359af6e40fabc8b9c4bf0c3b906dc1214fe"), y: BigInt("0x4464fad36c936df11fdb854689fe6eaec0c0b1b731c09ab12d841fad9c918640"), },
    { x: BigInt("0xcea2e17263d326c55d53c32629aa5f4ba647b5b065ded4308f6ff9c42b7fe6b1"), y: BigInt("0x31685db59b97d96f884e42abc251b9e42c157fa299c547a77e5111e5b3cf7bd1"), },
    { x: BigInt("0xd152a45cc03b926c22182671db7da9f8f57d834a0a3ec31758475ed5f37b788f"), y: BigInt("0x52af7cc68f036d9a0b3673127e61f65b60a95b775cb9b414b78c32264184b6de"), },
    { x: BigInt("0x2c0e4587cd0123c6505c7ce5bd2623d6ea8b0fa8270f23bf042f7989ce279a45"), y: BigInt("0xa02f612707d42762f45baa5c946801ebc881dbf3c5348ebeaa5491ed79858da8"), },
    { x: BigInt("0xaca2e3e005a5d3391dede3942da3a5eeeb21e55d2ea3603514fe6d77e6d70daa"), y: BigInt("0x484fd61c94008dea9dbafe7db6689f97edc7184ae19fc3466ed28c4df600f39"), },
    { x: BigInt("0x2543e5f81ce7d8335a95769857e55d8a4d1ebb05a5850c70355569ba16f41f0a"), y: BigInt("0x9af00533173c881fc23eb566573634adef0e40312fbfc3dd50e913a00596238c") },
    { x: BigInt("0xd4a10d9305e80382318d9a659cd3fd626e8fff017b4b8ed2259f30ce36c9efde"), y: BigInt("0x738ad7901a05ff175404decd63c1276d201fbb26239d882dc1d11383a9439733") },
    { x: BigInt("0x3d56ce047d0c0bacb70813e439ba6ea937b8d870d33dc867f4ac2e2178e4e9da"), y: BigInt("0x425098972cb116d68ab4d9bb79d928ab0b5b18920bbf0efa1a7205c76e005f31") },
    { x: BigInt("0x6b4c41864aa286f27f455e16b4157b5749a200fc3bfb9b65848ba5d665a2a1b9"), y: BigInt("0x3e2f809c1116a5415c08e19f2ffa080ce69edb7673ff849d57fcd54cc6e165d0") },
    { x: BigInt("0x8fd85dd82192f38025d8a1a17909d66dbda9416232b1f491bd776166facfba20"), y: BigInt("0x90e00591afb2fff6144cb34fcb3fb9e9ca56c7197b5b9ab60bf5973b1275d68d") },
    { x: BigInt("0x45c05437e0cd0261b1ed804e4910cd449de0e9721e54eed6b26bf9b8a8843897"), y: BigInt("0x5476d1a94402b8c1d871c8c2ef09ba8c4df3595e6ac130ac8741647fec9ec3f1") },
    { x: BigInt("0xd207580a82f6607fdb0a5a0b38e947e9c02cedd3d03129792b072dd48ed1367"), y: BigInt("0x7f6f578e9f2e5ae6249d105e7806a8214bf8e9d473d7045f97607326f693d28e") },
    { x: BigInt("0xf68b6ca103f5f2c5dbc34528d13968e6c1699981647b7dc9e60d68b8146a2d64"), y: BigInt("0x781f1ce8a17eefad967bfd104de6f93b02a1868479bcffe56ddcf34c54c2399c") },
    { x: BigInt("0xc1964e0efa8c13a7ed1ed0508f7226b50f7f6787980ade7ab30f195148e82495"), y: BigInt("0x9bc3051601c21ffe9b019bbf3b8e224c74d4e3625ee35b01248b057cddab5f2c") },
    { x: BigInt("0xb76aa12bf201fec813826d84dcb4ce9232608c2a29e223497e469d81e8a07f07"), y: BigInt("0x4f51260c38d79154f8056c02f4e66839de66ef137719c2cae3080e23ff4920db") },
    { x: BigInt("0xc7abfc5cfa35ca7bce134bef23cd513e6facbc2b3fada381f96685261b2aea68"), y: BigInt("0x8758b7f138f755d9cfc5fba029a3ccc5bc85b730d19d0eb0a1b5abd192658c1c") },
    { x: BigInt("0xfbe06a2a6babd4031755e2bb7e3336ab8600bb52a8272fb8637f2512f8c46b3b"), y: BigInt("0x49ff4dd5166c2ab4764db0b5654fa508545c9cdae54326a002870af4f6c56c6f") },
    { x: BigInt("0x40e94e242c4e3f252a0b0c4646614891f0d9b655f764374530663648957b0a0d"), y: BigInt("0x169ee313ab745c23ece08e1dbd3e84df6d731d6fe5a1d66c8d58f6f5a60e3e05") },
    { x: BigInt("0xd815c82dadd641d94a8b954e7fb4c3fc042df1a306b5daeff4388394af539375"), y: BigInt("0x5c2821c15968a6b7b6836b8ff24847f8f79161dc67fb1d0405661f5a33488f78") },
    { x: BigInt("0xf1a5eae5457b84dff5eb487f3d7eb3c164885362f2eb49a987fa81c735d63671"), y: BigInt("0xaebc938cb8cb5b49a8940fea22c8191a394ce9c1b62afc21f664b95af57dca7") },
    { x: BigInt("0x74bf3e1888e6805969ab45d77e964103caee3abc49ba9eeb0ac0a02418cbe888"), y: BigInt("0xf68486139d2ad245a7fed6691b038533348029fd474f2c54f94e089a654ee5d3") },
    { x: BigInt("0x5c1048a532c2827dd3ae5d6d83c0c37ee7b7f86f20dd1a2176205b8f0153a230"), y: BigInt("0x6859fc332680c891bf2469c70f3e2ad091ffb64198a8b3ad2cf3d4d1bc73a533") },
    { x: BigInt("0xbb5798f5fa4771d8d98579830454bc381170894798914d8b0f53773acc12a9bd"), y: BigInt("0x789a304ee539f055c6ec2abb9054ba53103f840bd2cface068c5ad4ff777c393") },
    { x: BigInt("0xa34bb13fecee2e70604b808a753c190946f2362ca267c4addc3c419710f1026"), y: BigInt("0x1d69732ce08a903c0c1eaf02c15f0f55d9411cfe0ee17558bc660551837b4596") },
    { x: BigInt("0x74b80dff589a2746261687a5da403bef214caa6e5a55c7158b5197f616299bc8"), y: BigInt("0xd567d3823d28c7a99fdfae71ad3cdd2b9669bdcc43f624ce5f14488edf59adf2") },
    { x: BigInt("0xe7ac39f1d06f3fead70fba2c0cabb2b8758bf9ae7271fac4b215fcf48506a70"), y: BigInt("0x2571789994c7a28d2d0ac5eaedcd789293464741763c7a811455fa0e100ae7a9") },
    { x: BigInt("0x6799a96a965e19668fc71155e723f17f49106af72f30c84b691e2f63ce0acc55"), y: BigInt("0xbcb1e7567e0e912f9f1a39b7df4a6b71206eccd6824331b790175a672dbd8a80") },
    { x: BigInt("0x1cc817b6b0ccd48e2dd28fd1553aeada3297f9bd53ca9141aef3ddcc700952ef"), y: BigInt("0x1e3e58c7da85c29ce444283c75033d5acbe309dd783d6a2226b1dd83127f538e") },
    { x: BigInt("0x6eb6c160bee4a566152ac5b9ffb272c2eeabfbfc4c46396885004aac34553877"), y: BigInt("0x3c269a48ecb1398e0aa12e426fb66c43daf039279414a4b88af07d149ac4c5da") },
    { x: BigInt("0xefa53f427e0dae3e1448bef4e641cb81339b127a602a2a3d53d48500959bacad"), y: BigInt("0x6f5bbae1a2bb65c707a27e70dd949df725d7c847891f9e25cfa2a15eca6afd2a") },
    { x: BigInt("0xeaee2cd97023a51477f2e5a168700df339e7e2919a65a579b45a9d4ea7c65f5c"), y: BigInt("0x7a0ce0c013e0c3f19c506518ca16ac2d098669dd7cf2f15eea93031b367d5920") },
    { x: BigInt("0x80f118a6c729f9533c554918ea1344f798bff21d564b36194f085199122f0f71"), y: BigInt("0x43c9408c7756af4892af032f9dde7fed2b6624a104b6563d26207c601f1a9ca2") },
    { x: BigInt("0x707b5f38795439489df6b164fb7f067c8bdc78c1fc24a0a787f861f306ae074"), y: BigInt("0x79c46ef18a7db2bcc3c91db37c7fe197bcf86291e6b86dbd90f9bb17fa4f8320") },
    { x: BigInt("0x38c5897a9789510c44f2847c117953b2670205a77687900e5408c2045ff781ed"), y: BigInt("0x947858d56dfb3c091b4d316423ca7311ffeb48261caefd1b9fe387c9fd6f3968") },
    { x: BigInt("0xe2786972273be4b05042be84eff75577386ef34be49694f1a0b039aedc27f1ce"), y: BigInt("0x9325a205495d6ea781040523efb6a95571e6ff5a617a54fd307121acb37eea5b") },
    { x: BigInt("0x2f92485fd26eaef49bc61b74d04b9c13e45af20339e47148e6a6d143fbadaf91"), y: BigInt("0x20070b88f3824ca81a1762337fc6f4ba126b5cad4a7699fa0b6a3795192d8926") },
    { x: BigInt("0x47e0554ac26a747199e7cf5c3fb6baf85b9a457cd2ec086851a9ed534cdc4f9f"), y: BigInt("0x3cf759f85a60fef114388f4853a9baa9d88e76a47e01b3337f9bbc3f577a6ced") },
    { x: BigInt("0x75b0fd5a90d0dc181d2024c2bc6bc541d2cbaabb776eafc25c8e2b6c99b8a0ba"), y: BigInt("0x3cf9a44b58bf2658e59d734cfcf1f434fbb2e1eb4031d2f6c09ef18e609ce2ec") },
    { x: BigInt("0xecdce6de315fc37976662da81290d1bbb87d1111db4ca0bcb46549aa819d4570"), y: BigInt("0xf8e00c418485a41f88f2b1536c97513576dfe74b604f83ab23de2dfc79729c28") },
    { x: BigInt("0x802dddc6457716dca7909e91edf6aa055c2c98db8e32d04a2cd59c9daeb002a6"), y: BigInt("0xd46b7e27db848e62e4424fead91be4a09920e08ac7fd6c58c1bb3aeb20a34d02") },
    { x: BigInt("0xaa34a1ba0b65c319a400c29f8927c6c46807e803494bb743974918aa1a8fcd51"), y: BigInt("0x32aa83cb533917db6d5b4267003e69aad049ba2c424513fbc4498d53604ea230") },
    { x: BigInt("0x7aa61648693867e285a6d079bccdefb3c382a77a3b97b6e624cdcc14c9d36995"), y: BigInt("0x215ea70656c3b7d66b1d7aee99991d1c9715b2430c210b896fa33dc1ad4e9e90") },
    { x: BigInt("0xfdc7063b4e6bf837fc34ddcbfb9b6613bb5699a31e58e7353e27a6b33cfff97a"), y: BigInt("0xf793fb41fc073ddc2515bf489660f5721ee0ceced8a31ea1ab66623afed1f660") },
    { x: BigInt("0x97cf990e77e65bb18e1396891270c1dd1725522c39a2a2e7315b0d5d5d76033d"), y: BigInt("0xc6f126af39bf3b166a8943c6eb4024ea427e24a0a79cd92ab150e3c64d34089") },
    { x: BigInt("0xf23ed4a88c43f68562b9ecc943dac045e6d1b5fcc9e92fd933003a2afcccbb05"), y: BigInt("0x374b0b705a671219daab8151f0694a465216db117074d90c3c27664b469d2186") },
    { x: BigInt("0x6fca2fe6f5cce58dddbd90232bec10590ce33ac1476127b019756a7c1499350d"), y: BigInt("0x81bf22647b2dadf7d1f61b64f79bb62b903cc85a3a3b24b1e0f0f83a01e0f19f") },
    { x: BigInt("0x44acea352ab5e26ccd13e85cf17963ac39c1ff10c7d935d982308fd609eeef64"), y: BigInt("0x42696ee31ec9369a1eb09ae32b4edf660d6048d9931bf3239f83a8cfca0b785a") },
    { x: BigInt("0x60d45efb2b4e914457f76e5ce962d92c1aa584bff5c5549b40b90860607e5ba7"), y: BigInt("0xcaad90be8ba9086c26ee0961e9a1346e248e3dad0fae5b6cac84af0e0417e3d3") },
    { x: BigInt("0xd8b7967bb03582e0bc5db57e4f454ef9cb4dca75d94401573da29bcb32bb25cf"), y: BigInt("0x9c3186e482c7a17bc51a3c8f3b4c3d959cfbb93a0fede11ccc9eefe2fb8d1321") },
    { x: BigInt("0xb0fb446d18bdaea06c5f6de278eff849861b55978252ed26a1a6b0ce40aeeec1"), y: BigInt("0x44573f4fcb5707544a02453e734823c2614f658ca94f9a62dd4c2e4ecc52cb4b") },
    { x: BigInt("0x50d4ff67c3c942e6dc5047a248e3efaeae853360a764b4712cf537b00c0c4879"), y: BigInt("0xacf7c84292ec4da8a312cb0f5418febd8ec086227714dfb7b0d26b6de66dfa77") },
    { x: BigInt("0xadc613ff05c8f5f639af127145e2a74b91a2d0aab2c822ff792ea92c716e7b6c"), y: BigInt("0xc97f9a92f22280e9b5254c04e38703c131b7a7cc71b4d7a7e9d9793efb00cbf4") },
    { x: BigInt("0x27163abb46e8dc083e6a77c2a149d24b8364179d8638abbc18ee9b4fa7395e2c"), y: BigInt("0x352ce79c7feb321bc3a2f8c166d54b7c6d83c253d5b202d6f2d275bc12f5a5a1") },
    { x: BigInt("0x37ac7f14067bef7f93eba2024022309478df128a8d59b90b886e0c3293605259"), y: BigInt("0x288e321f57c1c6bd58ba3533b5ecb4c45f455f8fa76e9b0183bbbb5dda29e74a") },
    { x: BigInt("0x105f20c914f8ad7e8b0e402e75dc87732a6053a1848bf4d184f8b9b94ea9cf79"), y: BigInt("0x3a5097865a0a16c7f7ec1bd33058ad890e96c12952c139210f18e2db3f5ad149") },
    { x: BigInt("0x9e7dee383b895a3ec9b59947d5d6a26e7aa04ff60a7485758671b79095da59e5"), y: BigInt("0x49831bfa780722a4dd1ab3c30ac7cc2f354a1921026ca84f3e0fba1a53ee485b") },
    { x: BigInt("0x1ac725008dff0b3255f6fde549da87bc6a257da16c2044467961595b9e93544b"), y: BigInt("0x6e4dcc16cdf41e6b891b1ccf982e2cd196239c84ffb2305f4bbb7d36f099c950") },
    { x: BigInt("0x25898ad2570fba39142893fdba91bf455ae91d7ffb3b1b9893ccad491f530fee"), y: BigInt("0x2188b6d4b0267681c9d4aad1f28203db8a89e34cc7c54c520baa59821b7180e3") },
    { x: BigInt("0x647504ebcc7f10ce8891772bbafc433be7fb177c82428a994ef67a0ee3a8076f"), y: BigInt("0xf37941495d8687e3084e26e924f5f26286a6313f59d77e845c6b81675506734e") },
    // { x: BigInt("0xed7f09d8fb9f0df7fc51b55e13da851bcdcd506796322f62e74698ce8f409c33"), y: BigInt("0xffd05c4f59a95bc30e8cc21d13daf523d908d1db039e72ed0072efdd042da5b7") },

]
const curve = {
    infinity: { x: 0n, y: 0n },
    a: 0n,
    b: 7n,
    p: BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F"),
    G: {
        x: BigInt("0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798"),
        y: BigInt("0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8"),
    },
    n: BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141"),
};

const offset = {
    x: BigInt('0xed7f09d8fb9f0df7fc51b55e13da851bcdcd506796322f62e74698ce8f409c33'),
    y: BigInt('0xffd05c4f59a95bc30e8cc21d13daf523d908d1db039e72ed0072efdd042da5b7'),
}
var calcAddPoints = []
function multiplyPositive(k) {
    const size = getCombSize(); // 获取组合大小

    if (k.bitLength() > size) {
        throw new Error("fixed-point comb doesn't support scalars larger than the curve order");
    }

    const info = precompute(); // 预计算
    const lookupTable = info.lookupTable;
    const width = info.width;  // 获取预计算的宽度
    const d = parseInt((size + width - 1) / width); // 计算需要进行查找的块数
    let R = curve.infinity; // 初始化为无穷远点
    const fullComb = d * width;  // 计算总共需要处理的位数
    const K = fromBigInteger(fullComb, k); // 将 k 转换为数组

    const top = fullComb - 1;  // 初始化处理位数的索引
    for (let i = 0; i < d; i++) {
        let secretIndex = 0;

        for (let j = top - i; j >= 0; j -= d) {
            const secretBit = K[j >>> 5] >>> (j & 0x1F);
            secretIndex ^= secretBit >>> 1;
            secretIndex <<= 1;
            secretIndex ^= secretBit;
        }
        // console.log('var14', secretIndex)
        // console.log('var17', lookupTable[secretIndex])
        const result = lookupTable[secretIndex]
        // console.log('R===', R.x.toString(16), R.y.toString(16));
        R = twicePlus(R, result); // 使用倍增和加法
    }
    console.log('lastPoint===', R.x.toString(16), R.y.toString(16));
    R = pointAdd(R, info.offset)
    console.log(R.x.toString(16), R.y.toString(16));
    // calcAddPoints.push({ var14: { x: '0x' + info.offset.x.toString(16), y: '0x' + info.offset.y.toString(16) }, result: { x: '0x' + R.x.toString(16), y: '0x' + R.y.toString(16) }, var14: 64 })
    return R; // 返回最终结果
}

// 辅助函数实现
function getCombSize() {
    // 返回曲线的组合大小，这里需要根据实际情况实现
    return 256
}

function precompute() {
    // 预计算函数，这里需要根据实际情况实现
    return {
        lookupTable: lookTables,
        width: 6,
        offset: offset
    }
}

function fromBigInteger(bits, x) {
    if (x < 0 || x.bitLength() > bits) {
        throw new Error("Invalid argument");
    }

    const len = Math.ceil(bits / 32);
    const z = new Array(len).fill(0); // 创建固定长度的数组

    for (let i = 0; i < len; i++) {
        z[i] = Number(x & BigInt(0xFFFFFFFF)); // 取出低32位
        x >>= BigInt(32); // 右移32位
    }
    return z;
}


// 扩展 BigInt 原型以支持 bitLength
BigInt.prototype.bitLength = function () {
    if (this === 0n) return 0;
    return this.toString(2).length; // 获取二进制表示长度
}

// 点加法
function pointAdd(P, Q) {
    if (P.x === 0n && P.y === 0n) return Q; // 无穷远点
    if (Q.x === 0n && Q.y === 0n) return P; // 无穷远点

    // 如果 P 和 Q 相同，则调用点双倍
    if (P.x === Q.x && P.y === Q.y) {
        return pointDouble(P);
    }
    // 对称的点相加得零点
    if (P.x === Q.x && P.y !== Q.y) {
        return { x: 0n, y: 0n }; // 返回无穷远点
    }

    const dy = (Q.y - P.y + curve.p) % curve.p; // y 差
    const dx = (Q.x - P.x + curve.p) % curve.p; // x 差
    // 检查 dx 是否为零
    if (dx === 0n) {
        return dy === 0n ? pointDouble(P) : { x: 0n, y: 0n }; // 相同点返回双倍，无穷远点
    }

    const lambda = (dy * modInverse(dx, curve.p)) % curve.p
    console.log('lambda', lambda)


    const xR = lambda ** 2n - P.x - Q.x
    const yR = lambda * (xR - P.x) + P.y
    const result = { x: xR % curve.p, y: -yR % curve.p < 0n ? -yR % curve.p + curve.p : yR % curve.p };

    return result; // 返回新点
}



// 模逆函数
function modInverse(a, p) {
    let m0 = p, t, q;
    let x0 = 0n, x1 = 1n;

    if (p === 1n) return 0n;

    while (a > 1n) {
        q = a / p;
        t = p;
        p = a % p;
        a = t;
        t = x0;
        x0 = x1 - q * x0;
        x1 = t;
    }

    if (x1 < 0n) x1 += m0;

    return x1;
}

function pointNegate(Q) {
    const { x, y } = Q;
    let ny = (curve.p - y) % curve.p
    return { x, y: ny };
}

function pointMinus(P, Q) {
    const negQ = pointNegate(Q);
    return pointAdd(P, negQ);
}
function twicePlus(P, Q) {
    // 首先对 P 进行双倍操作
    const doubledP = pointDouble(P);
    // 然后将双倍后的点与 Q 相加
    return pointAdd(doubledP, Q);
}

/**
 * ( y^2 = x^3 + ax + b ) a=0 b=7 ( y^2 = x^3 + 7 )
 * 对一个椭圆曲线上的点进行点倍运算，即计算点P的两倍点
 * 这个函数实现了椭圆曲线密码学中的点倍算法，用于加密和密钥生成等过程
 * 
 * @param {Object} P - 椭圆曲线上的一个点，具有x和y坐标，均为BigInt类型
 * @returns {Object} - 返回点P的两倍点，同样具有x和y坐标
 */
function pointDouble(P) {
    // 检查是否为无穷远点，无穷远点在椭圆曲线算术中是一个特殊元素，表示零点
    if (P.x === 0n && P.y === 0n) return P;

    // 计算点倍所需的斜率，首先计算2Y和3X^2，确保所有运算都在BigInt域内进行
    const twoY = 2n * P.y;
    const threeX2 = 3n * (P.x ** 2n);
    // 计算斜率lambda，使用模逆元确保除法在有限域上正确执行
    const lambda = (threeX2 * modInverse(twoY, curve.p)) % curve.p;
    // console.log('lambda', lambda, lambda.toString(16))
    // 根据斜率计算新的x坐标
    const xR = (lambda ** 2n - 2n * P.x) % curve.p;
    // 计算新的y坐标，并确保结果在有限域内
    let yR = (lambda * (P.x - xR) - P.y) % curve.p;
    // 确保y坐标是非负的，如果为负则加上曲线的模p
    if (yR < 0n) yR += curve.p;
    // 返回新的点坐标
    return { x: xR, y: yR };
}
// 定义反推点 P 的方法
function reversePointDouble(P, lambda) {
    const pp = modInverse(2n, curve.p)
    console.log('pp', pp)
    // 计算 x1
    const x1 = ((lambda ** 2n - P.x) * pp) % curve.p;

    // 计算 y1
    var y1 = (lambda * (x1 - P.x) - P.y + curve.p) % curve.p;
    // 确保 yR 非负
    if (y1 < 0n) y1 += curve.p;
    const p0 = pointDouble({ x: x1, y: y1 })
    if (p0 == P) {
        return { x: x1, y: y1 };
    }
    // 返回点 P
    return { x: x1 + curve.p, y: y1 };
}

// 验证函数
function verifyReversePointDouble(P, lambda) {


    // 反推 P
    const P_reversed = reversePointDouble({ x: P.x, y: P.y }, lambda);

    // 计算 2P
    const { x: xR, y: yR } = pointDouble(P_reversed);
    console.log(`Original 2P = (${P.x}, ${P.y})`);
    console.log(`反推 p = (${P_reversed.x}, ${P_reversed.y})`);
    console.log(`2P = (${xR}, ${yR})`);

    // 检查是否一致
    if (xR === P.x && P.y === yR) {
        console.log('反推成功！');
    } else {
        console.log('反推失败！');
    }
}

function mulPointDouble(P, num) {
    var result = P;
    for (var i = 1; i < num; i++) {
        result = pointDouble(result)
    }
    return result
}

// 点加法
function pointAdd2(F, E, D, C, B, A) {

    const dy = (E.y - F.y + curve.p)
    const dx = (E.x - F.x + curve.p)
    const lambda = (dy * modInverse(dx, curve.p))
    console.log('lambda', lambda, '\n')
    const xR = lambda ** 2n - F.x - E.x
    const yR = lambda * (xR - F.x) + F.y
    const result = { x: xR % curve.p, y: -yR % curve.p < 0n ? -yR % curve.p + curve.p : yR % curve.p };
    console.log('result', result.x.toString(16), result.y.toString(16), '\n')

    const dy1 = (C.y - D.y + curve.p)
    const dx1 = (C.x - D.x + curve.p)
    const lambda1 = (dy1 * modInverse(dx1, curve.p))
    console.log('lambda1', lambda1, '\n')
    const xR1 = lambda1 ** 2n - D.x - C.x
    const yR1 = lambda1 * (xR1 - D.x) + D.y
    const result1 = { x: xR1 % curve.p, y: -yR1 % curve.p < 0n ? -yR1 % curve.p + curve.p : yR1 % curve.p };
    console.log('result1', result1.x.toString(16), result1.y.toString(16), '\n')

    const dy2 = (A.y - B.y + curve.p)
    const dx2 = (A.x - B.x + curve.p)
    const lambda2 = (dy2 * modInverse(dx2, curve.p))
    console.log('lambda2', lambda2, "\n")
    const xR2 = lambda2 ** 2n - B.x - A.x
    const yR2 = lambda2 * (xR2 - B.x) + B.y
    console.log('xR2', xR2 % curve.p, "\n")
    const result2 = { x: xR2 % curve.p, y: -yR2 % curve.p < 0n ? -yR2 % curve.p + curve.p : yR2 % curve.p };
    console.log('result2', result2.x.toString(16), result2.y.toString(16), '\n')


    const dy3 = (result1.y - result.y + curve.p)
    const dx3 = (result1.x - result.x + curve.p)
    const lambda3 = (dy3 * modInverse(dx3, curve.p))

    const dy30 = lambda1 * (xR1 - D.x) + D.y - (lambda * (xR - F.x) + F.y) + curve.p
    const dx30 = lambda1 * (xR1 - D.x) - (lambda ** 2n - F.x - E.x) + curve.p
    const lambda30 = (dy30 * modInverse(dx30, curve.p))
    console.log('lambda30', lambda30, "\n")
    console.log('lambda3', lambda3, "\n")

    const xR3 = lambda3 ** 2n - result1.x - result.x
    const yR3 = lambda3 * (xR3 - result1.x) + result1.y
    const result3 = { x: xR3 % curve.p, y: -yR3 % curve.p < 0n ? -yR3 % curve.p + curve.p : yR3 % curve.p };
    console.log('result3', result3.x.toString(16), result3.y.toString(16), '\n')

    const dy4 = (result3.y - result2.y + curve.p)
    const dx4 = (result3.x - result2.x + curve.p)
    const lambda4 = (dy4 * modInverse(dx4, curve.p))
    console.log('lambda4', lambda4, "\n")
    const xR4 = lambda4 ** 2n - result3.x - result2.x
    const yR4 = lambda4 * (xR4 - result3.x) + result3.y

    const result4 = { x: xR4 % curve.p, y: -yR4 % curve.p < 0n ? -yR4 % curve.p + curve.p : yR4 % curve.p };
    console.log('result4', result4.x.toString(16), result4.y.toString(16), '\n')
//107115315440455349771867443508811908384830357666533477729207343122225097953037n
    const xR40 = lambda4 ** 2n - (lambda3 ** 2n - (lambda1 ** 2n - D.x - C.x) - (lambda ** 2n - F.x - E.x)) - (lambda2 ** 2n - B.x - A.x)
    console.log('xR40', (xR40 % curve.p).toString(16), "\n")
//const xR401 =lambda4 ** 2n - (lambda3 ** 2n + lambda2 ** 2n - lambda1 ** 2n - lambda ** 2n)+(B.x + A.x -D.x - C.x - E.x-F.x)
    const dy5 = (result4.y + F.y + curve.p)
    const dx5 = (result4.x - F.x + curve.p)
    const lambda5 = (dy5 * modInverse(dx5, curve.p))
    console.log('lambda5', lambda4, "\n")
    const xR5 = lambda5 ** 2n - xR40 - F.x
    const yR5 = lambda5 * (xR5 - result4.x) + result4.y
    const result5 = { x: xR5 % curve.p, y: -yR5 % curve.p < 0n ? -yR5 % curve.p + curve.p : yR5 % curve.p };
    console.log('result5', result5.x, result5.y, "\n")
    console.log('result55', pointMinus(result4, F))
    return result4; // 返回新点
}


const publicKeyPoint = multiplyPositive(BigInt('0xc9120011748bc0fefc3005d31ed559be289b209ccc8a38ec540247706e49167e'))
const publicKey = '04' + publicKeyPoint.x.toString(16) + publicKeyPoint.y.toString(16)
console.log('publicKey', publicKey, "\n")

// // 定义点 p 和 p2
// var p1 = { x: BigInt('0xc9120011748bc0fefc3005d31ed559be289b209ccc8a38ec540247706e49167e'), y: BigInt('0x2eb0a148c25147bdd7cba78b5ccdab3bdaa1805db892e053f233d653acfa2f71') };
// var p2 = { x: BigInt('0xff2c57ad85f84f7e865f495f925acaf1071b8810cee59d6bbbc8fcc20cbeb7ae'), y: BigInt('0x5fdd5d64d8ff96f573f4a30da8ee2e1ad02930b29fd20729b83c245bbc3467ec') };
// var p3 = pointAdd(p1, p2)
// var p4 = pointAdd(p3, lookTables[3])

// var p5 = pointAdd(p4, lookTables[4])
// // var p6 = pointMinus(p5, p1)
// // var p7 = pointMinus(p5, p2)
// // var p8 = pointMinus(p5, lookTables[1])
// // var p9 = pointMinus(p5, lookTables[2])


// // console.log('p3', p3.x.toString(16), p3.y.toString(16), "\n")
// // console.log('p4', p4.x.toString(16), p4.y.toString(16), "\n")
// // console.log('p5', p5.x.toString(16), p5.y.toString(16), "\n")
// // console.log('p6', p6.x.toString(16), p6.y.toString(16), "\n")
// // console.log('p7', p7.x.toString(16), p7.y.toString(16), "\n")
// // console.log('p8', p8.x.toString(16), p8.y.toString(16), "\n")
// // console.log('p9', p9.x.toString(16), p9.y.toString(16), "\n")


// pointAdd2(p1, p2, lookTables[4], lookTables[3])
// 11, 5, 15, 54, 37, 24
let A = lookTables[11]
let B = lookTables[5]
let C = lookTables[15]
let D = lookTables[54]
let E = lookTables[37]
let F = lookTables[24]



//43
const var14 = [
    11, 5, 15, 54, 37, 24,
    15, 60, 8, 46, 18, 61,
    28, 60, 12, 14, 17, 61,
    23, 22, 18, 57, 11, 55,
    20, 21, 23, 18, 61, 5,
    59, 61, 34, 0, 18, 42,
    45, 11, 31, 13, 56, 61,
    59]

// // // 计算 F
function calculateF() {

    let R = curve.infinity; // 初始化为无穷远点
    console.log('A', A.x.toString(16), A.y.toString(16));
    for (var i = 0; i < 6; i++) {
        const result = lookTables[var14[i]]
        const doubledP = pointDouble(R);
        console.log('doubledP===', doubledP.x.toString(16), doubledP.y.toString(16));
        // 然后将双倍后的点与 Q 相加
        R = pointAdd(doubledP, result);
        console.log('R===', R.x.toString(16), R.y.toString(16));
    }

    return { R };
}

const { R } = calculateF()

console.log('\n')
function calculate8A() {
    const A1 = pointDouble(A);
    console.log(A1.x.toString(16), A1.y.toString(16))
    const A4 = pointDouble(A1);
    console.log('A4', A4.x.toString(16), A4.y.toString(16))
    const A8 = pointDouble(A4);
    console.log('A8', A8.x.toString(16), A8.y.toString(16))
    const A16 = pointDouble(A8);
    console.log('A16', A16.x.toString(16), A16.y.toString(16))
    const A32 = pointDouble(A16);
    console.log('A32', A32.x.toString(16), A32.y.toString(16))
    const A64 = pointDouble(A32);
    console.log('A64', A64.x.toString(16), A64.y.toString(16))

    console.log('\n')
    //16A=R-X4-2X3-4X2-8X1
    var lastPoint = R
    var num = 6
    //求A 的过程
    console.log('-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    for (var i = 1; i <= num; i++) {
        let var140 = lookTables[var14[num - i]]
        const Pn = mulPointDouble(var140, i)
        console.log('Pn', Pn)
        lastPoint = pointMinus(lastPoint, Pn)
        console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    }
    console.log('\n')
    var R1 = curve.infinity; // 初始化为无穷远点
    console.log
    for (var i = 0; i < 6; i++) {
        let var140 = lookTables[var14[i]]
        const Pn = mulPointDouble(var140, num - i)
        console.log('Pn', Pn)
        R1 = pointAdd(R1, Pn)
        console.log('\ni=', i, '\n--R=', { x: R1.x.toString(16), y: R1.y.toString(16) })
    }
    console.log('\n')
    const _6A = pointAdd(curve.infinity, mulPointDouble(A, 6))
    console.log('_6A', _6A.x.toString(16), _6A.y.toString(16))
    const _5B = pointAdd(_6A, mulPointDouble(B, 5))
    console.log('_5B', _5B.x.toString(16), _5B.y.toString(16))
    const _4C = pointAdd(_5B, mulPointDouble(C, 4))
    console.log('_4C', _4C.x.toString(16), _4C.y.toString(16))
    const _3D = pointAdd(_4C, mulPointDouble(D, 3))
    console.log('_3D', _3D.x.toString(16), _3D.y.toString(16))
    const _2E = pointAdd(_3D, mulPointDouble(E, 2))
    console.log('_2E', _2E.x.toString(16), _2E.y.toString(16))
    const _F = pointAdd(_2E, F)
    console.log('_F', _F.x.toString(16), _F.y.toString(16), '\n')

    const _6AB5 = pointAdd(mulPointDouble(A, 6), mulPointDouble(B, 5))
    console.log('_6AB5', _6AB5.x.toString(16), _6AB5.y.toString(16))
    const _4CD3 = pointAdd(mulPointDouble(C, 4), mulPointDouble(D, 3))
    console.log('_4CD3', _4CD3.x.toString(16), _4CD3.y.toString(16))
    const _2EF = pointAdd(mulPointDouble(E, 2), F)
    console.log('_2EF', _2EF.x.toString(16), _2EF.y.toString(16))
    const _6AB5CD34 = pointAdd(_6AB5, _4CD3)
    console.log('_6AB5CD34', _6AB5CD34.x.toString(16), _6AB5CD34.y.toString(16))
    const _6AB5CD34EF = pointAdd(_6AB5CD34, _2EF)
    console.log('_6AB5CD34EF', _6AB5CD34EF.x.toString(16), _6AB5CD34EF.y.toString(16))
    console.log('\n')
    const FBCDE2 = pointAdd2(mulPointDouble(A, 6), mulPointDouble(B, 5), mulPointDouble(C, 4), mulPointDouble(D, 3), mulPointDouble(E, 2), F)
    console.log('FBCDE2', FBCDE2.x.toString(16), FBCDE2.y.toString(16), "\n")


    // for (var i = 0; i < 6; i++) {
    //     let var140 = lookTables[var14[i]]
    //     const Pn = mulPointDouble(var140, num - i)
    //     console.log('Pn', Pn)
    //     R1 = pointAdd(R1, Pn)
    //     console.log('\ni=', i, '\n--R=', { x: R1.x.toString(16), y: R1.y.toString(16) })
    // }

}

// calculate8A()
//lamda 为 lamda**2
//(lambda3 ** 2n - (lambda1 ** 2n - D.x - C.x) - (lambda ** 2n -F.x - E.x))
// const _43x = x0 + x1 + x2 + x3 + x4 + x5 + x6 + x7 + x8 + x9 + x10 + x11 + x12 + x13 + x14 + x15 + x16 + x17 + x18 + x19 + x20 + x21 + x22 + x23 + x24 + x25 + x26 + x27 + x28 + x29 + x30 + x31 + x32 + x33 + x34 + x35 + x36 + x37 + x38 + x39 + x40 + x41 + x42;
// const _43x1 = x0
//     + (lamda ** 2 - x1 - x2) + (lambda1 - x3 - x4) + (lambda2 - x5 - x6) + (lambda3 - x7 - x8)
//     + (lambda4 - x9 - x10) + (lambda5 - x11 - x12) + (lambda6 - x13 - x14) + (lambda7 - x15 - x16)
//     + (lambda8 - x17 - x18) + (lambda9 - x19 - x20) + (lambda10 - x21 - x22) + (lambda11 - x23 - x24)
//     + (lambda12 - x25 - x26) + (lambda13 - x27 - x28) + (lambda14 - x29 - x30) + (lambda15 - x31 - x32)
//     + (lambda16 - x33 - x34) + (lambda17 - x35 - x36) + (lambda18 - x37 - x38) + (lambda19 - x39 - x40)
//     + (lambda20 - x41 - x42);

// const _43x2 = (lamda31 - x0 - (lambda20 - x41 - x42))
//     + (lamda21 - (lamda - x1 - x2) - (lambda1 - x3 - x4)) + (lamda22 - (lambda2 - x5 - x6) - (lambda3 - x7 - x8))
//     + (lamda23 - (lambda4 - x9 - x1) - (lambda5 - x11 - x12)) + (lamda24 - (lambda6 - x13 - x14) - (lambda7 - x15 - x16))
//     + (lamda25 - (lambda8 - x17 - x18) - (lambda9 - x19 - x20)) + (lamda26 - (lambda10 - x21 - x22) - (lambda11 - x23 - x24))
//     + (lamda27 - (lambda12 - x25 - x26) - (lambda13 - x27 - x28)) + (lamda28 - (lambda14 - x29 - x30) - (lambda15 - x31 - x32))
//     + (lamda29 - (lambda16 - x33 - x34) - (lambda17 - x35 - x36)) + (lamda30 - (lambda18 - x37 - x38) - (lambda19 - x39 - x40))

// const _43x3 = (lamda31 - x0 - z20)
//     - (lamda32 - (lamda21 - z0 - z1) - (lamda22 - z2 - z3))
//     - (lamda33 - (lamda23 - z4 - z5) - (lamda24 - z6 - z7))
//     - (lamda34 - (lamda25 - z8 - z9) - (lamda26 - z10 - z11))
//     - (lamda35 - (lamda27 - z12 - z13) - (lamda28 - z14 - z15))
//     - (lamda36 - (lamda29 - z16 - z17) - (lamda30 - z18 - z19))


// const _43x4 = (lamda31 - x0 - z20)
//     - (lamda40
//         - (lamda39 - (lamda37 - (lamda32 - (lamda21 - z0 - z1) - (lamda22 - z2 - z3)) - (lamda33 - (lamda23 - z4 - z5) - (lamda24 - z6 - z7)))
//             - (lamda38 - (lamda34 - (lamda25 - z8 - z9) - (lamda26 - z10 - z11)) - (lamda35 - (lamda27 - z12 - z13) - (lamda28 - z14 - z15))))
//         - (lamda36 - (lamda29 - z16 - z17) - (lamda30 - z18 - z19)))

// // var lastPoint = { x: BigInt('0x8fbc0a7c7695991dc37a12be470000c4f1a6b1ca868631275f3ea421926a3ecc'), y: BigInt('0x3362029825aa35761f1cba1d0e5c3ec9ba7e8031752b6b6cedcd61f8b937e9d5') }
var lastPoint = { x: BigInt('0x8fbc0a7c7695991dc37a12be470000c4f1a6b1ca868631275f3ea421926a3ecc'), y: BigInt('0x3362029825aa35761f1cba1d0e5c3ec9ba7e8031752b6b6cedcd61f8b937e9d5') }



// // 连接数据库
// async function connectToDatabase() {
//     const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
//     const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
//     await client.connect();
//     return client;
// }

// // 插入数据
// async function insertData(db, add, R, lookTableIndex, np) {
//     try {
//         await db.collection('eth-point-double').insertOne({ lookTableX: add.x.toString(16), lookTableY: add.y.toString(16), lookTableIndex: lookTableIndex, np: np, x: R.x.toString(16), y: R.y.toString(16) });
//     } catch (error) {
//         console.error('Error inserting data:', error);
//     }
// }
// // 主逻辑
// async function main() {
//     const client = await connectToDatabase();
//     const dbName = 'eth_accounts'; // 替换为您的数据库名称
//     const db = client.db(dbName);

//     var pnMaps = {}

//     for (let i = 0; i < lookTables.length; i++) {
//         let add = lookTables[i]
//         let R = add;
//         for (let j = 0; j < 43; j++) {
//             R = pointDouble(R);
//             // console.log('j=', j, '--R=', { x: R.x.toString(16), y: R.y.toString(16) });
//             // await insertData(db, add, R, i, j + 1);
//             if (!pnMaps[j]) {
//                 pnMaps[j] = []
//             }
//             pnMaps[j].push({
//                 x: `BigInt('0x${R.x.toString(16)}')`,
//                 y: `BigInt('0x${R.y.toString(16)}')`
//             })
//         }
//     }

//     // 创建一个新的对象来存储常量
//     for (let j = 0; j < 43; j++) {
//         const maps = pnMaps[j]
//         console.log(`const p${j} = [`, '\n')
//         for (let a = 0; a < maps.length; a++) {
//             console.log(`${JSON.stringify(maps[a])}}`, ',\n')
//         }
//         console.log(`];`)
//     }

//     // 关闭数据库连接
//     // client.close();
// }

// main()
// const var14 = [
//     11, 5, 15, 54, 37, 24,
//     15, 60, 8, 46, 18, 61,
//     28, 60, 12, 14, 17, 61,
//     23, 22, 18, 57, 11, 55,
//     20, 21, 23, 18, 61, 5,
//     59, 61, 34, 0, 18, 42,
//     45, 11, 31, 13, 56, 61,
//     59]

// var lastPoint = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }

// /**
//  * 插入数据 
//  * @param {*} db 
//  * @param {*} lastPoint 点的结果,
//  * @param {*} prePoint   减之前的点, 
//  * @param {*} Pn 减的点 是 点倍点
//  * @param {*} i 轮数
//  * @param {*} j lookTableIndex
//  */
// async function insertData1(db, lookTable, lastPoint, prePoint, Pn, lunshu, lookTableIndex) {
//     const collection = db.collection('eth-point-e6e2')
//     await collection.insertOne({
//         lunshu: lunshu,
//         lookTableX: lookTable.x.toString(16),
//         lookTableY: lookTable.y.toString(16),
//         lookTableIndex: lookTableIndex,
//         lastPointX: lastPoint.x.toString(16),
//         lastPointY: lastPoint.y.toString(16),
//         prePointX: prePoint.x.toString(16),
//         prePointY: prePoint.y.toString(16),
//         pnx: Pn.x.toString(16),
//         pny: Pn.y.toString(16),
//     });
// }
// 主逻辑
// async function main() {
//     const client = await connectToDatabase();
//     const dbName = 'eth_accounts'; // 替换为您的数据库名称
//     const db = client.db(dbName);

//     var num = 43
//     //求A 的过程
//     for (var i = 1; i < num; i++) {
//         for (var j = 0; j < 64; j++) {
//             let var140 = lookTables[j]
//             await calcAdd(db, var140, i, j)
//         }
//         console.log(`i = ${ i } `)
//     }

// }

// i 是 轮 数, j 是 lookTableIndex
// async function calcAdd(db, var140, i, j) {
//     let add = var140.reduce((acc, value, index) => {
//         if (index === 0) {
//             acc.x = BigInt('0x' + value);
//         }
//         if (index === 1) {
//             acc.y = BigInt('0x' + value);
//         }
//         return acc;
//     }, {});
//     const Pn = mulPointDouble(add, i)
//     console.log(`p${ i + 1 } `, { x: Pn.x.toString(16), y: Pn.y.toString(16) })
//     const prePoint = lastPoint
//     lastPoint = pointMinus(prePoint, Pn)
//     console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
//     await insertData1(db, add, lastPoint, prePoint, Pn, i, j);
// }

// main()

