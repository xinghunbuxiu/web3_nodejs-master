let Web3 = require('web3')
//设置web3对象
var web3 = new Web3('https://mainnet.infura.io/v3/a445f5a79e654eb9b3d1301dbf7a00c4');//以太坊正式网络节点地址
const { MongoClient } = require("mongodb");

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);

const collectionName = 'eth-address-key'
// 连接到数据库
async function connectToDatabase() {
    try {
        await client.connect();
        console.log('Connected to MongoDB.');
        return client.db('eth_accounts')
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        process.exit(1);
    }
}

function createLowercaseWallets(count) {
    const wallets = [];

    while (wallets.length < count) {
        // 生成新的钱包
        const newWallet = web3.eth.accounts.create();

        // 将地址转换为小写
        const lowercaseAddress = newWallet.address.toLowerCase().slice(2);

        // 检查地址是否已存在
        if (!wallets.some(w => w.address === lowercaseAddress)) {
            wallets.push({ ...newWallet, address: lowercaseAddress });
        }
    }

    return wallets;
}

async function processWalletCollection(db, collectionName,numer) {
    const wallets = createLowercaseWallets(numer);

    const collection = db.collection(collectionName);
    await collection.insertMany(wallets);

}

async function makeData() {
    try {
        const db = await connectToDatabase();
        for (let i = 0; i < 5000; i++) {
            await processWalletCollection(db, collectionName,2000);
            console.log(`i:${i} documents processed and inserted successfully.`);
        }
       
    } catch (error) {
        console.error('Error processing and inserting documents:', error);
    }
};

makeData()


