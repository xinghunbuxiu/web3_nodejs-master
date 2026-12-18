const fs = require('fs');
const { MongoClient } = require("mongodb");
const axios = require('axios');

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);

// 连接到数据库
async function connectToDatabase() {
    try {
        await client.connect();
        return client.db('eth_accounts');
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        process.exit(1);
    }
}
const dbCname = 'dataf.pkl'
const ethname = 'eth_f.txt'

async function insertData(db, docs) {

    // 获取集合
    const collectionName = dbCname;
    const targetCollection = db.collection(collectionName);
    const addresses = docs.map(doc => {
        const address = doc.address.toLowerCase();
        if (address && typeof address === 'string') {
            if (address.startsWith('0x')) {
                return address.slice(2); // 去掉前缀 "0x"
            } else {
                return address
            }
        }
    });
    // 检查是否存在重复地址
    const existingAddresses = await targetCollection.distinct('address', { address: { $in: addresses } });

    if (existingAddresses.length > 0) {
        // 存在重复地址，处理重复数据
        const lastCollection = db.collection("hasEth");
        // 找到与 existingAddresses 匹配的文档
        const docsMatchingAddress = docs.filter(doc => {
            const docAddress = doc.address.toLowerCase();
            if (docAddress.startsWith('0x')) {
                return existingAddresses.includes(docAddress.slice(2));
            } else {
                return existingAddresses.includes(docAddress);
            }
        });
        await lastCollection.insertMany(docsMatchingAddress);
        console.log('find addresses found.');
    } else {
        console.log('No duplicate addresses found.');
    }
}

async function main() {
    const db = await connectToDatabase();
    console.log('Connected to MongoDB.', db);
    let addresses = [];

    try {
        // 使用流式读取文件内容
        const stream = fs.createReadStream(ethname, { encoding: 'utf8', highWaterMark: 1024 * 1024 });
        let data = '';

        stream.on('data', (chunk) => {
            data += chunk;
        });

        stream.on('end', async () => {
            // 按行分割文件内容
            const lines = data.split('\n');

            // 处理每一行
            for (const line of lines) {
                if (line.trim() === '') continue; // 跳过空行

                try {
                    // 解析JSON
                    const json = JSON.parse(line);

                    addresses.push(json);

                    if (addresses.length >= 1000) {
                        await insertData(db, addresses);
                        addresses = [];
                    }
                } catch (parseErr) {
                    console.error('Error parsing JSON:', parseErr);
                }
            }

            // 插入剩余的数据
            if (addresses.length > 0) {
                await insertData(db, addresses);
            }
        });

        stream.on('error', (err) => {
            console.error('Error reading file:', err);
        });
    } catch (err) {
        console.error('Error reading file:', err);
    }
}


async function getTopList(db,page, chainName) {
    // 构建 URL
    const fullUrl = 'https://www.oklink.com/api/v5/explorer/address/native-token-position-list?page=' + page + '&limit=100&chainShortName=' + chainName;

    // API 密钥
    const apiKey = 'd33dfdff-74c3-4c80-b6ea-2d1080fcdf4d';

    try {
        const response = await axios.get(fullUrl, {
            headers: {
                'Ok-Access-Key': apiKey
            }
        });
        console.log(response)
        const positionList = response.data.data[0].positionList
        if (positionList&&Array.isArray(positionList) && positionList.length > 0) {
            for (let i = 0; i < positionList.length; i++) {
                let holderAddress = positionList[i].holderAddress
                let amount = positionList[i].amount
                // 构造更新内容
                const updateContent = {
                    balance: amount
                };
                const targetCollection = db.collection("topEthBsc");

                try {
                    const account = await targetCollection.insertOne({
                        address: holderAddress,
                        ...updateContent
                    });
                
                    if (account.insertedId) {
                        console.log('插入成功:', account);
                    } else {
                        console.error('插入失败:', account);
                    }
                } catch (error) {
                    console.error('发生错误:', error);
                }
            }
           
          
        }

    } catch (error) {
        console.error(error);
    }
}
var page = 0

async function main2() {
    const db = await connectToDatabase();
    console.log('Connected to MongoDB.', db);
    while (page < 101) {
        await getTopList(db,page, 'bsc')
        page += 1
    }
}
main();
// main2();