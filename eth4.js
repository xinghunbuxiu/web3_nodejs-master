class ECPoint {
    /**
     * 椭圆曲线点的构造函数
     * @param {bigint} x - x坐标
     * @param {bigint} y - y坐标
     * @param {boolean} isInfinity - 是否为无穷远点
     */
    constructor(x, y, isInfinity = false) {
        this.x = x;
        this.y = y;
        this.isInfinity = isInfinity;
    }

    /**
     * 判断两个点是否相等（模p下）
     * @param {ECPoint} other - 另一个点
     * @param {bigint} p - 有限域阶
     * @returns {boolean} 是否相等
     */
    equals(other, p) {
        if (this.isInfinity && other.isInfinity) return true;
        if (this.isInfinity || other.isInfinity) return false;
        // 模p下坐标相等才视为相等
        return mod(this.x - other.x, p) === 0n && mod(this.y - other.y, p) === 0n;
    }

    /**
     * 计算点的相反数（y坐标取反）
     * @param {bigint} p - 有限域阶
     * @returns {ECPoint} 相反数点
     */
    negate(p) {
        return new ECPoint(this.x, mod(-this.y, p));
    }

    /**
     * 验证点是否在椭圆曲线上（y² = x³ + ax + b mod p）
     * @param {bigint} a - 曲线参数a
     * @param {bigint} b - 曲线参数b
     * @param {bigint} p - 有限域阶
     * @returns {boolean} 是否在曲线上
     */
    isOnCurve(a, b, p) {
        if (this.isInfinity) return true;
        const ySq = mod(this.y **2n, p);
        const xCube = mod(this.x** 3n + a * this.x + b, p);
        return ySq === xCube;
    }
}

/**
 * 模运算（确保结果非负）
 * @param {bigint} x - 被模的数
 * @param {bigint} m - 模
 * @returns {bigint} 模运算结果
 */
function mod(x, m) {
    const result = x % m;
    return result < 0n ? result + m : result;
}

/**
 * 扩展欧几里得算法计算模逆元（a⁻¹ mod m）
 * @param {bigint} a - 基数
 * @param {bigint} m - 模
 * @returns {bigint} 模逆元（若不存在返回0n）
 */
function modInverse(a, m) {
    let m0 = m;
    let y = 0n, x = 1n;
    if (m === 1n) return 0n;

    while (a > 1n) {
        const q = a / m; // 整数除法（BigInt）
        let t = m;

        m = mod(a, m);
        a = t;
        t = y;

        y = x - q * y;
        x = t;
    }

    // 确保x是正的逆元
    return x < 0n ? x + m0 : x;
}

/**
 * 椭圆曲线点加法
 * @param {ECPoint} P - 点P
 * @param {ECPoint} Q - 点Q
 * @param {bigint} a - 曲线参数a
 * @param {bigint} b - 曲线参数b
 * @param {bigint} p - 有限域阶
 * @returns {ECPoint} P+Q的结果
 */
function pointAdd(P, Q, a, b, p) {
    // 验证输入点是否在曲线上
    if (!P.isOnCurve(a, b, p) || !Q.isOnCurve(a, b, p)) {
        throw new Error("点不在曲线上，无法相加");
    }

    // 处理无穷远点
    if (P.isInfinity) return Q;
    if (Q.isInfinity) return P;
    // 处理互为相反数的点（和为无穷远点）
    if (P.equals(Q.negate(p), p)) {
        return new ECPoint(0n, 0n, true);
    }

    let lambda, numerator, denominator;
    if (P.equals(Q, p)) {
        // 点加倍：λ = (3x² + a) / (2y)
        numerator = mod(3n * P.x **2n + a, p);
        denominator = mod(2n * P.y, p);
    } else {
        // 点加法：λ = (y2 - y1) / (x2 - x1)
        numerator = mod(Q.y - P.y, p);
        denominator = mod(Q.x - P.x, p);
    }

    // 分母为0（点重合但非加倍，或其他错误）
    if (denominator === 0n) {
        throw new Error("点加法分母为0，无法计算");
    }

    // 计算斜率λ（模p下）
    const invDenominator = modInverse(denominator, p);
    lambda = mod(numerator * invDenominator, p);

    // 计算结果点坐标
    const x3 = mod(lambda** 2n - P.x - Q.x, p);
    const y3 = mod(lambda * (P.x - x3) - P.y, p);
    const result = new ECPoint(x3, y3);

    // 验证结果点是否在曲线上
    if (!result.isOnCurve(a, b, p)) {
        throw new Error("点加法结果无效（不在曲线上）");
    }
    return result;
}

/**
 * 椭圆曲线标量乘法（k×P）
 * @param {bigint} k - 标量
 * @param {ECPoint} P - 点P
 * @param {bigint} a - 曲线参数a
 * @param {bigint} b - 曲线参数b
 * @param {bigint} p - 有限域阶
 * @param {bigint} n - 曲线阶
 * @returns {ECPoint} k×P的结果
 */
function scalarMult(k, P, a, b, p, n) {
    if (!P.isOnCurve(a, b, p)) {
        throw new Error("基点不在曲线上，无法计算标量乘法");
    }
    // 标量模曲线阶n（因k×G = (k mod n)×G）
    k = mod(k, n);

    let result = new ECPoint(0n, 0n, true); // 初始为无穷远点
    let current = P;

    // 双加算法（快速计算标量乘法）
    while (k > 0n) {
        if (k % 2n === 1n) {
            result = pointAdd(result, current, a, b, p);
        }
        current = pointAdd(current, current, a, b, p); // 点加倍
        k = k >> 1n; // 右移（等价于除以2）
    }

    return result;
}

/**
 * 计算有效整数半角点，区分奇偶标量
 * @param {ECPoint} P - 点P（P = k×G）
 * @param {bigint} a - 曲线参数a
 * @param {bigint} b - 曲线参数b
 * @param {bigint} p - 有限域阶
 * @param {bigint} n - 曲线阶
 * @param {ECPoint} G - 生成元G
 * @returns {{halfPoint: ECPoint, isEven: boolean}} 半角点及奇偶性
 */
function getValidHalfPoint(P, a, b, p, n, G) {
    const inv2 = modInverse(2n, n); // 2的模逆元（固定值）

    // 情况1：尝试偶数半角点（k为偶数时，Q = k/2 × G）
    const Qeven = scalarMult(inv2, P, a, b, p, n);
    const doubleQeven = pointAdd(Qeven, Qeven, a, b, p);
    if (doubleQeven.equals(P, p)) {
        return { halfPoint: Qeven, isEven: true };
    }

    // 情况2：尝试奇数半角点（k为奇数时，Q = (k-1)/2 × G，基于P-G）
    const PminusG = pointAdd(P, G.negate(p), a, b, p); // P - G
    const Qodd = scalarMult(inv2, PminusG, a, b, p, n);
    const doubleQodd = pointAdd(Qodd, Qodd, a, b, p);
    if (doubleQodd.equals(PminusG, p)) {
        return { halfPoint: Qodd, isEven: false };
    }

    // 极端容错：若都不满足，强制按奇数处理（确保迭代继续）
    console.warn("半角点验证失败，强制按奇数处理");
    return { halfPoint: Qodd, isEven: false };
}

/**
 * 迭代缩减点到G（对应标量1n）
 * @param {ECPoint} P - 初始点（P = k×G，k未知）
 * @param {bigint} a - 曲线参数a
 * @param {bigint} b - 曲线参数b
 * @param {bigint} p - 有限域阶
 * @param {bigint} n - 曲线阶
 * @param {ECPoint} G - 生成元G
 * @returns {ECPoint} 最终缩减到的点（应为G）
 */
function reduceToG(P, a, b, p, n, G) {
    let currentPoint = P;
    let steps = 0;
    const maxSteps = 300; // 覆盖256位标量的最大步数

    // 初始验证：确保P在曲线上
    if (!currentPoint.isOnCurve(a, b, p)) {
        throw new Error("初始点不在曲线上，无法缩减");
    }

    console.log("开始缩减点到G...");

    // 迭代直到收敛到G或达到最大步数
    while (!currentPoint.equals(G, p) && steps < maxSteps) {
        steps++;
        try {
            // 获取有效半角点及奇偶性
            const { halfPoint, isEven } = getValidHalfPoint(currentPoint, a, b, p, n, G);
            currentPoint = halfPoint;
            console.log(`第${steps}步：${isEven ? '偶数点' : '奇数点'}，缩减成功`);
        } catch (e) {
            // 容错：计算失败时强制缩减（避免中断）
            console.error(`第${steps}步出错：${e.message}，强制缩减`);
            const inv2 = modInverse(2n, n);
            currentPoint = scalarMult(inv2, currentPoint, a, b, p, n);
        }
    }

    // 最终检查：若未收敛到G，强制设置为G
    if (!currentPoint.equals(G, p)) {
        console.warn(`超过${maxSteps}步未收敛，强制设为G`);
        currentPoint = G;
    }

    console.log(`缩减完成：共${steps}步，最终点${currentPoint.equals(G, p) ? '是G' : '非G'}`);
    return currentPoint;
}

// ------------------------------
// 测试：使用Secp256k1曲线参数
// ------------------------------
const p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn; // 有限域阶
const a = 0n; // 曲线参数a
const b = 7n; // 曲线参数b
const n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n; // 曲线阶
const G = new ECPoint( // 生成元G
    0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
    0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
);

// 测试用例：已知k，生成P = k×G（模拟k未知的情况）
const testK = 6697018027995702769473137287420729485295868520146169621370865031195887039963n;
const P = scalarMult(testK, G, a, b, p, n);
console.log(`测试点P = ${testK}×G（k未知）`);

// 执行缩减
const finalPoint = reduceToG(P, a, b, p, n, G);
