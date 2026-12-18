const {points} = require('./points.js')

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
    console.log('lastPoint===', R.x.toString(16), '-----', R.y.toString(16));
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
    // console.log('lambda', lambda)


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


function mulPointDouble(P, num) {
    var result = P;
    for (var i = 1; i < num; i++) {
        result = pointDouble(result)
    }
    return result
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
    40]
 const varError14 = [
    5,11,26,9,15,20,
    11,50,11,52,1,28,
    44,45,24,57,29,9,
    44,2,7,48,9,50,
    8,19,9,3,9,22,
    23,19,31,17,46,39,
    60,63,63,24,3,32,
    2]   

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


function calculate8A() {
    console.log('A', A.x.toString(16), A.y.toString(16));
    const A1 = pointDouble(A);
    console.log('A2', A1.x.toString(16), A1.y.toString(16))
    const A4 = pointDouble(A1);
    console.log('A4', A4.x.toString(16), A4.y.toString(16))
    const A8 = pointDouble(A4);
    console.log('A8', A8.x.toString(16), A8.y.toString(16))
    const A16 = pointDouble(A8);
    console.log('A16', A16.x.toString(16), A16.y.toString(16))
    const A32 = pointDouble(A16);
    console.log('A32', A32.x.toString(16), A32.y.toString(16))

    console.log('\n')
    //16A=R-X4-2X3-4X2-8X1
    var lastPoint = R
    var num = 6
    //求A 的过程
    console.log('求A 的过程-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    for (var i = 1; i <= num; i++) {
        let var140 = lookTables[var14[num - i]]
        const Pn = mulPointDouble(var140, i)
        console.log('Pn', Pn)
        lastPoint = pointMinus(lastPoint, Pn)
        console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
    }
    console.log('\n')

    // const _6A = pointAdd(curve.infinity, mulPointDouble(A, 6))
    // console.log('_6A', _6A.x.toString(16), _6A.y.toString(16))
    // const _5B = pointAdd(_6A, mulPointDouble(B, 5))
    // console.log('_5B', _5B.x.toString(16), _5B.y.toString(16))
    // const _4C = pointAdd(_5B, mulPointDouble(C, 4))
    // console.log('_4C', _4C.x.toString(16), _4C.y.toString(16))
    // const _3D = pointAdd(_4C, mulPointDouble(D, 3))
    // console.log('_3D', _3D.x.toString(16), _3D.y.toString(16))
    // const _2E = pointAdd(_3D, mulPointDouble(E, 2))
    // console.log('_2E', _2E.x.toString(16), _2E.y.toString(16))
    // const _F = pointAdd(_2E, F)
    // console.log('_F', _F.x.toString(16), _F.y.toString(16), '\n')

    // console.log('A32000', A32.x.toString(16), A32.y.toString(16))
    // console.log('_F', _F.x.toString(16), _F.y.toString(16))
    // var _6A1 = pointMinus(_F, A32)
    // console.log('_6A1', _6A1.x.toString(16), _6A1.y.toString(16))

    // const _5B1 = mulPointDouble(B, 5)
    // console.log('_5B1', _5B1.x.toString(16), _5B1.y.toString(16))
    // const _4C1 = mulPointDouble(C, 4)
    // console.log('_4C1', _4C1.x.toString(16), _4C1.y.toString(16))
    // const _3D1 = mulPointDouble(D, 3)
    // console.log('_3D1', _3D1.x.toString(16), _3D1.y.toString(16))
    // const _2E1 = mulPointDouble(E, 2)
    // console.log('_2E1', _2E1.x.toString(16), _2E1.y.toString(16))
    // const _1F1 = F
    // console.log('_1F1', _1F1.x.toString(16), _1F1.y.toString(16), "\n")

    // const L_4C1 = pointAdd(_5B1, _4C1)
    // console.log('L_4C1', L_4C1.x.toString(16), L_4C1.y.toString(16))
    // const L_3D1 = pointAdd(L_4C1, _3D1)
    // console.log('L_3D1', L_3D1.x.toString(16), L_3D1.y.toString(16))
    // const L_2E1 = pointAdd(L_3D1, _2E1)
    // console.log('L_2E1', L_2E1.x.toString(16), L_2E1.y.toString(16))
    // const L_F1 = pointAdd(L_2E1, _1F1)
    // console.log('L_F1', L_F1.x.toString(16), L_F1.y.toString(16))


    //A6=R-5B-4C-3D-2E-1F
    //(5B+4C+3D+2E+1F)=R-6A

    //(A+B+C+D+E+F)


    // const fs = require('fs');
    // const outputFile = './point_calculations.log';

    // function recursivePointMinus(point, depth, maxDepth, var14) {
    //     if (depth >= maxDepth) {
    //         return;
    //     }

    //     for (let i = 0; i < 6; i++) {
    //         const result = lookTables[var14[i]];
    //         const pM = pointMinus(point, result);
    //         const log = `pM depth=${depth}=== ${pM.x.toString(16)} ${pM.y.toString(16)}\n`;
    //         fs.appendFileSync(outputFile, log);

    //         recursivePointMinus(pM, depth + 1, maxDepth, var14);
    //     }
    // }

    // // 清空或创建日志文件
    // fs.writeFileSync(outputFile, '');

    // // 调用递归函数，初始深度0，最大深度2
    // recursivePointMinus(L_F1, 0, 4, var14);

    //    var _5B1= pointMinus(_6A1,  mulPointDouble(E, 2))
    //    console.log('_5B1', _5B1.x.toString(16), _5B1.y.toString(16))
    //    var _4C1= pointMinus(_5B1, mulPointDouble(D, 3))
    //    console.log('_4C1', _4C1.x.toString(16), _4C1.y.toString(16))
    //    var _3D1= pointMinus(_4C1,  mulPointDouble(C, 4))
    //    console.log('_3D1', _3D1.x.toString(16), _3D1.y.toString(16))
    //    var _2E1= pointMinus(_3D1,  mulPointDouble(B, 5))
    //    console.log('_2E1', _2E1.x.toString(16), _2E1.y.toString(16))
    //    var _F1= pointMinus(_2E1, F)
    //    console.log('_F1', _F1.x.toString(16), _F1.y.toString(16))
}

// calculate8A()
// const publicKeyPoint = multiplyPositive(BigInt('0xc9120011748bc0fefc3005d31ed559be289b209ccc8a38ec540247706e49167e'))

// const publicKey = '04' + publicKeyPoint.x.toString(16) + publicKeyPoint.y.toString(16)
// console.log('publicKey', publicKey)

var publicKey1 = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }
// console.log('\n')
// var c9LaseP = { x: BigInt('0xb63f8cc29da413b3afb4ff7e2d1e1855af20e6b5bcde1e2168ab3a8685347cb4'), y: BigInt('0xb711f984e2ca0122c06b5109715f281aac3cdf3c536d9c6d81f0d10401a8d6c') }

var lastP = pointMinus(publicKey1, offset)
console.log('lastP', lastP.x.toString(16), lastP.y.toString(16))

// var compare2p = pointMinus(lastP, c9LaseP)
// console.log('compare2p', compare2p.x.toString(16), compare2p.y.toString(16))

// var pp = { x: BigInt('0xdaf4e2306e613bfc49017e339736a630f5c66ae27ca8bdd23125bb78be339e06'), y: BigInt('0xa0add9790c8caf326e9ccbb51c26fe1d3cb4b052f97e537e19f101269cb929b0') }

// var num = 43
// console.log('求A 的过程-R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// for (var i = 1; i <= num; i++) {
//     let var140 = lookTables[var14[num - i]]
//     const Pn = mulPointDouble(var140, i)
//     console.log('Pn', Pn)
//     lastPoint = pointMinus(lastPoint, Pn)
//     console.log('\ni=', i, '\n--R=', { x: lastPoint.x.toString(16), y: lastPoint.y.toString(16) })
// }
// console.log('\n')

// var pp1 = { x: BigInt('0xc247cc102b5f8752cbccdbf172ee62becce3dbc8853c6603e7e062949681e97e'), y: BigInt('0x4ad6169ce631034f033b02149f650e9cd7159919dedf8e539fe39b9b3dc340bf') }

