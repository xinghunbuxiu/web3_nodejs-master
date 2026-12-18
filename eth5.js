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

var var14 = []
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
        var14.push(secretIndex)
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
    { 'index': 56, 'value': 52656145834284579659665521900752912294399280522272281190387941377n },
    { 'index': 57, 'value': 52656145834284579659665521900752912294399280522272281190387941378n },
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


function mulPointDouble1(p, num) {
    console.log('p', p, 'num', num)
    let n = p * 2n ** BigInt(num)
    return n
}
// 输出pns1到pns254和R1到R254
// const largeNumber = curve.n/2n;
//6582018229284824168619876730229402019906363209376815142525467942n
//748288838313422294120286634350736906061043010751838n
const largeNumber = 6582018229284824168619876730229402019906363209376815142525467942n;


// const largeNumber = 70946686282995365572123037830522269027854764370260456936938616165544065832575n;

// const largeNumber = 8065704410341296076253802065198473090715056556548513178420150344n;
// const largeNumber = 916964428408993635031697756994443931343432331749286n;
// const largeNumber = 11851487462198253861131882n;
// const largeNumber = 104246786169027658960623939150814741350n;
// const largeNumber = 379247598790344123556220248n
// const largeNumber = 43115460219990n

var ss = multiplyPositive(largeNumber)
console.log('ss', ss)
var num = 42
// 动态管理pns和R变量
const MAX_LEVEL = 254n;
var pns = [];
var R = [];

// 初始化pns数组和R数组
for (let i = 0; i < MAX_LEVEL; i++) {
    pns[i] = [];
    R[i] = 0n;
}

for (var i = num; i >= 0; i--) { 
     let var140 = np[var14[i]].value 
     let currentPn = mulPointDouble1(var140, num - i) 
     
     // 计算Pn1到Pn254并更新R数组
     for (let level = 0; level < MAX_LEVEL; level++) {
         pns[level].push(currentPn);
         R[level] = R[level] + currentPn;
         // 计算下一级的Pn值
         currentPn = currentPn % 2n == 0 ? currentPn / 2n : (currentPn - 1n) / 2n;
     }
 }


for (let level = 0n; level < 44n; level++) {
    if (level == 43n) {
       console.log('-----');
    }
    const levelNum = level + 1n;
    // console.log(`pns${levelNum}\n`, pns[level].join(',\n'));
    console.log(`\n--R${levelNum}=`, R[level]);
    console.log(`\n--R${levelNum}=`, R[level] - (largeNumber / (2n ** level)));
    console.log(`\n--OR=`, R[level]*(2n**level)-largeNumber);
    console.log(`\n--OR=`, 8796093022207n-(R[level]*(2n**level)-largeNumber));
}

console.log('R', R) //8796093022207n

// (6928836033125135778860003237073473090715056556548513178420150343n+0.9298978528967154)*8796093022208

//所有的 都是  6582018229284824168619876730229402019906363209376815142525467942n *8796093022208n+  7998975713439n


