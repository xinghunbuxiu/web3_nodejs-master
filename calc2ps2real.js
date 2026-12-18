const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
// const pointSorts = require('./pointScale.js')
const points = require('./points.js')
const pointSorts = require('./pointSort.js')

const lookTables = points.p0;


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
    var var14 = []
    for (let i = 0; i < d; i++) {
        let secretIndex = 0;

        for (let j = top - i; j >= 0; j -= d) {
            const secretBit = K[j >>> 5] >>> (j & 0x1F);
            secretIndex ^= secretBit >>> 1;
            secretIndex <<= 1;
            secretIndex ^= secretBit;
        }
        // console.log('var14', secretIndex)
        var14.push(secretIndex)
        // console.log('var17', lookupTable[secretIndex])
        const result = lookupTable[secretIndex]
        // console.log('R===', R.x.toString(16), R.y.toString(16));
        R = twicePlus(R, result); // 使用倍增和加法
        calcAddPoints.push({ var17: { x: '0x' + result.x.toString(16), y: result.y.toString(16) }, result: { x: '0x' + R.x.toString(16), y: '0x' + R.y.toString(16) }, var14: secretIndex })
        // console.log('R===', R.x.toString(16), R.y.toString(16));
    }
    R = pointAdd(R, info.offset)
    // console.log(R.x.toString(16), R.y.toString(16));
    // calcAddPoints.push({ var14: { x: '0x' + info.offset.x.toString(16), y: '0x' + info.offset.y.toString(16) }, result: { x: '0x' + R.x.toString(16), y: '0x' + R.y.toString(16) }, var14: 64 })
    return { R, var14 }; // 返回最终结果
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
const lamdas = []
const pointx = []
const pointy = []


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
    lamdas.push(lambda)


    const xR = lambda ** 2n - P.x - Q.x
    const yR = lambda * (xR - P.x) + P.y
    const result = { x: xR % curve.p, y: -yR % curve.p < 0n ? -yR % curve.p + curve.p : yR % curve.p };

    return result; // 返回新点
}

// 点加法
function pointAddRetrunLamda(P, Q) {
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
    console.log('result', result)

    return lambda; // 返回新点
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

function pointMinusReturnLamda(P, Q) {
    const negQ = pointNegate(Q);
    const npq = pointAdd(P, negQ)
    return pointAddRetrunLamda(npq, Q);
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

//检测的点
//point -offset = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }

function mulPointDouble(P, num) {
    var result = P;
    for (var i = 1; i < num; i++) {
        result = pointDouble(result)
    }
    return result
}
// const maxPointAdd = [pointSorts[0][31], pointSorts[1][31], pointSorts[2][63],
// pointSorts[3][63], pointSorts[4][63], pointSorts[5][63], pointSorts[6][63],
// pointSorts[7][63], pointSorts[8][63], pointSorts[9][63], pointSorts[10][63],
// pointSorts[11][63], pointSorts[12][63], pointSorts[13][63], pointSorts[14][63],
// pointSorts[15][63], pointSorts[16][63], pointSorts[17][63], pointSorts[18][63],
// pointSorts[19][63], pointSorts[20][63], pointSorts[21][63], pointSorts[22][63],
// pointSorts[23][63], pointSorts[24][63], pointSorts[25][63], pointSorts[26][63],
// pointSorts[27][63], pointSorts[28][63], pointSorts[29][63], pointSorts[30][63],
// pointSorts[31][63], pointSorts[32][63], pointSorts[33][63], pointSorts[34][63],
// pointSorts[35][63], pointSorts[36][63], pointSorts[37][63], pointSorts[38][63],
// pointSorts[39][63], pointSorts[40][63], pointSorts[41][63], pointSorts[42][63]
// ]

const maxPointAdd = [
    pointSorts[0][0],
    pointSorts[1][31],
    pointSorts[2][0],
    pointSorts[3][63],
    pointSorts[4][0],
    pointSorts[5][63],
    pointSorts[6][0],
    pointSorts[7][63],
    pointSorts[8][0],
    pointSorts[9][63],
    pointSorts[10][0],
    pointSorts[11][63],
    pointSorts[12][0],
    pointSorts[13][63],
    pointSorts[14][0],
    pointSorts[15][63],
    pointSorts[16][0],
    pointSorts[17][63],
    pointSorts[18][0],
    pointSorts[19][63],
    pointSorts[20][0],
    pointSorts[21][63],
    pointSorts[22][0],
    pointSorts[23][63],
    pointSorts[24][0],
    pointSorts[25][63],
    pointSorts[26][0],
    pointSorts[27][63],
    pointSorts[28][0],
    pointSorts[29][63],
    pointSorts[30][0],
    pointSorts[31][63],
    pointSorts[32][0],
    pointSorts[33][63],
    pointSorts[34][0],
    pointSorts[35][63],
    pointSorts[36][0],
    pointSorts[37][63],
    pointSorts[38][0],
    pointSorts[39][63],
    pointSorts[40][0],
    pointSorts[41][63],
    pointSorts[42][1]
]


// var lastPoint = { x: BigInt('0xff2c57ad85f84f7e865f495f925acaf1071b8810cee59d6bbbc8fcc20cbeb7ae'), y: BigInt('0x5fdd5d64d8ff96f573f4a30da8ee2e1ad02930b29fd20729b83c245bbc3467ec') }
// var lastPoint = { x: BigInt('0x8fbc0a7c7695991dc37a12be470000c4f1a6b1ca868631275f3ea421926a3ecc'), y: BigInt('0x3362029825aa35761f1cba1d0e5c3ec9ba7e8031752b6b6cedcd61f8b937e9d5') }
// var lastPoint = { x: BigInt('0x307ce0557cbda47c047af073fc894786dfd44e7a603c32f6fe2b095bf4ee3da0'), y: BigInt('0xe1665697605fd90895cbd69104006e17bb9e1c0ea52df7b40a9d5f6d9f26ec7c') }
var lastPoint = { x: BigInt('0x2c35a10179844545eb1cced5aac7c716bf130bdbb24c69727f9c514e1187617e'), y: BigInt('0xbd6e45947323451b04c8f878c18de6689af7269895b83635bc6e17545970531a') }

//43
const var14 = [
    11, 5, 15, 54, 37, 24,
    15, 60, 8, 46, 18, 61,
    28, 60, 12, 14, 17, 61,
    23, 22, 18, 57, 11, 55,
    20, 21, 23, 18, 61, 5,
    59, 61, 34, 0, 18, 42,
    45, 11, 31, 13, 56, 61,
    0]


var num = 43
// //求A 的过程
// console.log('-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })

// pointx.push(Number(`${lastPoint.x}`.slice(-5)))
pointx.push(lastPoint.x)

// pointy.push(lastPoint.y)
// for (var i = 1; i <= num; i++) {
//     let var140 = lookTables[var14[num - i]]
//     const Pn = mulPointDouble(var140, i)
//     console.log('\n', i, '\n', 'Pn', Pn)
//     pointx.push(Pn.x)
//     pointy.push(Pn.y)
//     lastPoint = pointMinus(lastPoint, Pn)
//     console.log('R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// }

for (var i = 1; i <= num; i++) {
    const Pn = maxPointAdd[num - i]
    console.log('\n', i, '\n', 'Pn', Pn)
    pointx.push(Pn.x)
    pointy.push(Pn.y)
    lastPoint = pointMinus(lastPoint, Pn)
    console.log('R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
}
// for (var i = 1; i <= num; i++) {
//     const Pn = maxPointAdd[num-i]
//     console.log('\n', i, '\n', 'Pn', Pn)
//     pointx.push(Pn.x)
// }
// 输出排序后的数组到控制台
// console.log(`const lamda=[`);
// lamda.forEach(point => {
//     console.log(`${point}n,`);
// });
// console.log(`]`,`\n`)

// console.log(`const my=[`);
// pointy.forEach(point => {
//     console.log(`${point}n,`);
// });
// console.log(`]`,`\n`)

// var R1 = curve.infinity; // 初始化为无穷远点
// lamdas.push(0n)
// pointx.push(0n)
// pointy.push(0n)
// for (var i = 0; i < num; i++) {
//     let var140 = lookTables[var14[i]]
//     const Pn = mulPointDouble(var140, num - i)
//     console.log('\n', i, '\n', 'Pn', Pn)
//     pointx.push(Pn.x)
//     pointy.push(Pn.y)
//     R1 = pointAdd(R1, Pn)
//     console.log('R=', { x: R1.x.toString(16), y: R1.y.toString(16) })
// }


// for (var i = 0; i < num; i++) {
//     const Pn = maxPointAdd[i]
//     console.log('\n', i, '\n', 'Pn', Pn)
//     pointx.push(Pn.x)
//     pointy.push(Pn.y)
//     R1 = pointAdd(R1, Pn)
//     console.log('R=', { x: R1.x.toString(16), y: R1.y.toString(16) })
// }

const lamda = lamdas
var mx = pointx.slice(1)
// const my = pointy.slice(1)
const a0x = pointx[0]
console.log('i00', mx[0].toString(16));
let i0 = a0x == 0 ? mx[0] : (lamda[0] ** 2n - a0x - mx[0]) % curve.p;
console.log('i0', i0.toString(16));
console.log('i0', i0.toString());

let i1 = (lamda[1] ** 2n - i0 - mx[1]) % curve.p;
console.log('i1', i1.toString(16));
console.log('i1', i1.toString());

let i2 = (lamda[2] ** 2n - i1 - mx[2]) % curve.p;
console.log('i2', i2.toString(16));
console.log('i2', i2.toString());

let i3 = (lamda[3] ** 2n - i2 - mx[3]) % curve.p;
console.log('i3', i3.toString(16));
console.log('i3', i3.toString());

let i4 = (lamda[4] ** 2n - i3 - mx[4]) % curve.p;
console.log('i4', i4.toString(16));
console.log('i4', i4.toString());

let i5 = (lamda[5] ** 2n - i4 - mx[5]) % curve.p;
console.log('i5', i5.toString(16));
console.log('i5', i5.toString());

let i6 = (lamda[6] ** 2n - i5 - mx[6]) % curve.p;
console.log('i6', i6.toString(16));
console.log('i6', i6.toString());
let i7 = (lamda[7] ** 2n - i6 - mx[7]) % curve.p;
console.log('i7', i7.toString(16));
console.log('i7', i7.toString());

let i8 = (lamda[8] ** 2n - i7 - mx[8]) % curve.p;
console.log('i8', i8.toString(16));
console.log('i8', i8.toString());
let i9 = (lamda[9] ** 2n - i8 - mx[9]) % curve.p;
console.log('i9', i9.toString(16));
console.log('i9', i9.toString());
let i10 = (lamda[10] ** 2n - i9 - mx[10]) % curve.p;
console.log('i10', i10.toString(16));
console.log('i10', i10.toString());
let i11 = (lamda[11] ** 2n - i10 - mx[11]) % curve.p;
console.log('i11', i11.toString(16));
console.log('i11', i11.toString());
let i12 = (lamda[12] ** 2n - i11 - mx[12]) % curve.p;
console.log('i12', i12.toString(16));
console.log('i12', i12.toString());
let i13 = (lamda[13] ** 2n - i12 - mx[13]) % curve.p;
console.log('i13', i13.toString(16));
console.log('i13', i13.toString());
let i14 = (lamda[14] ** 2n - i13 - mx[14]) % curve.p;
console.log('i14', i14.toString(16));
console.log('i14', i14.toString());
let i15 = (lamda[15] ** 2n - i14 - mx[15]) % curve.p;
console.log('i15', i15.toString(16));
console.log('i15', i15.toString());
let i16 = (lamda[16] ** 2n - i15 - mx[16]) % curve.p;
console.log('i16', i16.toString(16));
console.log('i16', i16.toString());
let i17 = (lamda[17] ** 2n - i16 - mx[17]) % curve.p;
console.log('i17', i17.toString(16));
console.log('i17', i17.toString());
let i18 = (lamda[18] ** 2n - i17 - mx[18]) % curve.p;
console.log('i18', i18.toString(16));
console.log('i18', i18.toString());
let i19 = (lamda[19] ** 2n - i18 - mx[19]) % curve.p;
console.log('i19', i19.toString(16));
console.log('i19', i19.toString());
let i20 = (lamda[20] ** 2n - i19 - mx[20]) % curve.p;
console.log('i20', i20.toString(16));
console.log('i20', i20.toString());
let i21 = (lamda[21] ** 2n - i20 - mx[21]) % curve.p;
console.log('i21', i21.toString(16));
console.log('i21', i21.toString());
let i22 = (lamda[22] ** 2n - i21 - mx[22]) % curve.p;
console.log('i22', i22.toString(16));
console.log('i22', i22.toString());
let i23 = (lamda[23] ** 2n - i22 - mx[23]) % curve.p;
console.log('i23', i23.toString(16));
console.log('i23', i23.toString());
let i24 = (lamda[24] ** 2n - i23 - mx[24]) % curve.p;
console.log('i24', i24.toString(16));
console.log('i24', i24.toString());
let i25 = (lamda[25] ** 2n - i24 - mx[25]) % curve.p;
console.log('i25', i25.toString(16));
console.log('i25', i25.toString());
let i26 = (lamda[26] ** 2n - i25 - mx[26]) % curve.p;
console.log('i26', i26.toString(16));
console.log('i26', i26.toString());
let i27 = (lamda[27] ** 2n - i26 - mx[27]) % curve.p;
console.log('i27', i27.toString(16));
console.log('i27', i27.toString());
let i28 = (lamda[28] ** 2n - i27 - mx[28]) % curve.p;
console.log('i28', i28.toString(16));
console.log('i28', i28.toString());
let i29 = (lamda[29] ** 2n - i28 - mx[29]) % curve.p;
console.log('i29', i29.toString(16));
console.log('i29', i29.toString());
let i30 = (lamda[30] ** 2n - i29 - mx[30]) % curve.p;
console.log('i30', i30.toString(16));
console.log('i30', i30.toString());
let i31 = (lamda[31] ** 2n - i30 - mx[31]) % curve.p;
console.log('i31', i31.toString(16));
console.log('i31', i31.toString());
let i32 = (lamda[32] ** 2n - i31 - mx[32]) % curve.p;
console.log('i32', i32.toString(16));
console.log('i32', i32.toString());
let i33 = (lamda[33] ** 2n - i32 - mx[33]) % curve.p;
console.log('i33', i33.toString(16));
console.log('i33', i33.toString());
let i34 = (lamda[34] ** 2n - i33 - mx[34]) % curve.p;
console.log('i34', i34.toString(16));
console.log('i34', i34.toString());
let i35 = (lamda[35] ** 2n - i34 - mx[35]) % curve.p;
console.log('i35', i35.toString(16));
console.log('i35', i35.toString());
let i36 = (lamda[36] ** 2n - i35 - mx[36]) % curve.p;
console.log('i36', i36.toString(16));
console.log('i36', i36.toString());
let i37 = (lamda[37] ** 2n - i36 - mx[37]) % curve.p;
console.log('i37', i37.toString(16));
console.log('i37', i37.toString());
let i38 = (lamda[38] ** 2n - i37 - mx[38]) % curve.p;
console.log('i38', i38.toString(16));
console.log('i38', i38.toString());
let i39 = (lamda[39] ** 2n - i38 - mx[39]) % curve.p;
console.log('i39', i39.toString(16));
console.log('i39', i39.toString());
let i40 = (lamda[40] ** 2n - i39 - mx[40]) % curve.p
console.log('i40', i40.toString(16));
console.log('i40', i40.toString());
let i41 = (lamda[41] ** 2n - i40 - mx[41]) % curve.p;
console.log('i41', i41, i41.toString());
console.log('i41', i41.toString(16));
// 42 轮 i41 == mx[41]
let i42 = (i41 - mx[42] == 0n) ? 0n : (lamda[42] ** 2n - i41 - mx[42]) % curve.p;
console.log("\n", 'i42', i42.toString(16));
console.log('i42', i42, "\n");

mx = mx.map((m) => m - i42);


// -a0x
let i43 =
    (
        mx[42] - a0x
        + mx[41] - mx[0]   // 64*32*2
        + mx[39] - mx[40]  // 64*64*21
        + mx[37] - mx[38]
        + mx[35] - mx[36]
        + mx[33] - mx[34]
        + mx[31] - mx[32]
        + mx[29] - mx[30]
        + mx[27] - mx[28]
        + mx[25] - mx[26]
        + mx[23] - mx[24]
        + mx[21] - mx[22]
        + mx[19] - mx[20]
        + mx[17] - mx[18]
        + mx[15] - mx[16]
        + mx[13] - mx[14]
        + mx[11] - mx[12]
        + mx[9] - mx[10]
        + mx[7] - mx[8]
        + mx[5] - mx[6]
        + mx[3] - mx[4]
        + mx[1] - mx[2]

        + lamda[40] ** 2n - lamda[41] ** 2n
        - lamda[39] ** 2n + lamda[38] ** 2n
        - lamda[37] ** 2n + lamda[36] ** 2n
        - lamda[35] ** 2n + lamda[34] ** 2n
        - lamda[33] ** 2n + lamda[32] ** 2n
        - lamda[31] ** 2n + lamda[30] ** 2n
        - lamda[29] ** 2n + lamda[28] ** 2n
        - lamda[27] ** 2n + lamda[26] ** 2n
        - lamda[25] ** 2n + lamda[24] ** 2n
        - lamda[23] ** 2n + lamda[22] ** 2n
        - lamda[21] ** 2n + lamda[20] ** 2n
        - lamda[19] ** 2n + lamda[18] ** 2n
        - lamda[17] ** 2n + lamda[16] ** 2n
        - lamda[15] ** 2n + lamda[14] ** 2n
        - lamda[13] ** 2n + lamda[12] ** 2n
        - lamda[11] ** 2n + lamda[10] ** 2n
        - lamda[9] ** 2n + lamda[8] ** 2n
        - lamda[7] ** 2n + lamda[6] ** 2n
        - lamda[5] ** 2n + lamda[4] ** 2n
        - lamda[3] ** 2n + lamda[2] ** 2n
        - lamda[1] ** 2n + lamda[0] ** 2n

    ) % curve.p




//A[32]==14395343951824768068697530622955491463014316094598412425681319793562960833786n->113927031465679842610249335527376739671849373341369257908414161226021508246331n

console.log("\n", 'a0x', a0x % curve.p, "\n", a0x.toString(16));

console.log("\n", 'i43', i43, i43.toString(16));

