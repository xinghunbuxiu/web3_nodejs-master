const { forEach } = require('mathjs');
const { points, merginPoint } = require('./points.js')

const lookTables = points[0];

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
// ffffffffff3fffffffffe7fffffffffcffffffffffa000000000040700001ab3
// FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
//np-1
//所以28P=O ∞ P的阶为28

// 这些点做成了一个循环阿贝尔群，其中生成元为P，阶数为29。显然点的分布与顺序都是杂乱无章



const offset = {
    x: BigInt('0xed7f09d8fb9f0df7fc51b55e13da851bcdcd506796322f62e74698ce8f409c33'),
    y: BigInt('0xffd05c4f59a95bc30e8cc21d13daf523d908d1db039e72ed0072efdd042da5b7'),
}
var lastPoint = []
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
        // console.log('R===', R.x.toString(16), R.y.toString(16));
    }
    lastPoint = R
    // console.log('lastPoint===', R.x.toString(16), '-----', R.y.toString(16));
    R = pointAdd(R, info.offset)
    // console.log("finalR=",R.x.toString(16), R.y.toString(16));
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




let A = lookTables[1]
let B = lookTables[9]
let C = lookTables[35]
let D = lookTables[60]
let E = lookTables[11]
let F = lookTables[29]

//43
const var14 = [
    1, 9, 35, 60, 11, 29,
    49, 24, 18, 38, 10, 8,
    5, 37, 2, 31, 63, 25,
    26, 22, 25, 24, 0, 27,
    16, 30, 17, 26, 20, 44,
    5, 8, 9, 53, 20, 40,
    43, 37, 13, 43, 9, 13,
    41]
const varError14 = [
    5, 11, 26, 9, 15, 20,
    11, 50, 11, 52, 1, 28,
    44, 45, 24, 57, 29, 9,
    44, 2, 7, 48, 9, 50,
    8, 19, 9, 3, 9, 22,
    23, 19, 31, 17, 46, 39,
    60, 63, 63, 24, 3, 32,
    2]

// // // 计算 F
// function calculateF() {

//     let R = curve.infinity; // 初始化为无穷远点
//     console.log('A', A.x.toString(16), A.y.toString(16));
//     for (var i = 0; i < 2; i++) {
//         const result = lookTables[var14[i]]
//         const doubledP = pointDouble(R);
//         console.log('doubledP===', doubledP.x.toString(16), doubledP.y.toString(16));
//         // 然后将双倍后的点与 Q 相加
//         R = pointAdd(doubledP, result);
//         console.log('R===', R.x.toString(16), R.y.toString(16));
//     }

//     return { R };
// }

//  const { R } = calculateF()
// function calclateA() {
//     var num = 2
//     // lastPoint = pointMinus(R,dp)
//         lastPoint = R

//     console.log('求A 的过程-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
//     for (var i = 1; i <= num; i++) {
//         let var140 = lookTables[var14[num - i]]
//         const Pn = mulPointDouble(var140, i)
//         console.log('Pn', Pn)
//         lastPoint = pointMinus(lastPoint, Pn)
//         console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
//     }
// }
//R=== f147b4feed04c4f3d568db98a05db3f3570a8d3595a0d2202ac2dedc0b559372 
// 6a5612edcadce5b3367fa46110d747772fd6e270a07448252a598946ceec6685

// calclateA()

// var ss=BigInt('0xc9120011748bc0fefc3005d31ed559be289b209ccc8a38ec540247706e49167e')
// console.log('publicKeyPoint', ss)

// const publicKeyPoint = multiplyPositive(curve.n)
// const publicKeyPoint = multiplyPositive(BigInt(13637941771081059038073041025596946101343336549441858922612902593875n))
//90946686282995365572123037830522269027854764370260456936938616174340158854782n
// const publicKey = '04' + publicKeyPoint.x.toString(16) + publicKeyPoint.y.toString(16)
// console.log('publicKey', publicKeyPoint)

var publicKey1 = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }
// console.log('\n')
var c9LaseP = { x: BigInt('0xb4d44eb7fda21de578236a3884d2f68e5a6e7ab203c986ef6eb243b2f6cea869'), y: BigInt('0x2e6c9b75248d19f18998562ee42d8ab4366b849fd58e1325ce6049237241aa9f') }
// //多出的p
// var duop = { x: BigInt('0xdaf4e2306e613bfc49017e339736a630f5c66ae27ca8bdd23125bb78be339e06'), y: BigInt('0xa0add9790c8caf326e9ccbb51c26fe1d3cb4b052f97e537e19f101269cb929b0') }

// var ccc = { x: BigInt('0xc54f21de9d7f8d50b0cd71bf132e1f8afdbf113c72aea4d9f0cb7196f77a9630'), y: BigInt('0xcc8babfe3c32f8f8b50f9f354b99ea2931042f85202d7047b0fde7a8c60afc2') }


// var lastP = pointMinus(publicKey1, offset)
// console.log('lastP', lastP.x.toString(16), lastP.y.toString(16))

// var num = 42
// lastPoint = c9LaseP

// // // var rss = []
// // // console.log('\n')
// console.log('求A 的过程-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// for (var i = 0; i <= num; i++) {
//     let var140 = lookTables[var14[num - i]]
//     const Pn = mulPointDouble(var140, i)
//     console.log('Pn', Pn)
//     lastPoint = pointMinus(lastPoint, Pn)
//     console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// }
// console.log('rslastPoints', lastPoint)
// var lp = pointMinus(lastP, lookTables[1])
// console.log('lp', lp.x.toString(16), lp.y.toString(16))
// console.log('\n')
// console.log('求R 的过程-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// var aa = pointAdd(duop, lookTables[0])

// lastPoint = pointAdd(lastPoint, duop)
// let R = curve.infinity; // 初始化为无穷远点
// for (var i = num; i >= 1; i--) {
//     let var140 = lookTables[var14[num - i]]
//     const Pn = mulPointDouble(var140, i)
//     console.log('Pn', Pn)
//     lastPoint = pointAdd(lastPoint, Pn)
//     console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// }
// const fs = require('fs');
// const outputFile = './point_calculations_all.log';
// var lastPoint1 = duop
// for (var i = 0; i < merginPoint.length; i++) {
//     let Pn = merginPoint[i]
//     console.log('Pn.x', Pn.x.toString(16), 'Pn.y', Pn.y.toString(16))
//     lastPoint1 = pointMinus(lastPoint1, Pn)
//     let log = `\ni=${i}\n--R=(${lastPoint1.x.toString(16)}, ${lastPoint1.y.toString(16)})\n`
//     fs.appendFileSync(outputFile, log)
//     console.log('\ni=', i, '\n--R=',log )
// }




// var n = 105312291668569159319331043801505824588953303549455252507324317688n

// for (var i = 0; i < 32; i++) {
//     n = n + n
//     console.log(i+1, n)
//     console.log(i+1, n.toString(16))
// }


var np = [
    { 'index': 0, 'value': 1n },
    { 'index': 1, 'value': 2n },
    { 'index': 2, 'value': 8796093022209n },
    { 'index': 3, 'value': 8796093022210n },
    { 'index': 4, 'value': 77371252455336267181195265n },
    { 'index': 5, 'value': 77371252455336267181195266n },
    { 'index': 6, 'value': 77371252455345063274217473n },
    { 'index': 7, 'value': 77371252455345063274217474n },
    { 'index': 8, 'value': 680564733841876926926749214863536422913n },
    { 'index': 9, 'value': 680564733841876926926749214863536422914n },
    { 'index': 10, 'value': 680564733841876926926749223659629445121n },
    { 'index': 11, 'value': 680564733841876926926749223659629445122n },
    { 'index': 12, 'value': 680564733841954298179204551130717618177n },
    { 'index': 13, 'value': 680564733841954298179204551130717618178n },
    { 'index': 14, 'value': 680564733841954298179204559926810640385n },
    { 'index': 15, 'value': 680564733841954298179204559926810640386n },
    { 'index': 16, 'value': 5986310706507378352962293074805895248510699696029697n },
    { 'index': 17, 'value': 5986310706507378352962293074805895248510699696029698n },
    { 'index': 18, 'value': 5986310706507378352962293074805895248519495789051905n },
    { 'index': 19, 'value': 5986310706507378352962293074805895248519495789051906n },
    { 'index': 20, 'value': 5986310706507378352962293152177147703846966877224961n },
    { 'index': 21, 'value': 5986310706507378352962293152177147703846966877224962n },
    { 'index': 22, 'value': 5986310706507378352962293152177147703855762970247169n },
    { 'index': 23, 'value': 5986310706507378352962293152177147703855762970247170n },
    { 'index': 24, 'value': 5986310706508058917696134951732821997725563232452609n },
    { 'index': 25, 'value': 5986310706508058917696134951732821997725563232452610n },
    { 'index': 26, 'value': 5986310706508058917696134951732821997734359325474817n },
    { 'index': 27, 'value': 5986310706508058917696134951732821997734359325474818n },
    { 'index': 28, 'value': 5986310706508058917696135029104074453061830413647873n },
    { 'index': 29, 'value': 5986310706508058917696135029104074453061830413647874n },
    { 'index': 30, 'value': 5986310706508058917696135029104074453070626506670081n },
    { 'index': 31, 'value': 5986310706508058917696135029104074453070626506670082n },
    { 'index': 32, 'value': 52656145834278593348959013841835216159447547700274555627155488769n },
    { 'index': 33, 'value': 52656145834278593348959013841835216159447547700274555627155488770n },
    { 'index': 34, 'value': 52656145834278593348959013841835216159447547700274564423248510977n },
    { 'index': 35, 'value': 52656145834278593348959013841835216159447547700274564423248510978n },
    { 'index': 36, 'value': 52656145834278593348959013841835216159524918952729891894336684033n },
    { 'index': 37, 'value': 52656145834278593348959013841835216159524918952729891894336684034n },
    { 'index': 38, 'value': 52656145834278593348959013841835216159524918952729900690429706241n },
    { 'index': 39, 'value': 52656145834278593348959013841835216159524918952729900690429706242n },
    { 'index': 40, 'value': 52656145834278593348959014522399950001324474627023770490691911681n },
    { 'index': 41, 'value': 52656145834278593348959014522399950001324474627023770490691911682n },
    { 'index': 42, 'value': 52656145834278593348959014522399950001324474627023779286784933889n },
    { 'index': 43, 'value': 52656145834278593348959014522399950001324474627023779286784933890n },
    { 'index': 44, 'value': 52656145834278593348959014522399950001401845879479106757873106945n },
    { 'index': 45, 'value': 52656145834278593348959014522399950001401845879479106757873106946n },
    { 'index': 46, 'value': 52656145834278593348959014522399950001401845879479115553966129153n },
    { 'index': 47, 'value': 52656145834278593348959014522399950001401845879479115553966129154n },
    { 'index': 48, 'value': 52656145834284579659665521220188178452522353595523066326851518465n },
    { 'index': 49, 'value': 52656145834284579659665521220188178452522353595523066326851518466n },
    { 'index': 50, 'value': 52656145834284579659665521220188178452522353595523075122944540673n },
    { 'index': 51, 'value': 52656145834284579659665521220188178452522353595523075122944540674n },
    { 'index': 52, 'value': 52656145834284579659665521220188178452599724847978402594032713729n },
    { 'index': 53, 'value': 52656145834284579659665521220188178452599724847978402594032713730n },
    { 'index': 54, 'value': 52656145834284579659665521220188178452599724847978411390125735937n },
    { 'index': 55, 'value': 52656145834284579659665521220188178452599724847978411390125735938n },
    { 'index': 56, 'value': 52656145834278593348959014522399950001324474627023770490691911681n },
    { 'index': 57, 'value': 52656145834278593348959014522399950001324474627023770490691911682n },
    { 'index': 58, 'value': 52656145834284579659665521900752912294399280522272289986480963585n },
    { 'index': 59, 'value': 52656145834284579659665521900752912294399280522272289986480963586n },
    { 'index': 60, 'value': 52656145834284579659665521900752912294476651774727617457569136641n },
    { 'index': 61, 'value': 52656145834284579659665521900752912294476651774727617457569136642n },
    { 'index': 62, 'value': 52656145834284579659665521900752912294476651774727626253662158849n },
    { 'index': 63, 'value': 52656145834284579659665521900752912294476651774727626253662158850n },

]

function pointMinus(P, Q) {
    const negQ = pointNegate(Q);
    return pointAdd(P, negQ);
}
function mulPointDouble(P, num) {
    var result = P;
    for (var i = 0; i < num; i++) {
        result = pointDouble(result)
    }
    return result
}

function isLinjiedian(P) {
    var n = multiplyPositive(curve.n)
    var da = multiplyPositive(P)
    var ni = pointNegate(P)
    var d = pointMinus(n, da)
    var n1 = pointAdd(n, da)
    return P.y === 0n;
}
// function mulPointDouble1(p, num) {
//     console.log('p', p, 'num', num)
//     let n = p * 2n** BigInt(num)
//     return n
// }

// var num = 42
// let R = 0n; // 初始化为无穷远点
// for (var i = num; i > 0; i--) {
//     let var140 = np[var14[i]].value
//     const Pn = mulPointDouble1(var140, num - i)
//     console.log('Pn',Pn,'--mulP---', multiplyPositive(Pn))
//     R = R + Pn
//     console.log('\ni=', i, '\n--R=', R)
// }
// R = R + 1n
// console.log('\n--R=', R)
var R = 70946686282995365572123037830522269027854764370260456936938616174340158854783n
// n/2n ==57896044618658097711785492504343953926418782139537452191302581570759080747168n 
//3b78ce563f89a0ed9414f5aa28ad0d96d6795f9c63 3f3979bf72ae8202983dc989aec7f2ff2ed91bdd69ce02fc0700ca100e59ddf3
//90946686282995365572123037830522269027854764370260456936938616174340158854782n
var n_2 = multiplyPositive(57896044618658097711785492504343953926418782139537452191302581570759080747168n)
// console.log('n_2',n_2.x.toString(16),n_2.y.toString(16))
// var c9LaseP = { x: BigInt('0xb4d44eb7fda21de578236a3884d2f68e5a6e7ab203c986ef6eb243b2f6cea869'), y: BigInt('0x2e6c9b75248d19f18998562ee42d8ab4366b849fd58e1325ce6049237241aa9f') }
// var aa11 = new Map()
// // var ccc = { x: BigInt('0x3b78ce563f89a0ed9414f5aa28ad0d96d6795f9c63'), y: BigInt('0x3f3979bf72ae8202983dc989aec7f2ff2ed91bdd69ce02fc0700ca100e59ddf3') }
// var ccc = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }
// for (var i = 1n; i <= 1000; i++) {
//     var aa = mulPointDouble(ccc, i)
//     if (aa11.has(aa.x)) {
//         console.log('i', i, 'x', aa.x.toString(16), 'y', aa.y.toString(16))
//         console.log('i', aa11.get(aa.x).x.toString(16), 'y', aa11.get(aa.x).y.toString(16))
//         break
//     } else {
//         aa11[aa.x] = aa
//     }
//     if(merginPoint)
//     console.log(i, 'aa', aa.x.toString(16), aa.y.toString(16))
// }
// var aa1 =  57896044618658097711785492504343953926418782139537452191302581570759080747168n
var i0 = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }
var i1 = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0xececbeafd6675e91aed61d8ade889edef37fb85c1e900cd6a7085f252fb2baef') }
//24845402954320829851447947178165638824982799908814447445666546967178002639555n
//90946686282995365572123037830522269027854764370260456936938616174340158854782n
var ccc = { x: BigInt('0x3b78ce563f89a0ed9414f5aa28ad0d96d6795f9c63'), y: BigInt('0x3f3979bf72ae8202983dc989aec7f2ff2ed91bdd69ce02fc0700ca100e59ddf3') }

// var aa1 = 90946686282995365572123037830522269027854764370260456936938616174340158854782n
// var aa1 = curve.n
// var aa1 = 57896044618658097711785492504343953926418782139537452191302581570759080747168n
// var xxxxx = multiplyPositive(aa1)
// var c9LaseP = { x: BigInt('0xb63f8cc29da413b3afb4ff7e2d1e1855af20e6b5bcde1e2168ab3a8685347cb4'), y: BigInt('0xb711f984e2ca0122c06b5109715f281aac3cdf3c536d9c6d81f0d10401a8d6c') }
// //6000000000000000000000000000000000000000000000000000000000000000000000000000n
// console.log('xxxxx', xxxxx.x.toString(16), xxxxx.y.toString(16))
// var paa = c9LaseP
// console.log(paa)
// var aa_2 = 0n
// var chazhi = pointMinus(multiplyPositive(aa1), paa)
// console.log("\chazhi", chazhi, chazhi.x.toString(16), chazhi.y.toString(16))
// var index = 256n
// // var index = 0n
// var indexs = []
// var indexs2 = []
// var p = 0n
// while (index > 0n) {
//     index -= 1n
//     //  while (index < 256n) {
//     //         index += 1n    
//     aa_2 = 2n ** index
//     console.log('aa_2', aa_2)
//     console.log('aa1', aa1 - aa_2)

//     p += aa_2
//     // console.log('p0000000000000===' + index, p)
//     aa1 = aa1 - aa_2
//     var ss = multiplyPositive(aa1)
//     console.log('a_p', ss.x.toString(16), ss.y.toString(16))
//     p_aa_3 = pointMinus(ss, chazhi) // 同样减去差值应该是未知的减去一样
//     console.log('p_aa_3xy', p_aa_3)
//     console.log('p_aa_3xy', p_aa_3.x.toString(16), p_aa_3.y.toString(16), "\n")

//     p_aa_2 = multiplyPositive(aa_2)
//     console.log('p_aa_2xy', p_aa_2)
//     console.log('paaxy', paa)
//     paa = pointMinus(paa, p_aa_2)
//     console.log('paa', paa.x.toString(16), paa.y.toString(16), '\n')
//     if (aa1 - aa_2 < 0) {
//         console.log('p1111111111111111===' + index, p)
//         indexs2.push(index)
//         continue

//     }
//      if (aa1 - aa_2 < 0) {
//         console.log('p1111111111111111===' + index, p)
//         indexs2.push(index)
//         continue

//     }
//     indexs.push(index)
//     if (merginPoint.find((item) => { return item.x == paa.x })) {
//         console.log('p', 1111)
//     }

// }
// console.log(p)
// console.log('indexs', indexs.join(','))
// console.log('indexs2', indexs2.join(','))

// var aaa = 0n
// for (let i = 0n; i < indexs.length; i++) {
//     aaa += 2n ** indexs[i]
// }
// console.log('aaa', aaa)
var c9LaseP = { x: BigInt('0xb63f8cc29da413b3afb4ff7e2d1e1855af20e6b5bcde1e2168ab3a8685347cb4'), y: BigInt('0xb711f984e2ca0122c06b5109715f281aac3cdf3c536d9c6d81f0d10401a8d6c') }

// var indexs=[254,253,252,251,250,249,248,247,246,245,244,243,242,241,240,239,238,237,236,235,234,233,232,231,230,229,228,227,226,225,224,223,222,221,220,219,218,217,216,215,214,213,212,211,210,209,208,207,206,205,204,203,202,201,200,199,198,197,196,195,194,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,176,175,174,173,172,171,170,169,168,167,166,165,164,163,162,161,160,159,158,157,156,155,154,153,152,151,150,149,148,147,146,145,144,143,142,141,140,139,138,137,136,135,134,133,132,131,130,129,128,126,124,123,122,120,118,116,114,113,112,110,109,107,106,105,102,101,100,97,96,94,92,90,89,88,87,85,82,78,76,68,67,66,64,63,62,60,59,58,57,56,55,54,53,51,48,45,43,42,41,40,38,34,33,30,29,27,20,19,17,16,13,7,5]
// var ssss = c9LaseP
// for (let i = 0n; i < indexs.length; i++) {
//     ssss = pointMinus(ssss, multiplyPositive(2n ** BigInt(indexs[i])))
//     console.log(ssss, ssss.x.toString(16), ssss.y.toString(16))
//     if (merginPoint.find((item) => { return ssss.x == item.x })) {
//         console.log('p', 1111)
//     }
// }
// var n_2=curve.n/2n
// console.log("curve.n",curve.n,n_2.toString(16))
// console.log("n_2",n_2,n_2.toString(16))
// // var i1=57896044618658097711785492504343953926418782139537452191302581570759080747168n
// // var i2=57896044618658097711785492504343953926418782139537452191302581570759080747169n
// var i1=100n
// var i2=101n
// for (let i = 0n; i < 100; i++) {
//     console.log(i1-i)
//     console.log(i2+i)
//     console.log("\n")
// } 
// var ss = pointMinus(multiplyPositive(curve.n), c9LaseP)
// console.log(ss, ss.x.toString(16), ss.y.toString(16))
// var ss2 = mulPointDouble(ss, 1n)
// console.log(ss2, ss2.x.toString(16), ss2.y.toString(16))
// var ss3 = mulPointDouble(ss2, 5n)
// console.log(ss3, ss3.x.toString(16), ss3.y.toString(16))


// var aaa2 = 0n
// for (let i = 0n; i < indexs2.length; i++) {
//     aaa2 += 2n ** indexs2[i]
// }
// console.log('aaa2', aaa2)


// 1,3,5,7,9,11,13,15
// 0 1,2,3,4,5,6,7
// 2n+1U
// 1,4,6,8,10,12,14,1
// 0 1,2,3,4,5,6,7
// 
// 0,34,68,102,9,11,13,15
// 0 1,2,3,4,5,6,7

//92910990380166442644901810814205775827050452422933288323737956703924439520235n

// 计算BigInt的整数平方根
// function bigIntSqrt(n) {
//     if (n < 0n) throw new Error("平方根只支持非负整数");
//     if (n === 0n || n === 1n) return n;

//     let low = 1n, high = n;
//     while (low <= high) {
//         const mid = (low + high) >> 1n; // 等同于 Math.floor((low + high)/2)
//         const midSquared = mid * mid;

//         if (midSquared === n) return mid; // 找到精确平方根
//         if (midSquared < n) {
//             low = mid + 1n;
//         } else {
//             high = mid - 1n;
//         }
//     }
//     return high; // 返回 floor(sqrt(n))
// }

// var c9LaseP = { x: BigInt('0xb63f8cc29da413b3afb4ff7e2d1e1855af20e6b5bcde1e2168ab3a8685347cb4'), y: BigInt('0xb711f984e2ca0122c06b5109715f281aac3cdf3c536d9c6d81f0d10401a8d6c') }
// // 示例：计算用户提供的大整数的平方根
// const userNumber = BigInt('7130765539712791260494431281487235459522805110569857382128821644504964201609215324961007583592652769132651998965552325301936146037310632745363362939636178');
// const sqrtResult = bigIntSqrt(userNumber);
// console.log('数值的平方根为:', sqrtResult);
// console.log('平方根的平方验证:', sqrtResult * sqrtResult);



// 计算G点的一半（0.5G）示例
// function computeHalfG() {
//     // 计算2在模曲线阶n下的逆元
//     const halfScalar = modInverse(2n, curve.n);
//     console.log('2的逆元 (mod n):', halfScalar.toString(16));

//     // 计算0.5G = G * halfScalar
//     const halfG = multiplyPositive(halfScalar);
//     console.log('0.5G点坐标:');
//     console.log('x:', halfG.x.toString(16));
//     console.log('y:', halfG.y.toString(16));

//     // 验证: 2*(0.5G) 应等于 G
//     const doubledHalfG = pointDouble(halfG);
//     console.log(doubledHalfG, doubledHalfG.x.toString(16), doubledHalfG.y.toString(16))
//     console.log('验证 2*(0.5G) 是否等于G:');
//     console.log('x匹配:', doubledHalfG.x === curve.G.x);
//     console.log('y匹配:', doubledHalfG.y === curve.G.y);
//     //1.5f c62c910e502cb615a27c58512b6cc2c94f5742f76cb3d12ec993400a3695d413
//     return halfG;
// }

// 执行计算
// const halfGPoint = computeHalfG();
// console.log('halfGPoint:', halfGPoint)
//33050641664337267860337545326178315101435982230723004745636034603581078107613n*2.5n

// 替换eth1.js第633行的注释代码
// const a = 33050641664337267860337545326178315101435982230723004745636034603581078107613n;
// const a = 31409593922333980258559625696575779846145345766341293285642137076300463014001n;
// const a = 24845402954320829851447947178165638824982799908814447445666546967178002639555n;

// function computeAndVerifyHalfA() {
//     const a = 24845402954320829851447947178165638824982799908814447445666546967178002639555n;
//     const n = curve.n; // secp256k1曲线阶

//     // 2. 计算 a mod n（确保在有限域内）
//     const aModN = a % n;

//     // 3. 计算2的模逆元（关键步骤）
//     const inv2 = modInverse(2n, n); // 复用eth1.js中已实现的模逆元函数

//     // 4. 计算半值：halfA = (a * inv2) % n
//     const halfA = (aModN * inv2) % n;

//     console.log("原始值 a mod n:", aModN);
//     console.log("模运算下的一半 halfA:", halfA);
// }
// computeAndVerifyHalfA();

57896044618658097711785492504343953926418782139537452191302581570759080747169n - 1641047742003287601777919629602535255290636464381711459993897527280615093612n
56254996876654810110007572874741418671128145675155740731308684043478465653557n


90946686282995365572123037830522269027854764370260456936938616174340158854782n
24845402954320829851447947178165638824982799908814447445666546967178002639555n
37268104431481244777171920767248458237474199863221671168499820450767003959332n
// for (let i = 2n; i < 100n; i++) {
//     //     // console.log(90946686282995365572123037830522269027854764370260456936938616174340158854782n * i % curve.n, "\n")
//     // console.log(24845402954320829851447947178165638824982799908814447445666546967178002639555n * i % curve.n, "\n")
//     // console.log(24845402954320829851447947178165638824982799908814447445666546967178002639555n * i % curve.n, "\n")
//     console.log(4102619355008219004444799074006338138226591160954278649984743818201537734029n * i % curve.n, "\n")

// }

// var n2=multiplyPositive(24845402954320829851447947178165638824982799908814447445666546967178002639555n)
// console.log(n2.x.toString(16),n2.y.toString(16))
// var n3=pointDouble(n2)
// console.log(n3.x.toString(16),n3.y.toString(16))
// var n4=multiplyPositive(28948022309329048855892746252171976963209391069768726095651290785379540373584n)
// console.log(n4.x.toString(16),n4.y.toString(16))
// var n5=pointMinus(n4,n3)
// console.log(n5.x.toString(16),n5.y.toString(16))
//24845402954320829851447947178165638824982799908814447445666546967178002639555n
//12422701477160414925723973589082819412491399954407223722833273483589001319777n
//6211350738580207462861986794541409706245699977203611861416636741794500659888n

//78523984805834950646399064241439449615363364415853233214105342690751157535004n-41255880374353705869227143474190991377889164552631562045605522239984153575672n
// 1n + 2n

// var q = 24845402954320829851447947178165638824982799908814447445666546967178002639555n
var q = 91914383230618135761690975197207778399550061809281766160147273830617914855857n
q=q/4n

var i = 0n
var i0 = 0
var ji = 0n
var jii=[]
while (q > 1n) {
    console.log('q',i, q,ji)
    console.log('q22', q*(2n**i)+ji)
    var dd = multiplyPositive(q)
    console.log("----",dd.x.toString(16), dd.y.toString(16))
    var ss = pointDouble(dd)
    console.log("----",ss.x.toString(16), ss.y.toString(16))
    if (q % 2n == 1n) {
        i0 += 1
        ji += 2n ** i
        console.log("奇数", i, 'eeee', ji)
        jii.push(i)
    } else {
        console.log("偶数")
    }
    q = q / 2n
    i += 1n
    console.log("dddddddd", ji)
}
console.log(i)
console.log(i0)
console.log(ji)
console.log(jii.join(','))

// var i11 = 1n
// while (i > 0) {
//     console.log(i)
//     i = i - 1
//     i11 = i11 * 2n
//     console.log(i11)
// }

// 256
//115
//10371391799656305423501574052079650343324051825609376940734348966188861434563n
//10371391799656305423501574052079650343378104373930084397840901574488232452763n
// 0,1,6,7,9,
// 11,13,16,18,19,
// 21,22,23,24,29,
// 30,34,35,36,
// 40,41,42,44,
// 52,54,55,56,57,59,
// 61,62,64,65,66,67,
// 70,72,73,74,77,78,
// 81,82,83,84,85,87,89,
// 93,94,95,96,99,
// 102,106,107,108,109,
// 111,112,113,116,
// 121,124,127,
// 134,137,138,
// 141,143,145,147,149,
// 152,157,158,159,
// 162,163,165,169,
// 171,172,173,174,175,176,177,178,179,
// 182,183,184,185
// 192,
// 200,201,202,203,204,205,
// 210,212,213,214,216,217,219,
// 223,225,226,227,229,
// 230,231,232,233,234,235,236,237,238,239,
// 240,242,243,245,246,247,249,
// 250,252

var n = 57896044618658097711785492504343953926418782139537452191302581570759080747169n

var q = 24845402954320829851447947178165638824982799908814447445666546967178002639555n

// var q = 70946686282995365572123037830522269027854764370260456936938616174340158854783n
// var q = 44845402954320829851447947178165638824982799908814447445666546967178002639554n
// var i0 = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }
// var q1 = multiplyPositive(q)
// var q1 = i0
// {x: 15817095090691833663147163474335273755844784801424301664267085282848420135860n, y: 34896603687716394381893361005085922292110120996557819493696767374078473951871n}
var endQ = q
// var endQ1 = q1


var i = 0n
// while (q > 1n) {
//     n = n / 2n + 1n
//     console.log('q', i, n, q)
//     var n2 = multiplyPositive(n)
//     console.log('n2', n2.x.toString(16), n2.y.toString(16))
//     // if (q - n > 0) {
//     //     q = q - n
//     // } else {
//     //     q = n - q
//     // }
//     q =  q-n
//     q1 = pointMinus(n2,q1)
//     console.log('q1', q1.x.toString(16), q1.y.toString(16))
//     i += 1n
//     console.log('q22', (2n * q) + 1n)
//     //(2n * q) + 1n
//     var p12 = pointDouble(q1)
//     var p121 = pointAdd(p12, lookTables[0])
//     console.log('q22', p121,p121.x.toString(16), p121.y.toString(16))

// }


// var i = 1n
// var a11 = []
// var a111 = []
// var nnn = new Map()
// var ss1 = 0n
// while (q > 1n) {
//     q = q - 2n ** i
//     var n2i = multiplyPositive(2n ** i)
//     console.log('n2i', i, n2i)
//     q1 = pointMinus(q1, multiplyPositive(2n ** i))
//     console.log(i, q1, q1.x.toString(16))
//     if (merginPoint.find((item) => { return q1.x == item.x })) {
//         console.log('pppppppppppp', 1111)
//     }
//     ss1 += 2n ** i
//     console.log(q, i, ss1)
//     i += 1n
//     if (i > 250n) {
//         a11.push(q)
//         a111.push(q1)
//         nnn.set(i - 1n, q1)
//     }
// }
// var i2 = 255n
// var a12 = []
// var a122 = []

// while (i2 > 244n) {
//     var a = 2n ** i2 - 2n
//     i2 -= 1n
//     if (i2 > 245n) {
//         a12.push(a)
//         a122.push(multiplyPositive(a))
//     }
// }

// console.log(a11.join(','), '\n')
// console.log(a12.join(','), '\n')

// var isEnd = false

// for (i = 0; i < a11.length; i++) {
//     if (isEnd) {
//         break
//     }
//     for (j = 0; j < a12.length; j++) {
//         var ss = a11[i] + a12[j]
//         var ss1 = pointAdd(a111[i], a122[j])
//         console.log(ss)
//         console.log(ss1)
//         if (ss1.x == endQ1.x) {
//             console.log('--------------', a111[i], a122[j])
//             // isEnd = true
//         }
//         // if (ss == endQ) {
//         //     console.log('--------------', a11[i], a12[j])
//         //     isEnd = true
//         //     break
//         // }
//     }
// }

//3618502788666131106986593281521497120414687020801267626233049500247285301246n