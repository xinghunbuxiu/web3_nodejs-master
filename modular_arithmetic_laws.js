// 模块化运算的关键规律演示

// 1. 欧拉定理和费马小定理
console.log('=== 1. 欧拉定理和费马小定理 ===\n');

// 欧拉函数：计算1到n-1中与n互质的数的个数
const eulerTotient = (n) => {
    let result = n;
    for (let p = 2n; p * p <= n; p++) {
        if (n % p === 0n) {
            while (n % p === 0n) {
                n = n / p;
            }
            result -= result / p;
        }
    }
    if (n > 1n) {
        result -= result / n;
    }
    return result;
};

// 检查互质
const areCoprime = (a, b) => {
    const gcd = (x, y) => {
        while (y !== 0n) {
            const temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    };
    return gcd(a, b) === 1n;
};

// 快速幂模运算
const powerMod = (base, exponent, mod) => {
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
};

// 演示不同模数的情况
const modsToTest = [7n, 10n, 13n, 20n, 23n];

for (const mod of modsToTest) {
    console.log(`\n===== 模数 mod = ${mod} =====`);
    
    // 计算欧拉函数值
    const phiMod = eulerTotient(mod);
    console.log(`欧拉函数 φ(${mod}) = ${phiMod}`);
    
    // 检查mod是否为质数
    const isPrime = phiMod === mod - 1n;
    console.log(`${mod} ${isPrime ? '是' : '不是'}质数`);
    
    // 测试不同的底数
    console.log(`\n测试不同底数a的a^${phiMod} mod ${mod}结果:`);
    
    // 找出所有与mod互质的数
    const coprimes = [];
    for (let a = 1n; a < mod; a++) {
        if (areCoprime(a, mod)) {
            coprimes.push(a);
        }
    }
    
    console.log(`与${mod}互质的数有 ${coprimes.length} 个:`, coprimes.join(', '));
    
    // 验证欧拉定理
    console.log('\n验证欧拉定理 a^φ(mod) ≡ 1 mod mod:');
    let allPassed = true;
    for (const a of coprimes) {
        const result = powerMod(a, phiMod, mod);
        console.log(`${a}^${phiMod} mod ${mod} = ${result} ${result === 1n ? '(符合欧拉定理)' : '(不符合！)'}`);
        if (result !== 1n) allPassed = false;
    }
    
    if (allPassed) {
        console.log('✓ 所有测试都符合欧拉定理');
    } else {
        console.log('✗ 发现不符合欧拉定理的情况');
    }
    
    // 如果是质数，验证费马小定理
    if (isPrime) {
        console.log('\n验证费马小定理 a^(mod-1) ≡ 1 mod mod (当mod为质数时):');
        for (const a of coprimes) {
            const result = powerMod(a, mod - 1n, phiMod);
            console.log(`${a}^(${mod}-1) mod ${mod} = ${result}`);
        }
    }
}

// 2. 乘法阶的规律
console.log('\n\n=== 2. 乘法阶的规律 ===\n');

// 计算乘法阶
const multiplicativeOrder = (a, mod) => {
    if (!areCoprime(a, mod)) {
        return null; // 不互质的数没有乘法阶
    }
    
    const phiMod = eulerTotient(mod);
    
    // 找到phiMod的所有正约数并排序
    const findDivisors = (n) => {
        const divisors = [];
        for (let i = 1n; i * i <= n; i++) {
            if (n % i === 0n) {
                divisors.push(i);
                if (i !== n / i) {
                    divisors.push(n / i);
                }
            }
        }
        return divisors.sort((x, y) => Number(x - y));
    };
    
    const divisors = findDivisors(phiMod);
    
    // 找到最小的正整数k使得a^k ≡ 1 mod mod
    for (const k of divisors) {
        if (powerMod(a, k, mod) === 1n) {
            return k;
        }
    }
    
    return null;
};

// 测试不同模数下的乘法阶规律
console.log('乘法阶的规律:');
console.log('1. 只有当a和mod互质时，a才有乘法阶');
console.log('2. 乘法阶一定是欧拉函数φ(mod)的约数');
console.log('3. 如果mod是质数p，则乘法阶一定是p-1的约数');
console.log('4. 当乘法阶等于φ(mod)时，a称为mod的原根\n');

// 测试一些具体例子
const testCases = [
    { a: 2n, mod: 7n },
    { a: 3n, mod: 7n },
    { a: 3n, mod: 10n },
    { a: 5n, mod: 13n },
    { a: 8n, mod: 23n },
    { a: 9n, mod: 23n },
    { a: 10n, mod: 23n }
];

for (const { a, mod } of testCases) {
    console.log(`\n测试 a = ${a}, mod = ${mod}:`);
    console.log(`a和mod是否互质: ${areCoprime(a, mod) ? '是' : '否'}`);
    
    if (areCoprime(a, mod)) {
        const phiMod = eulerTotient(mod);
        const order = multiplicativeOrder(a, mod);
        console.log(`φ(${mod}) = ${phiMod}`);
        console.log(`${a}在模${mod}下的乘法阶: ${order}`);
        console.log(`验证乘法阶: ${a}^${order} mod ${mod} = ${powerMod(a, order, mod)}`);
        console.log(`阶是否是φ(mod)的约数: ${phiMod % order === 0n ? '是' : '否'}`);
        
        if (order === phiMod) {
            console.log(`${a}是模${mod}的原根!`);
        }
    }
}

// 3. 一般规律总结
console.log('\n\n=== 3. 模运算的一般规律总结 ===\n');

console.log('关于a^k ≡ 1 mod x的重要规律:');
console.log('\n1. 存在性条件:');
console.log('   - 当且仅当a和x互质时，存在正整数k使得a^k ≡ 1 mod x');
console.log('   - 如果a和x不互质，则不存在这样的k');

console.log('\n2. 欧拉定理:');
console.log('   - 当a和x互质时，a^φ(x) ≡ 1 mod x');
console.log('   - 其中φ(x)是欧拉函数，表示1到x-1中与x互质的数的个数');

console.log('\n3. 费马小定理 (欧拉定理的特例):');
console.log('   - 当x是质数p时，对于任何不被p整除的a，有a^(p-1) ≡ 1 mod p');
console.log('   - 这是因为当p是质数时，φ(p) = p-1');

console.log('\n4. 乘法阶:');
console.log('   - 满足a^k ≡ 1 mod x的最小正整数k称为a在模x下的乘法阶');
console.log('   - 乘法阶一定是φ(x)的约数');
console.log('   - 如果乘法阶等于φ(x)，则a称为x的原根');

console.log('\n5. 原根:');
console.log('   - 只有当x是1, 2, 4, p^k或2*p^k（p为奇质数，k≥1）时，x才有原根');
console.log('   - 原根a的幂可以生成所有与x互质的数');

console.log('\n6. 实用应用:');
console.log('   - 公钥密码学（如RSA、Diffie-Hellman）');
console.log('   - 哈希函数');
console.log('   - 随机数生成');
console.log('   - 快速幂算法');

// 演示快速幂算法的应用
console.log('\n\n=== 4. 快速幂算法应用示例 ===\n');

const exampleMod = 23n;
console.log(`模数: ${exampleMod}`);
console.log(`φ(${exampleMod}) = ${eulerTotient(exampleMod)}`);

// 找出所有原根
console.log(`\n寻找模${exampleMod}的所有原根:`);
const phi = eulerTotient(exampleMod);
const primitiveRoots = [];

for (let a = 1n; a < exampleMod; a++) {
    if (areCoprime(a, exampleMod) && multiplicativeOrder(a, exampleMod) === phi) {
        primitiveRoots.push(a);
    }
}

console.log(`模${exampleMod}的原根有 ${primitiveRoots.length} 个:`, primitiveRoots.join(', '));

// 使用原根生成所有与mod互质的数
if (primitiveRoots.length > 0) {
    const generator = primitiveRoots[0];
    console.log(`\n使用原根 ${generator} 生成所有与${exampleMod}互质的数:`);
    
    const generatedNumbers = new Set();
    let current = 1n;
    
    for (let i = 0n; i < phi; i++) {
        generatedNumbers.add(current);
        console.log(`${generator}^${i} mod ${exampleMod} = ${current}`);
        current = (current * generator) % exampleMod;
    }
    
    console.log(`\n生成的数的数量: ${generatedNumbers.size}`);
    console.log(`是否生成了所有互质数: ${generatedNumbers.size === phi}`);
}