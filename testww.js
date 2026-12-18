// 1. Secp256k1曲线参数及标准生成元G（固定值，椭圆曲线的"基准点"，等价于1）
const p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const a = 0n;
const b = 7n;
const n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;


// 2. 椭圆曲线点类
class ECPoint {
    constructor(x, y, isInfinity = false) {
        this.x = x;
        this.y = y;
        this.isInfinity = isInfinity;
    }

    // 点的逆元
    negate() {
        if (this.isInfinity) return this;
        return new ECPoint(this.x, mod(-this.y, p));
    }

    // 检查点是否在曲线上
    isOnCurve() {
        if (this.isInfinity) return true;
        const ySq = mod(this.y * this.y, p);
        const xCube = mod(this.x * this.x * this.x + a * this.x + b, p);
        return ySq === xCube;
    }

    // 判断两点是否相等
    equals(other) {
        if (this.isInfinity && other.isInfinity) return true;
        if (this.isInfinity || other.isInfinity) return false;
        return this.x === other.x && this.y === other.y;
    }
}

// 3. 基础数学工具函数（纯原生实现）
// 模运算（确保结果非负）
function mod(x, m) {
    return (x % m + m) % m;
}

// 模逆元（费马小定理：a^(p-2) mod p，p为素数）
function modInverse(a, p) {
    let result = 1n;
    let exp = p - 2n;
    a = mod(a, p);
    while (exp > 0n) {
        if (exp % 2n === 1n) {
            result = mod(result * a, p);
        }
        a = mod(a * a, p);
        exp = exp >> 1n; // 右移等价于除2
    }
    return result;
}

// 纯原生简单哈希函数（替代crypto模块，将字符串转为bigint）
function simpleHash(str) {
    let hash = 0n;
    for (let i = 0; i < str.length; i++) {
        // 简单混合ASCII码值（实际场景需用标准哈希，此处仅为演示）
        hash = mod(hash * 31n + BigInt(str.charCodeAt(i)), n);
    }
    return hash;
}

// 4. 椭圆曲线运算（纯原生实现）
// 点加法：P + Q
function pointAdd(P, Q) {
    if (P.isInfinity) return Q;
    if (Q.isInfinity) return P;
    // P + (-P) = 无穷远点
    if (P.x === Q.x && P.y === mod(-Q.y, p)) {
        return new ECPoint(null, null, true);
    }

    let slope;
    if (P.x !== Q.x || P.y !== Q.y) {
        // 不同点：斜率 = (y2 - y1)/(x2 - x1) mod p
        const dy = mod(Q.y - P.y, p);
        const dx = mod(Q.x - P.x, p);
        const dxInv = modInverse(dx, p);
        slope = mod(dy * dxInv, p);
    } else {
        // 同点加倍：斜率 = (3x² + a)/(2y) mod p
        const xSq = mod(P.x * P.x, p);
        const numerator = mod(3n * xSq + a, p);
        const denominator = mod(2n * P.y, p);
        const denomInv = modInverse(denominator, p);
        slope = mod(numerator * denomInv, p);
    }

    // 计算新点坐标
    const x3 = mod(slope * slope - P.x - Q.x, p);
    const y3 = mod(slope * (P.x - x3) - P.y, p);
    return new ECPoint(x3, y3);
}

// 标量乘法：k×P（k个P相加）
function scalarMult(k, P) {
    if (!P.isOnCurve()) {
        throw new Error("点不在椭圆曲线上");
    }
    let result = new ECPoint(null, null, true); // 初始为无穷远点
    let current = P;
    k = mod(k, n); // 模曲线阶n

    while (k > 0n) {
        if (k % 2n === 1n) {
            result = pointAdd(result, current);
        }
        current = pointAdd(current, current); // 加倍
        k = k >> 1n; // 右移缩小k
    }
    return result;
}

// 5. 大数映射与还原流程
function mapAndRestore(N) {
    // 步骤1：将大数N转为字符串，通过哈希得到标量m（1 ≤ m < n）
    const Nstr = N.toString();
    let m = simpleHash(Nstr);
    m = mod(m, n - 1n) + 1n; // 确保m在有效范围


    // 步骤2：计算P = m×G（G的m倍点，由N映射得到）
    const P = scalarMult(m, G);
    console.log(`大数N映射的点P：(x=${P.x.toString()}, y=${P.y.toString()}...)`);
    // 步骤3：计算m的逆元m⁻¹（mod n）
    const mInv = modInverse(m, n);
    console.log(`m的逆元m⁻¹：${mInv.toString()}`, "m", m);
    // 步骤4：计算m⁻¹×P，结果应为G（回到基准点，等价于1n）
    const result = scalarMult(mInv, P);
    return result;
}
// 标准生成元G的坐标（椭圆曲线的"1"）
const G = new ECPoint(
    0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
    0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
);
// ---------------------- 执行测试 ----------------------
const N = 63576144223965622155785098299365835882366948161169356970966920249567096319703n;
const restoredPoint = mapAndRestore(N);

// 验证结果是否为生成元G（等价于1n）
console.log(`是否还原到G点（等价于1n）：${restoredPoint.equals(G) ? '是' : '否'}`);
//36762701205808310208542817545511704777087281376338554449823620840646545839497

// 68970988710582259104745214626195916237282148558446104163961839063038380538401 m 110109917357023496607972617186486088144438837416356377460206028567455402070079n
// 36762701205808310208542817545511704777087281376338554449823620840646545839497 m 110109917357023496607972617186486088144438837416356377460206028567455402070080n
// 86393042033763338777174022820704126256217228206289396040481996849477480828388 m 110109917357023496607972617186486088144438837416356377460206028567455402070078n
//35196655769834278919684185905792125214722103203860564494065020579193819635363n
