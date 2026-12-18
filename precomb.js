const lookTables = []

const curve = {
    infinity: { x: 0n, y: 0n },
    a: 0n,
    b: 7n,
    p: BigInt('0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F'),
    G: {
        x: BigInt('0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798'),
        y: BigInt('0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8'),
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
        // console.log('R===', R.x.toString(16), R.y.toString(16));
    }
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

function timesPow2(p, e) {
    if (e < 0) {
        throw new IllegalArgumentException("'e' cannot be negative");
    }
    var r = mulPointDouble(p, 43)
    console.log('r', r)
    while (--e >= 0) {
        p = pointDouble(p);
    }
    return p;
}

function mulPointDouble(P, num) {
    var result = P;
    var np = 0n
    for (var i = 0n; i < num; i++) {
        result = pointDouble(result);
    }
     np += 2n ** BigInt(num)
    console.log('np', np)
    return result
}
// var table0 = { x: BigInt('0xb4d44eb7fda21de578236a3884d2f68e5a6e7ab203c986ef6eb243b2f6cea869'), y: BigInt('0x2e6c9b75248d19f18998562ee42d8ab4366b849fd58e1325ce6049237241aa9f') }
var table0 = curve.G

var logStr = []
const fs = require('fs');
const outputFile = './point_precomb.log';
var bits = getCombSize();
var minWidth = bits > 250 ? 6 : 5;
var n = 1 << minWidth;  //64
var d = (bits + minWidth - 1) / minWidth;  //43
var pow2Table = []
pow2Table[0] = table0;
for (var i = 1; i < minWidth; ++i) {
    pow2Table[i] = timesPow2(pow2Table[i - 1], d);
    logStr.push('pow2Table[' + i + '] = timesPow2(pow2Table[' + (i - 1) + '], ' + d + ');')
}
pow2Table[minWidth] = pointMinus(pow2Table[0], pow2Table[1]);
var lookupTable = [];
lookupTable[0] = pow2Table[0];
for (var i = 0; i < pow2Table.length; i++) {
    console.log('pow2Table', pow2Table[i].x.toString(16), pow2Table[i].y.toString(16))
}

for (var bit = minWidth - 1; bit >= 0; --bit) {
    var pow2 = pow2Table[bit];

    var step = 1 << bit;
    for (var i = step; i < n; i += (step << 1)) {
        lookupTable[i] = pointAdd(lookupTable[i - step], pow2);
        logStr.push('lookupTable[' + i + '] = pointAdd(lookupTable[' + (i - step) + '], pow2Table[' + bit + ']);')
    }
}

// table0 = { x: BigInt('0xb4d44eb7fda21de578236a3884d2f68e5a6e7ab203c986ef6eb243b2f6cea869'), y: BigInt('0x2e6c9b75248d19f18998562ee42d8ab4366b849fd58e1325ce6049237241aa9f') }

// var table0= lookupTable[0]
//这里个nG 是 指数级的倍数 不是单数的n+n 这种
//52656145834278593348959013841835216159447547700274555627155488768n  P
var pow2Table5 = mulPointDouble(table0, 215)//pow2Table[5]
//52656145834278593348959013841835216159447547700274555627155488768n+1n  
var table32 = pointAdd(table0, pow2Table5)
//5986310706507378352962293074805895248510699696029696n
var pow2Table4 = mulPointDouble(table0, 172)//pow2Table[4]
var table16 = pointAdd(table0, pow2Table4)
var table48 = pointAdd(table32, pow2Table4)
//680564733841876926926749214863536422912n
var pow2Table3 = mulPointDouble(table0, 129)//pow2Table[3]
var table8 = pointAdd(table0, pow2Table3)
var table24 = pointAdd(table16, pow2Table3)
var table40 = pointAdd(table32, pow2Table3)
var table56 = pointAdd(table48, pow2Table3)
//77371252455336267181195264n
var pow2Table2 = mulPointDouble(table0, 86)//pow2Table[2]
var table4 = pointAdd(table0, pow2Table2)
var table12 = pointAdd(table8, pow2Table2);
var table20 = pointAdd(table16, pow2Table2);
var table28 = pointAdd(table24, pow2Table2);
var table36 = pointAdd(table32, pow2Table2);
var table44 = pointAdd(table40, pow2Table2);
var table52 = pointAdd(table48, pow2Table2);
var table60 = pointAdd(table56, pow2Table2);
//43G  8796093022208n
var pow2Table1 = mulPointDouble(table0, 43)//pow2Table[1]
var table2 = pointAdd(table0, pow2Table1)
var table6 = pointAdd(table4, pow2Table1)
var table10 = pointAdd(table8, pow2Table1)
var table14 = pointAdd(table12, pow2Table1)
var table18 = pointAdd(table16, pow2Table1)
var table22 = pointAdd(table20, pow2Table1)
var table26 = pointAdd(table24, pow2Table1)
var table30 = pointAdd(table28, pow2Table1)
var table34 = pointAdd(table32, pow2Table1)
var table38 = pointAdd(table36, pow2Table1)
var table42 = pointAdd(table40, pow2Table1)
var table46 = pointAdd(table44, pow2Table1)
//215G +172G+ G+43G
var table50 = pointAdd(table48, pow2Table1)
var table54 = pointAdd(table52, pow2Table1)
var table58 = pointAdd(table56, pow2Table1)
var table62 = pointAdd(table60, pow2Table1)

var pow2Table0 =pow2Table[0]//pow2Table[0]
var table1=  pointAdd(table0, pow2Table0)
var table3=  pointAdd(table2, pow2Table0)
var table5=  pointAdd(table4, pow2Table0)
var table7=  pointAdd(table6, pow2Table0)
var table9=  pointAdd(table8, pow2Table0)
var table11=  pointAdd(table10, pow2Table0)
var table13=  pointAdd(table12, pow2Table0)
var table15=  pointAdd(table14, pow2Table0)
var table17=  pointAdd(table16, pow2Table0)
var table19=  pointAdd(table18, pow2Table0)
var table21=  pointAdd(table20, pow2Table0)
var table23=  pointAdd(table22, pow2Table0)
var table25=  pointAdd(table24, pow2Table0)
var table27=  pointAdd(table26, pow2Table0)
var table29=  pointAdd(table28, pow2Table0)
var table31=  pointAdd(table30, pow2Table0)
var table33=  pointAdd(table32, pow2Table0)
var table35=  pointAdd(table34, pow2Table0)
var table37=  pointAdd(table36, pow2Table0)
var table39=  pointAdd(table38, pow2Table0)
var table41= pointAdd(table40,pow2Table0)
var table43= pointAdd(table42,pow2Table0)
var table45= pointAdd(table44,pow2Table0)
var table47= pointAdd(table46,pow2Table0)
var table49= pointAdd(table48,pow2Table0)
// 215G +172G+43G+G+G==  387+43==432
var table51= pointAdd(table50,pow2Table0)
var table53= pointAdd(table52,pow2Table0)
var table55= pointAdd(table54,pow2Table0)
var table57= pointAdd(table56,pow2Table0)
var table59= pointAdd(table58,pow2Table0)
var table61= pointAdd(table60,pow2Table0)
var table63= pointAdd(table62,pow2Table0)

for(let i=0; i<=63; i++) {
  console.log(`table${i}`, eval(`table${i}`).x.toString(16), eval(`table${i}`).y.toString(16));
}

let Pn = table0
console.log('Pn.x', Pn.x.toString(16), 'Pn.y', Pn.y.toString(16))
pn=mulPointDouble(Pn,43n)
console.log('Pn.x', pn.x.toString(16), 'Pn.y', pn.y.toString(16))


