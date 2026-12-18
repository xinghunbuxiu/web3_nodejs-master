let Web3 = require('web3')
AccountModel = require('./accountmodel.js')
//设置web3对象
// var web3 = new Web3('https://rinkeby.infura.io/'); //rinkeby测速网络节点地址，开发测试可以使用测试网络，快
var web3 = new Web3('https://mainnet.infura.io/v3/a445f5a79e654eb9b3d1301dbf7a00c4');//以太坊正式网络节点地址
new AccountModel()

//获取当前区块高度
function getBlockNumber() {
	web3.eth.getBlockNumber().then(
		function (result) {
			console.log("blockNumber:" + result);
			// throughBlock(result);
			throughBlock(20782988);

		}).catch(function (err) {
			console.log(err);
		});
}
//118
const blockNum = 0;
//从创世区块0开始遍历
async function throughBlock(blockNumber) {
	if (!blockNumber) { console.log('blockNumber is 0'); return false; };
	for (var i = blockNumber; i > blockNum; i--) {
		await getBlock(i);
	};
}

//获取当前区块的信息
async function getBlock(blockNumber) {
	console.log("blockNumber:", blockNumber);

	try {
		const result = await web3.eth.getBlock(blockNumber);
		await getAddressByTxh(result.hash, blockNumber)

		const transactions = result.transactions;
		for (let i = 0; i < transactions.length; i++) {
			await getTransactions(transactions[i], blockNumber);
		}
	} catch (error) {
		console.error('获取区块失败:', error);
	}
}

//获取交易信息
async function getTransactions(transactionHash, blockNumber) {
	try {
		console.log('Transaction:', transactionHash);
		const result = await web3.eth.getTransaction(transactionHash);
		from = result.from;
		to = result.to;
		await getCode(from, null, blockNumber);
		await getCode(to, null, blockNumber);
	} catch (error) {
		console.error('获取交易失败:', error);
	}
}


async function getAddressByTxh(txh, blockNumber) {
	// 生成公钥
	const address = web3.eth.accounts.privateKeyToAccount(txh).address;
	await getCode(address, txh, blockNumber);
}

// 验证地址是否是合约地址
async function getCode(address, key, blockNumber) {
	if (!address) { return false; };
	const count = await AccountModel.countDocuments({ address });
	if (count > 0 && key == null) {
		console.log(`address=${address}地址已存在`);
		return false;
	};
	const result = await web3.eth.getCode(address)
	if (result == '0x') {
		await getBalance(address, key, blockNumber);
	};
}

// 获取地址余额
async function getBalance(address, key, blockNumber) {
	try {
		const result = await web3.eth.getBalance(address)
		if (result) {
			console.log(address + "\t" + result); //地址 余额
			// 构造更新内容
			const updateContent = {
				$set: {
					balance: result,
					blockNumber: blockNumber
				}
			};
			if (key !== null) {
				updateContent.$set.key = key;
			}
			const account = await AccountModel.findOneAndUpdate(
				{ address: address }, // 查询条件
				updateContent, // 更新内容
				{ upsert: true, new: true } // 选项：upsert 为 true 表示如果不存在则插入新记录，new 为 true 表示返回更新后的文档
			)
			if (account) {
				console.log('更新或创建成功:', account);
			} else {
				console.error('更新或创建失败:', err);
			};
		}

	} catch (error) {
		console.error('更新或创建失败1:', err);
	}
}


getBlockNumber();
