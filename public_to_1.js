/**
 * 椭圆曲线多点二等分计算
 * 生成7个点并计算其二等分点
 */

// secp256k1 曲线参数
const curveParams = {
    a: 0n,
    b: 7n,
    p: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn,
    n: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n
};

// 生成器点G
const G = {
    x: 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
    y: 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
};

/**
 * 扩展欧几里得算法求模逆
 */
function modInverse(a, m) {
    let [old_r, r] = [a, m];
    let [old_s, s] = [1n, 0n];

    while (r !== 0n) {
        const quotient = old_r / r;
        [old_r, r] = [r, old_r - quotient * r];
        [old_s, s] = [s, old_s - quotient * s];
    }

    return old_s < 0n ? old_s + m : old_s;
}

/**
 * 椭圆曲线点加法
 */
function pointAdd(a, p, P, Q) {
    if (!P || !Q) return P || Q;
    if (P.x === null) return Q;
    if (Q.x === null) return P;

    if (P.x === Q.x && P.y !== Q.y) {
        return { x: null, y: null };
    }

    let lambda;
    if (P.x !== Q.x || P.y !== Q.y) {
        const dx = mod(Q.x - P.x, p);
        const dy = mod(Q.y - P.y, p);
        lambda = mod(dy * modInverse(dx, p), p);
    } else {
        const numerator = mod(3n * P.x * P.x + a, p);
        const denominator = mod(2n * P.y, p);
        lambda = mod(numerator * modInverse(denominator, p), p);
    }

    const x3 = mod(lambda * lambda - P.x - Q.x, p);
    const y3 = mod(lambda * (P.x - x3) - P.y, p);

    return { x: x3, y: y3 };
}

/**
 * 椭圆曲线点倍乘
 */
function pointDouble(a, p, P) {
    return pointAdd(a, p, P, P);
}

/**
 * 椭圆曲线标量乘法
 */
function scalarMultiply(params, point, k) {
    let result = null;
    let current = point;
    var index = 0
    while (k > 0n) {
        // console.log('current==', current)
        // console.log('k==' + index++, k)
        if (k % 2n === 1n) {
            result = result ? pointAdd(params.a, params.p, result, current) : current;
            // console.log('result==', result)
        }
        current = pointDouble(params.a, params.p, current);
        k = k / 2n;
    }
    return result;
}

/**
 * 精确判断点P的二等分性质
 */
function checkHalvingProperty({ a, b, p, n }, P) {
    // 验证点是否在曲线上
    const lhs = mod(P.y * P.y, p);
    const rhs = mod(P.x * P.x * P.x + a * P.x + b, p);
    if (lhs !== rhs) return { valid: false, reason: "点不在曲线上" };

    // 计算2的模逆元
    const k = modInverse(2n, n);

    // 计算Q = kP
    const Q = scalarMultiply({ a, b, p }, P, k);

    // 验证2Q == P
    const twoQ = pointDouble(a, p, Q);
    const isValid = twoQ.x === P.x && twoQ.y === P.y;

    return {
        valid: isValid,
        halvingPoint: Q,
        parity: isValid ? (Q.y % 2n === 0n ? 'even' : 'odd') : null,
        originalYParity: P.y % 2n === 0n ? 'even' : 'odd'
    };
}
/**
 * 模运算
 */
function mod(num, p) {
    return ((num % p) + p) % p;
}

/**
 * 验证点是否在曲线上
 */
function isOnCurve({ a, b, p }, point) {
    if (point.x === null && point.y === null) return true;
    const lhs = mod(point.y * point.y, p);
    const rhs = mod(point.x * point.x * point.x + a * point.x + b, p);
    return lhs === rhs;
}

/**
 * 生成多个点并计算其二等分点
 */
function generateAndHalvePoints(P) {
    // 对每个点计算Q = P/2
    const k = modInverse(2n, curveParams.n);
    return scalarMultiply(curveParams, P, k);
}
// 打印结果
// var Q = scalarMultiply(curveParams, G, 62215945013350573267785886709322071970470616117905547411638242891951065174634n);
// console.log('=== 原始点 ===', Q);
var Q = scalarMultiply(curveParams, G, 53576144223965622155785098299365835882366948161169356970966920249567096319703n);
console.log('=== 原始点 ===', Q);
var nHalf = scalarMultiply(curveParams, G, 57896044618658097711785492504343953926418782139537452191302581570759080747169n);
console.log('=== n/2 点 ===', nHalf);

// Q=pointDouble(curveParams.a, curveParams.p, Q)
// var Q = { x: BigInt('0xe6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24'), y: BigInt('0x131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140') }

var LQ = Q

const fs = require('fs');

var qs = []
// 生成7个点并计算二等分点
for (let i = 0; i < 5; i++) {
    let preQ = Q
    const result = checkHalvingProperty(curveParams, Q);
    Q = result.halvingPoint
    qs.push(Q)
    console.log('=== 原始点 ===', preQ);
    console.log(`Q${i + 1} = P${i + 1}/2:`);
    console.log('x:', Q.x, Q.x.toString(16));
    console.log('y:', Q.y, Q.y.toString(16));
    console.log('在曲线上:', isOnCurve(curveParams, Q) ? '是' : '否');
    console.log('\n=== 二等分点 ===');
    console.log('二等分性质:', result.parity);
    // 验证2Q == P
    const twoQ = pointDouble(curveParams.a, curveParams.p, Q);
    const isValid = twoQ.x === preQ.x && twoQ.y === preQ.y;
    console.log('验证2Q == P:', isValid ? '成功' : '失败');
    console.log('---');
}





