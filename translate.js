const axios = require('axios');
const { MongoClient } = require("mongodb");

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);

// 定义集合名称
const collectionName = 'accountmodels';

var page = 1

const blockNum = 0;
var txList = []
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

async function getBlockTran(page, chainName, blockNum) {
    // 构建 URL
    const fullUrl = 'https://www.oklink.com/api/v5/explorer/block/transaction-list?page=' + page + '&chainShortName=' + chainName + '&height=' + blockNum + '&limit=100';
    console.log(fullUrl)
    // API 密钥
    const apiKey = 'd33dfdff-74c3-4c80-b6ea-2d1080fcdf4d';

    try {
        const response = await axios.get(fullUrl, {
            headers: {
                'Ok-Access-Key': apiKey
            }
        });
        const blockList = response.data.data[0].blockList
        const totalPage = response.data.data[0].totalPage
        if (Array.isArray(blockList) && blockList.length > 0) {
            txList.push(...blockList)
            console.log(`当前地址数量：${txList.length}`);

            if (txList.length >= 10 || blockNum == 0) {
                await saveBalacne2()
                console.log(`已经到了10000条数据，开始保存数据`);
                txList = []
            }
            if (page + 1 <= totalPage) {
                page += 1
                await delay(400)
                await getBlockTran(page, chainName, blockNum)
            }
        }
    } catch (error) {
        console.error("error");
        await delay(400)
        await getBlockTran(page, chainName, blockNum)
    }
}
async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function saveBalacne2() {
    try {
        const db = await connectToDatabase();
        var startTime = (new Date()).getTime()
        const templeName = "temp" + "_" + collectionName
        const tempCollection = db.collection(templeName);
        // 执行批量更新
        await tempCollection.insertMany(txList, { ordered: false });

        var runTime = (new Date()).getTime() - startTime
        console.log(`批量更新耗时：${runTime}ms`)
        console.log(`批量更新结果Name: (${templeName}):`);
    } catch (error) {
        console.error('批量更新失败:', error);
    } finally {
        await client.close();
    }
}

//从创世区块0开始遍历
async function throughBlock(blockNumber) {
    if (!blockNumber) { console.log('blockNumber is 0'); return false; };
    for (var i = blockNumber; i < 20726541; i++) {
        if (i != blockNumber) { page = 1 }
        await getBlockTran(page, "eth", i);
    };
}

throughBlock(1)
//20780319   20761081 20726541
// txList.push({ address: '0x0000000000000000000000000000000000000000', key: null, blockNumber: 1 })
// getBalance()