// 大整数幂运算与椭圆曲线幂运算实现

// 第一部分：大整数幂运算 (普通数值的 a^b mod m)

/**
 * 快速幂取模算法 - 高效计算 (base^exponent) mod mod
 * @param {BigInt} base - 底数
 * @param {BigInt} exponent - 指数
 * @param {BigInt} mod - 模数 (可选，如果不提供则进行普通幂运算)
 * @returns {BigInt} - 计算结果
 */
function powerMod(base, exponent, mod = null) {
    // 处理特殊情况
    if (exponent === 0n) return 1n;
    if (exponent === 1n) return mod ? base % mod : base;
    if (base === 0n) return 0n;
    
    let result = 1n;
    let currentBase = base;
    
    // 如果提供了模数，先对底数取模
    if (mod) {
        currentBase = currentBase % mod;
    }
    
    // 使用二进制快速幂算法
    while (exponent > 0n) {
        // 如果当前位是1，就将当前结果乘上当前底数
        if (exponent % 2n === 1n) {
            if (mod) {
                result = (result * currentBase) % mod;
            } else {
                result = result * currentBase;
            }
        }
        
        // 指数右移一位
        exponent = exponent / 2n;
        
        // 底数自乘
        if (mod) {
            currentBase = (currentBase * currentBase) % mod;
        } else {
            currentBase = currentBase * currentBase;
        }
    }
    
    return result;
}

/**
 * 计算大整数的平方
 * @param {BigInt} a - 输入的大整数
 * @returns {BigInt} - a的平方
 */
function square(a) {
    return a * a;
}

/**
 * 计算大整数的立方
 * @param {BigInt} a - 输入的大整数
 * @returns {BigInt} - a的立方
 */
function cube(a) {
    return a * a * a;
}

// 第二部分：椭圆曲线操作 (标量乘法 2P, 3P)

// secp256k1椭圆曲线参数
const p = BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F"); // 有限域大小
const a = BigInt("0"); // 曲线参数a
const b = BigInt("7"); // 曲线参数b

/**
 * 模逆元计算 (费马小定理)
 * @param {BigInt} num - 要计算逆元的数
 * @param {BigInt} mod - 模数
 * @returns {BigInt} - 模逆元
 */
function modInv(num, mod) {
    return powerMod(num, mod - BigInt(2), mod);
}

/**
 * 椭圆曲线点加倍操作 (P + P = 2P)
 * @param {Object} point - 要加倍的点 {x, y}
 * @returns {Object} - 加倍后的点 {x, y}
 */
function pointDouble(point) {
    // 检查是否为无穷远点
    if (!point || point.x === null || point.y === null) {
        return { x: null, y: null }; // 无穷远点
    }
    
    const x1 = point.x;
    const y1 = point.y;
    
    // 计算λ = (3x₁² + a) / (2y₁) mod p
    const numerator = (BigInt(3) * x1 * x1 + a) % p;
    const denominator = (BigInt(2) * y1) % p;
    const lambda = (numerator * modInv(denominator, p)) % p;
    
    // 计算x₃ = λ² - 2x₁ mod p
    let x3 = (lambda * lambda - BigInt(2) * x1) % p;
    
    // 计算y₃ = λ(x₁ - x3) - y1 mod p
    let y3 = (lambda * (x1 - x3) - y1) % p;
    
    // 确保结果为正数
    return {
        x: x3 < 0 ? x3 + p : x3,
        y: y3 < 0 ? y3 + p : y3
    };
}

/**
 * 椭圆曲线点加法操作 (P + Q)
 * @param {Object} p1 - 第一个点
 * @param {Object} p2 - 第二个点
 * @returns {Object} - 结果点
 */
function pointAdd(p1, p2) {
    // 处理特殊情况
    if (!p1 || p1.x === null || p1.y === null) return p2;
    if (!p2 || p2.x === null || p2.y === null) return p1;
    
    // 如果是相同的点，使用点加倍
    if (p1.x === p2.x && p1.y === p2.y) {
        return pointDouble(p1);
    }
    
    // 如果是相反的点，返回无穷远点
    if (p1.x === p2.x && p1.y !== p2.y) {
        return { x: null, y: null };
    }
    
    // 计算λ = (y2 - y1) / (x2 - x1) mod p
    const numerator = (p2.y - p1.y) % p;
    const denominator = (p2.x - p1.x) % p;
    const lambda = (numerator * modInv(denominator, p)) % p;
    
    // 计算x3 = λ² - x1 - x2 mod p
    let x3 = (lambda * lambda - p1.x - p2.x) % p;
    
    // 计算y3 = λ(x1 - x3) - y1 mod p
    let y3 = (lambda * (p1.x - x3) - p1.y) % p;
    
    // 确保结果为正数
    return {
        x: x3 < 0 ? x3 + p : x3,
        y: y3 < 0 ? y3 + p : y3
    };
}

/**
 * 椭圆曲线标量乘法 (n * P)
 * @param {Object} point - 基点 {x, y}
 * @param {BigInt} scalar - 标量值
 * @returns {Object} - 结果点 {x, y}
 */
function scalarMultiply(point, scalar) {
    if (!point || point.x === null || point.y === null) {
        return { x: null, y: null };
    }
    
    let result = { x: null, y: null }; // 初始化为无穷远点
    let current = point;
    
    // 使用二进制展开法进行标量乘法
    while (scalar > 0n) {
        if (scalar % 2n === 1n) {
            result = pointAdd(result, current);
        }
        current = pointDouble(current);
        scalar = scalar / 2n;
    }
    
    return result;
}

/**
 * 计算椭圆曲线上点的平方 (2P)
 * @param {Object} point - 输入点
 * @returns {Object} - 结果点 2P
 */
function pointSquare(point) {
    return pointDouble(point);
}

/**
 * 计算椭圆曲线上点的立方 (3P)
 * @param {Object} point - 输入点
 * @returns {Object} - 结果点 3P
 */
function pointCube(point) {
    // 3P = 2P + P = pointDouble(P) + P
    const doublePoint = pointDouble(point);
    return pointAdd(doublePoint, point);
}

// 测试函数
function runTests() {
    console.log("=== 大整数幂运算测试 ===");
    
    // 测试普通整数的幂运算
    const testValue = BigInt("123456789012345678901234567890");
    
    console.log("测试值:", testValue.toString());
    console.log("平方 (testValue ** 2n):", square(testValue).toString());
    console.log("立方 (testValue ** 3n):", cube(testValue).toString());
    
    // 测试快速幂算法
    console.log("\n快速幂测试 (testValue ** 10n):", powerMod(testValue, 10n).toString());
    
    // 测试模幂运算
    const mod = BigInt("1000000007"); // 常用的大质数模数
    console.log("\n模幂运算测试 (testValue ** 10n mod 1000000007):", 
                powerMod(testValue, 10n, mod).toString());
    
    console.log("\n=== 椭圆曲线幂运算测试 ===");
    
    // 使用secp256k1的基点G作为测试点
    const G = {
        x: BigInt("0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798"),
        y: BigInt("0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8")
    };
    
    console.log("基点G:", {
        x: G.x.toString(16),
        y: G.y.toString(16)
    });
    
    // 测试点平方 (2G)
    console.log("\n点平方 (2G):");
    const squareG = pointSquare(G);
    console.log("结果点:", {
        x: squareG.x.toString(16),
        y: squareG.y.toString(16)
    });
    
    // 测试点立方 (3G)
    console.log("\n点立方 (3G):");
    const cubeG = pointCube(G);
    console.log("结果点:", {
        x: cubeG.x.toString(16),
        y: cubeG.y.toString(16)
    });
    
    // 验证结果 (使用标量乘法)
    console.log("\n=== 验证结果 ===");
    const scalar2G = scalarMultiply(G, 2n);
    console.log("标量乘法 2*G 验证:", 
                scalar2G.x === squareG.x && scalar2G.y === squareG.y ? "一致" : "不一致");
    
    const scalar3G = scalarMultiply(G, 3n);
    console.log("标量乘法 3*G 验证:", 
                scalar3G.x === cubeG.x && scalar3G.y === cubeG.y ? "一致" : "不一致");
    
    // 用户可能提供的大整数值测试
    const userLargeValue = BigInt("27891084515037199222384898294432194751820575340728653243052445971405666776228");
    console.log("\n用户大整数值的平方:", square(userLargeValue).toString());
    console.log("用户大整数值的立方:", cube(userLargeValue).toString());
}

// 运行测试
runTests();