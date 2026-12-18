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
var calcAddPoints = []
var var14 = []
var PnPoints = []
var lastPoint = { x: BigInt('0xff2c57ad85f84f7e865f495f925acaf1071b8810cee59d6bbbc8fcc20cbeb7ae'), y: BigInt('0x5fdd5d64d8ff96f573f4a30da8ee2e1ad02930b29fd20729b83c245bbc3467ec') }


function multiplyPositive(k) {
    var14 = []
    calcAddPoints = []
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
        console.log('var14', secretIndex)
        console.log('var17', lookupTable[secretIndex])
        const result = lookupTable[secretIndex]
        var14.push(secretIndex)
        console.log('R===', R.x.toString(16), R.y.toString(16), '\n');
        R = twicePlus(R, result); // 使用倍增和加法
        calcAddPoints.push({ var17: { x: result.x.toString(16), y: result.y.toString(16) }, result: { x: '0x' + R.x.toString(16), y: '0x' + R.y.toString(16) }, var14: secretIndex })
        console.log('R===', R.x.toString(16), R.y.toString(16), '\n');
    }
    lastPoint = R
    R = pointAdd(R, info.offset)
    console.log(R.x.toString(16), R.y.toString(16));
    calcAddPoints.push({ var14: { x: '0x' + info.offset.x.toString(16), y: '0x' + info.offset.y.toString(16) }, result: { x: '0x' + R.x.toString(16), y: '0x' + R.y.toString(16) }, var14: 64 })
    return R; // 返回最终结果
}


function calcPnPoints() {
    // lastPoint = {x: 42776060693313290739552974078709672712439122205904338947571272295016635650832n, y: 82950529768766530206326051669167953855151095788954661471062484473994198026131n}
    PnPoints = []
    var num = 43
    console.log(`\np0`, { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    const p = lastPoint
    //求A 的过程
    for (var i = 1; i < num; i++) {
        let var140 = lookTables[var14[num - i]]
        console.log('\nvar140', { x: var140.x.toString(16), y: var140.y.toString(16) })
        const Pn = mulPointDouble(var140, i)
        PnPoints.push(lastPoint)
        PnPoints.push(Pn)
        console.log(`\np${i + 1}`, { x: Pn.x.toString(16), y: Pn.y.toString(16) })
        lastPoint = pointMinus(lastPoint, Pn)
        console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    }
    PnPoints.push(lastPoint)
    // PnPoints.push(pointMinus(p, lastPoint))

}
function calcPnPoint1s() {
    var lastPoint1 = { x: BigInt('0xff2c57ad85f84f7e865f495f925acaf1071b8810cee59d6bbbc8fcc20cbeb7ae'), y: BigInt('0x5fdd5d64d8ff96f573f4a30da8ee2e1ad02930b29fd20729b83c245bbc3467ec') }
    PnPoints = []
    var num = 43
    console.log(`\np0`, { x: lastPoint1.x.toString(16), y: lastPoint1.y.toString(16) })
    //求A 的过程
    for (var i = 1; i < num; i++) {
        let var140 = lookTables[var14[num - i]]
        console.log('\nvar140', { x: var140.x.toString(16), y: var140.y.toString(16) })
        const Pn = mulPointDouble(var140, i)
        PnPoints.push(lastPoint1)
        PnPoints.push(Pn)
        console.log(`\np${i + 1}`, { x: Pn.x.toString(16), y: Pn.y.toString(16) })
        lastPoint1 = pointMinus(lastPoint1, Pn)
        console.log('\ni=', i, '\n--R=', { x: lastPoint1.x.toString(16), y: lastPoint1.y.toString(16) })
    }
    PnPoints.push(lastPoint1)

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
        offset: {
            x: BigInt('0xed7f09d8fb9f0df7fc51b55e13da851bcdcd506796322f62e74698ce8f409c33'),
            y: BigInt('0xffd05c4f59a95bc30e8cc21d13daf523d908d1db039e72ed0072efdd042da5b7'),
        }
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

function twicePlus(P, Q) {
    // 首先对 P 进行双倍操作
    const doubledP = pointDouble(P);
    // 然后将双倍后的点与 Q 相加
    return pointAdd(doubledP, Q);
}

// 点双倍
function pointDouble(P) {
    if (P.x === 0n && P.y === 0n) return P; // 无穷远点

    const twoY = 2n * P.y; // 确保是 BigInt
    const threeX2 = 3n * (P.x ** 2n); // 确保是 BigInt
    const lambda = (threeX2 * modInverse(twoY, curve.p)) % curve.p; // 计算斜率
    const xR = (lambda ** 2n - 2n * P.x) % curve.p; // 计算新 x 坐标
    // 计算新 y 坐标，并确保取模
    let yR = (lambda * (P.x - xR) - P.y) % curve.p;
    if (yR < 0n) yR += curve.p; // 确保 yR 是非负
    return { x: xR, y: yR }; // 返回新点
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

    const lambda = (dy * modInverse(dx, curve.p)) % curve.p; // 计算斜率
    const xR = (lambda ** 2n - P.x - Q.x + curve.p) % curve.p; // 计算新 x 坐标
    let yR = (lambda * (P.x - xR) - P.y + curve.p) % curve.p; // 计算新 y 坐标
    console.log("lambda:", lambda, "\n");

    // 确保 yR 非负
    if (yR < 0n) yR += curve.p;

    return { x: xR, y: yR }; // 返回新点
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


function mulPointDouble(P, num) {
    var result = P;
    for (var i = 1; i < num; i++) {
        result = pointDouble(result)
    }
    return result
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
