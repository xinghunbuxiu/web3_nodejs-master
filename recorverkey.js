const Web3 = require('web3');
const { ethers } = require('ethers');

// 使用 Infura 连接以太坊网络
var web3 = new Web3('https://mainnet.infura.io/v3/a445f5a79e654eb9b3d1301dbf7a00c4');//以太坊正式网络节点地址

// 要查询的交易哈希
const txHash = '0x21fc2fe88b8f1c6def93aa1a1ddd5ed7f1c8999518b48153b82a3004a373e166';

//恢复的公钥
async function recoverPublicKeyFromTransaction(txHash) {
    try {
        // 获取交易信息
        const tx = await web3.eth.getTransaction(txHash);
        console.log("Transaction:", tx);

        if (!tx) {
            console.log("交易未找到");
            return;
        }

        // 构建交易的原始数据（不包括签名）
        const txData = {
            nonce: tx.nonce,
            gasPrice: tx.gasPrice,
            gasLimit: tx.gas,
            to: tx.to,
            maxFeePerGas: tx.maxFeePerGas,
            maxPriorityFeePerGas: tx.maxPriorityFeePerGas,
            value: tx.value,
            data: tx.input,
            type: tx.type,
            chainId: tx.chainId || 1 // 默认主网
        };

        // 序列化交易数据并计算哈希
        const unsignedSerializedTx = ethers.Transaction.from(txData).unsignedSerialized;
        const txHashSerialized = ethers.keccak256(unsignedSerializedTx);
        console.log("交易 messageHash:", txHashSerialized);

        // 检查 v 值是否有效

        // 使用交易的 `v`, `r`, `s` 值从哈希中恢复公钥
        // 使用 Signature.from() 方法创建签名对象
        const signature = ethers.Signature.from({
            r: tx.r,
            s: tx.s,
            v: tx.v
        });
        console.log("交易 signature:", signature);
        console.log("交易 signature:", web3.eth.accounts.recover(txHashSerialized, tx.v, tx.r, tx.s,true));
        const recoveredPubKey = ethers.SigningKey.recoverPublicKey(txHashSerialized, signature);
        console.log("恢复的公钥:", recoveredPubKey);
    
        // 从恢复的公钥计算地址
        const recoveredAddress = ethers.computeAddress(recoveredPubKey);
        console.log("恢复的地址:", recoveredAddress);

        // 验证恢复的地址是否与交易发送地址一致
        if (recoveredAddress.toLowerCase() === tx.from.toLowerCase()) {
            console.log("恢复成功，地址匹配");
        } else {
            console.log("恢复失败，地址不匹配");
        }
    } catch (error) {
        console.error("Error recovering address:", error);
    }
}

/**
 * 恢复的公钥: 0x04e6e23323935e665880f9e9a56852800bc72b5743cdfa94c6bc3435430faf0b24131341502998a16e5129e275217761210c8047a3e16ff32958f7a0d9d04d4140
recorverkey.js:53
恢复的地址: 0x73AF3bcf944a6559933396c1577B257e2054D935
 */

recoverPublicKeyFromTransaction(txHash);
