// secp256k1椭圆曲线参数
const p = BigInt('0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F');
const a = 0n;
const b = 7n;

/**
 * 快速模幂运算
 */
function modPow(base, exponent, modulus) {
    if (modulus === 1n) return 0n;
    let result = 1n;
    base = base % modulus;

    while (exponent > 0n) {
        if (exponent % 2n === 1n) {
            result = (result * base) % modulus;
        }
        exponent = exponent >> 1n;
        base = (base * base) % modulus;
    }
    return result;
}

/**
 * 检查一个数是否是模p的二次剩余
 */
function isQuadraticResidue(n) {
    // 使用欧拉判别法
    return modPow(n, (p - 1n) / 2n, p) === 1n;
}

/**
 * 使用Tonelli-Shanks算法求解二次剩余
 */
function tonelliShanks(n) {
    if (n === 0n) return 0n;
    if (!isQuadraticResidue(n)) return null;

    // 处理简单情况
    if (modPow(n, (p + 1n) / 4n, p) ** 2n % p === n) {
        return modPow(n, (p + 1n) / 4n, p);
    }

    // 寻找一个非二次剩余
    let z = 1n;
    while (isQuadraticResidue(z)) {
        z += 1n;
    }

    // 将p-1表示为 Q*2^S
    let Q = p - 1n;
    let S = 0n;
    while (Q % 2n === 0n) {
        Q /= 2n;
        S += 1n;
    }

    let M = S;
    let c = modPow(z, Q, p);
    let t = modPow(n, Q, p);
    let R = modPow(n, (Q + 1n) / 2n, p);

    while (t !== 1n) {
        let i = 0n;
        let temp = t;
        while (temp !== 1n && i < M - 1n) {
            temp = temp * temp % p;
            i += 1n;
        }

        let b = modPow(c, 1n << (M - i - 1n), p);
        M = i;
        c = b * b % p;
        t = t * c % p;
        R = R * b % p;
    }

    return R;
}

var index = 1n
/**
 * 计算x-1对应的y坐标
 */
function calculateYFromXMinus1(x) {
    try {
        // 计算新的x' = x - 1
        const xPrime = (x - index) % p;
        console.log(`原始x: 0x${x.toString(16)}`);
        console.log(`新x' = x - 1: 0x${xPrime.toString(16)}`);

        // 计算右侧：x'^3 + 7 mod p
        const xPrimeCubed = modPow(xPrime, 3n, p);
        const rightSide = (xPrimeCubed + b) % p;
        console.log(`计算x'^3 + 7 mod p: 0x${rightSide.toString(16)}`);

        // 检查是否是二次剩余
        if (!isQuadraticResidue(rightSide)) {
            console.log("错误: x'^3 + 7不是模p的二次剩余，无解");
            return null;
        }

        // 求解y
        let y = tonelliShanks(rightSide);

        // 可能有两个解，返回正解
        if (y !== null) {
            // 也可以返回负解：p - y
            console.log(`找到y值: 0x${y.toString(16)}`);
            return y;
        }

        return null;
    } catch (error) {
        console.error("计算过程中发生错误:", error);
        return null;
    }
}

/**
 * 测试函数
 */
function test() {
    console.log("=== 测试计算x-1对应的y坐标 ===");

    // 用户提供的原始点
    // const originalX = 103388573995635080359749164254216598308788835304023601477803095234286494993683n
    // const originalY = 37057141145242123013015316630864329550140216928701153669873286428255828810018n

    const originalX = 89565891926547004231252920425935692360644145829622209833684329913297188986597n
    const originalY = 12158399299693830322967808612713398636155367887041628176798871954788371653930n
    console.log(`原始点: (x, y) = (${originalX}, ${originalY})`);

    console.log(`原始点: (x, y) = (0x${originalX.toString(16)}, 0x${originalY.toString(16)})`);

    // 验证原始点是否在曲线上
    const ySquared = (originalY * originalY) % p;
    const xCubedPlus7 = (modPow(originalX, 3n, p) + b) % p;
    console.log(`\n验证原始点是否在曲线上:`);
    console.log(`y² mod p: 0x${ySquared.toString(16)}`);
    console.log(`x³ + 7 mod p: 0x${xCubedPlus7.toString(16)}`);
    console.log(`原始点在曲线上: ${ySquared === xCubedPlus7}`);
    // 运行测试
    for (let i = 1n; i < 100n; i++) {
        index = i
        // 计算x-1对应的y
        console.log(`\n计算x-1对应的y坐标:`);
        const newY = calculateYFromXMinus1(originalX);

        // 验证新点是否在曲线上
        if (newY !== null) {
            const newX = (originalX - index) % p;
            const newYSquared = (newY * newY) % p;
            const newXCubedPlus7 = (modPow(newX, 3n, p) + b) % p;
            console.log(`\n验证新点是否在曲线上:`);
            console.log(`新点: (x-${index}, y') = (${newX}, ${newY})`);
            // console.log(`新点: (x-${index}, y') = (0x${newX.toString(16)}, 0x${newY.toString(16)})`);
            // console.log(`y'² mod p: 0x${newYSquared.toString(16)}`);
            console.log(`(x-${index})³ + 7 mod p: 0x${newXCubedPlus7.toString(16)}`);
            console.log(`新点在曲线上: ${newYSquared === newXCubedPlus7}`);
            console.log(`差距: ${originalY - newYSquared}`);
        }
    }
}


test();

32670510020758816978083085130507043184471273380659243275938904335757337482424n
7623681997505100670587692726617945183686996037257326214667297058705930388862n