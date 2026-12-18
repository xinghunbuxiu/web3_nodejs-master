const { ethers } = require('ethers');
const crypto = require('crypto');

// 原始消息
const message = 'Hello, World!';

const digest = id(message)

console.log("消息哈希 z:", digest.toString(16));

// 生成一个 32 字节的随机数
const randomBytes = crypto.randomBytes(32); // 使用 crypto 模块生成随机数

// 将随机字节数组转换为 BigInt
let k = BigInt('0x' + randomBytes.toString('hex')); // 使用 hex 字符串转换为 BigInt

// 确保 k 在 1 到 n-1 之间
const n = BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141'); // 曲线 secp256k1 的阶
const one = BigInt(1);

// 确保 k 在 1 到 n-1 之间
k = (k % n) + one;

console.log("生成的随机数 k:", k.toString(16));

// 计算 s
const d = BigInt('0x2633797bd107707bdf296effd3dc2b802261d0db86a547d4c3ba8e9a36106c97'); // 替换为实际的私钥 d

// 椭圆曲线的基点 G
const signingKey = new ethers.SigningKey('0x' + k.toString(16)); // 使用新的 SigningKey 构造函数
const G = signingKey.publicKey; // 获取公钥
const sig = signingKey.sign(digest)

// 计算点 (x1, y1) = k * G
const point = ethers.keccak256(G);
const x1 = BigInt('0x' + point.slice(2)); // 将点转换为 BigInt

// 计算 r
const r = x1 % n;


const kInverse = modInverse(k,n); // 计算 k 的模逆
const s = (kInverse * (z + (d * r))) % n;

console.log("签名 r:", r.toString(16));
console.log("签名 s:", s.toString(16));



// 模逆函数
function modInverse(a, p) {
    let m0 = p, t, q;
    let x0 = 0n, x1 = 1n;

    if (p === 1n) return 0n;

    while (a > 1n) {
        // q 是商
        q = a / p;
        t = p;

        // p 是余数
        p = a % p;
        a = t;

        t = x0;

        // 更新 x0 和 x1
        x0 = x1 - q * x0;
        x1 = t;
    }

    // 确保 x1 是正数
    if (x1 < 0n) x1 += m0;

    return x1;
}


// 通过 k 和 r 还原私钥的函数
function recoverPrivateKey(k, r, s) {
    const rInverse = modInverse(r, n); // 计算 r 的模逆
    const kInverse = modInverse(k, n); // 计算 k 的模逆
    const d = (s * rInverse - z) * kInverse % n; // 计算私钥 d
    return d < 0n ? d + n : d; // 确保 d 在 0 到 n 之间
}

// 还原私钥
const recoveredPrivateKey = recoverPrivateKey(k, r, s);
console.log("还原的私钥 d:", recoveredPrivateKey.toString(16));