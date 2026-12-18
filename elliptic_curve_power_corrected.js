// 椭圆曲线参数设置 (secp256k1)
const curve = {
     infinity: { x: 0n, y: 0n },
    p: 115792089237316195423570985008687907853269984665640564039457584007908834671663n, // 素数模
    a: 0n, // 曲线参数
    b: 7n, // 曲线参数
    G: {
        x: 55066263022277343669578718895168534326250603453777594175500187360389116729240n,
        y: 32670510020758816978083085130507043184471273380659243275938904335757337482424n
    }, // 基点
    n: 115792089237316195423570985008687907852837564279074904382605163141518161494337n  // 阶
};

// 快速幂取模函数
function powerMod(base, exponent, mod) {
    let result = 1n;
    base = base % mod;
    
    while (exponent > 0n) {
        if (exponent % 2n === 1n) {
            result = (result * base) % mod;
        }
        base = (base * base) % mod;
        exponent = exponent / 2n;
    }
    
    return result;
}

// 模逆元计算（扩展欧几里得算法）
function modInverse(a, m) {
    let [old_r, r] = [a, m];
    let [old_s, s] = [1n, 0n];
    let [old_t, t] = [0n, 1n];
    
    while (r !== 0n) {
        const quotient = old_r / r;
        [old_r, r] = [r, old_r - quotient * r];
        [old_s, s] = [s, old_s - quotient * s];
        [old_t, t] = [t, old_t - quotient * t];
    }
    
    // 确保结果为正数
    return old_s < 0n ? old_s + m : old_s;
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

    const lambda = (dy * modInverse(dx, curve.p)) % curve.p;

    const xR = (lambda ** 2n - P.x - Q.x) % curve.p;
    let yR = (lambda * (P.x - xR) - P.y) % curve.p;
    
    // 确保 yR 为正数
    if (yR < 0n) yR += curve.p;

    return { x: xR, y: yR }; // 返回新点
}

// 点加倍函数
function pointDouble(P) {
    // 检查是否为无穷远点
    if (P.x === 0n && P.y === 0n) return P;

    // 计算点倍所需的斜率
    const twoY = 2n * P.y;
    const threeX2 = 3n * (P.x ** 2n);
    const lambda = (threeX2 * modInverse(twoY, curve.p)) % curve.p;
    
    // 计算新的 x 坐标
    const xR = (lambda ** 2n - 2n * P.x) % curve.p;
    // 计算新的 y 坐标
    let yR = (lambda * (P.x - xR) - P.y) % curve.p;
    
    // 确保 y 坐标是非负的
    if (yR < 0n) yR += curve.p;
    
    return { x: xR, y: yR };
}

/**
 * 椭圆曲线标量乘法 - 正确实现
 */
function scalarMultiply(point, k) {
    // 处理基点 G 是无穷远点的情况
    if (point.x === 0n && point.y === 0n) return curve.infinity;
    
    let result = curve.infinity;
    let current = point;
    let remainingK = k;
    
    while (remainingK > 0n) {
        if (remainingK % 2n === 1n) {
            result = pointAdd(result, current);
        }
        current = pointDouble(current);
        remainingK = remainingK / 2n;
    }
    
    return result;
}

/**
 * 修复版：正确的混合幂模和椭圆曲线标量乘法函数
 * 
 * 现在确保：
 * 1. numericResult = base^exponent mod mod
 * 2. pointResult = numericResult * G
 * 这样两个结果就有了数学上的对应关系
 */
function hybridPowerMod(base, exponent, mod) {
    // 1. 先计算传统模幂运算结果
    let numResult = 1n;
    let numBase = base % mod;
    let remainingExponent = exponent;
    
    while (remainingExponent > 0n) {
        if (remainingExponent % 2n === 1n) {
            numResult = (numResult * numBase) % mod;
        }
        numBase = (numBase * numBase) % mod;
        remainingExponent = remainingExponent / 2n;
    }
    
    // 2. 然后使用数值结果计算对应的椭圆曲线点
    // 这里 pointResult = numericResult * G
    let pointResult = scalarMultiply(curve.G, numResult);
    
    // 返回两种运算的结果，现在它们有对应关系了
    return {
        numericResult: numResult,
        pointResult: pointResult
    };
}

// 测试函数
function testHybridPowerMod() {
    // 大数值测试
    const largeBase = 27891084515037199222384898294432194751820575340728653243052445971405666776228n;
    let smallExponent = curve.n - 2n;
    
    console.log(`计算大数值 ${largeBase} 的 ${smallExponent} 次幂...`);
    const largeResult = hybridPowerMod(largeBase, smallExponent, curve.n);
    console.log("大数值结果:", largeResult.numericResult);
    console.log("对应的椭圆曲线点结果:", largeResult.pointResult);
    
    // 验证对应关系是否正确
    console.log("\n=== 验证对应关系 ===");
    const directPointResult = scalarMultiply(curve.G, largeResult.numericResult);
    console.log("直接计算的点结果是否与混合计算的点结果相同:", 
               directPointResult.x === largeResult.pointResult.x && 
               directPointResult.y === largeResult.pointResult.y);
    
    // 小数值测试，更容易验证
    console.log("\n=== 小数值测试 ===");
    const testBase = 2n;
    const testExponent = 3n;
    const testMod = 5n;
    const testResult = hybridPowerMod(testBase, testExponent, testMod);
    console.log(`数值计算: ${testBase}^${testExponent} % ${testMod} = ${testResult.numericResult}`);
    console.log(`对应的椭圆曲线点结果: ${testResult.pointResult.x}, ${testResult.pointResult.y}`);
    console.log(`验证: ${testResult.numericResult} * G 是否等于点结果:`, 
               scalarMultiply(curve.G, testResult.numericResult).x === testResult.pointResult.x &&
               scalarMultiply(curve.G, testResult.numericResult).y === testResult.pointResult.y);
}
//60009920207241796978801188419823518349196413597617597896500271198706827941882n
// 运行测试
// testHybridPowerMod();

/**
 * Tonelli-Shanks算法 - 求解二次剩余x² ≡ n (mod p)
 * @param {bigint} n - 二次剩余值
 * @param {bigint} p - 奇素数模数
 * @returns {bigint|null} - 解x，如果不存在解则返回null
 */
function tonelliShanks(n, p) {
    // 检查n是否为0
    if (n === 0n) return 0n;
    
    // 检查p是否为2（这里p是大素数，应该不会出现）
    if (p === 2n) return n % p;
    
    // 使用欧拉准则检查n是否为二次剩余
    // 即检查n^((p-1)/2) ≡ 1 mod p
    const legendre = powerMod(n, (p - 1n) / 2n, p);
    if (legendre !== 1n) {
        console.log(`${n} 不是模 ${p} 的二次剩余`);
        return null;
    }
    
    // 找到q和s，使得p-1 = q*2^s
    let q = p - 1n;
    let s = 0n;
    while (q % 2n === 0n) {
        q = q / 2n;
        s += 1n;
    }
    
    // 找到一个非二次剩余z
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) {
        z += 1n;
    }
    
    // 初始化
    let m = s;
    let c = powerMod(z, q, p);
    let t = powerMod(n, q, p);
    let r = powerMod(n, (q + 1n) / 2n, p);
    
    // 主要循环
    while (t !== 1n) {
        // 找到最小的i (0 < i < m) 使得 t^(2^i) ≡ 1 mod p
        let i = 0n;
        let temp = t;
        for (i = 1n; i < m; i++) {
            temp = powerMod(temp, 2n, p);
            if (temp === 1n) break;
        }
        
        // 计算 b = c^(2^(m-i-1)) mod p
        const b = powerMod(c, 2n ** m - i - 1n, p);
        
        // 更新变量
        m = i;
        c = powerMod(b, 2n, p);
        t = (t * c) % p;
        r = (r * b) % p;
    }
    
    return r;
}

/**
 * 求解二次剩余问题 x² ≡ a (mod p)
 */
function solveQuadraticResidue(a, p) {
    const x = tonelliShanks(a, p);
    if (x === null) {
        return null;
    }
    
    // 二次剩余通常有两个解：x 和 p-x
    const x2 = p - x;
    
    // 验证解是否正确
    const verify1 = powerMod(x, 2n, p);
    const verify2 = powerMod(x2, 2n, p);
    
    console.log(`解验证: ${x}² mod p = ${verify1}`);
    console.log(`解验证: ${x2}² mod p = ${verify2}`);
    console.log(`是否等于目标值: ${verify1 === a}`);
    
    return { x1: x, x2: x2 };
}

// 测试函数 - 求解用户的二次剩余问题
function testQuadraticResidue() {
    console.log("\n===== 求解二次剩余问题 =====");
    
    const p = curve.n; // 使用椭圆曲线的阶作为模数
    const a = 20543283793598226050486505166262278416904123894629165015684051125820213875639n;
    
    console.log(`求解 x² ≡ ${a} mod ${p}`);
    
    const solutions = solveQuadraticResidue(a, p);
    
    if (solutions) {
        console.log(`\n找到两个解:`);
        console.log(`解1: ${solutions.x1}`);
        console.log(`解2: ${solutions.x2}`);
        
        // 额外验证：使用基点G的x坐标进行比较
        console.log(`\n与基点G的x坐标比较:`);
        console.log(`基点G的x坐标: ${curve.G.x}`);
        console.log(`解1是否等于基点G的x坐标: ${solutions.x1 === curve.G.x}`);
        console.log(`解2是否等于基点G的x坐标: ${solutions.x2 === curve.G.x}`);
    } else {
        console.log("无解");
    }
}

// 运行二次剩余测试
testQuadraticResidue();

// 运行原有的混合幂模测试
// testHybridPowerMod();