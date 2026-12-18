const { chromium } = require('playwright');
const fs = require('fs');
const { MongoClient } = require("mongodb");

let Web3 = require('web3')
var web3 = new Web3('https://mainnet.infura.io/v3/a445f5a79e654eb9b3d1301dbf7a00c4');//以太坊正式网络节点地址

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);
var hasIndex=0;

async function connectToDatabase() {
    try {
        await client.connect();
        db = client.db("eth_accounts");
        console.log('Connected to database');
    } catch (err) {
        console.error('Error connecting to database:', err);
    }
}

async function disconnectFromDatabase() {
    try {
        await client.close();
        console.log('Disconnected from database');
    } catch (err) {
        console.error('Error disconnecting from database:', err);
    }
}
async function checkLocal(keys) {
    try {
        await connectToDatabase();

        for (const key of keys) {
            const address = web3.eth.accounts.privateKeyToAccount('0x' + key).address.toLowerCase().slice(2);
            const firstChar = address[0];

            if (firstChar >= '0' && firstChar <= 'f') {
                const newCollectionName = `data${firstChar}.pkl`;
                const targetCollection = db.collection(newCollectionName);

                // 查找匹配的地址
                const existingDoc = await targetCollection.findOne({ address: address });

                if (existingDoc) {
                    console.log(`${address} in ${newCollectionName}`);
                    hasIndex+=1;
                    // 筛选出的地址
                    const saveName = `data_result`;
                    const insertDocuments = { address: address, privateKey: key };
                    const saveNameTarget = db.collection(saveName);

                    await saveNameTarget.insertOne(insertDocuments);
                } else {
                    console.log(`${address} not found in ${newCollectionName}`);
                }
            }
        }
    } catch (err) {
        console.error('Error checking local keys:', err);
    } finally {
        await disconnectFromDatabase();
    }
}


// 读取文件并生成hex块
function fileToHexBlocks(filePath, blockSize = 64) {
    try {
        const fd = fs.openSync(filePath, 'r');
        const stats = fs.fstatSync(fd);
        const fileSize = stats.size;
        const hexBlocks = [];

        // 计算需要读取的块数
        const numBlocks = Math.ceil(fileSize / (blockSize / 2));

        for (let i = 0; i < numBlocks; i++) {
            const buffer = Buffer.alloc(blockSize / 2);
            const bytesRead = fs.readSync(fd, buffer, 0, blockSize / 2, i * (blockSize / 2));
            const hexBlock = buffer.slice(0, bytesRead).toString('hex');
            hexBlocks.push(hexBlock);
            // 生成倒序的 16 进制块
            const reversedHexBlock = hexBlock.split('').reverse().join('');
            hexBlocks.push(reversedHexBlock);
        }

        fs.closeSync(fd);
        return hexBlocks;
    } catch (err) {
        console.error(`Error reading file: ${err.message}`);
        return [];
    }
}
// 获取地址余额
async function getBalance(hexBlocks) {
    try {
        if (hexBlocks.length === 0) {
            return;
        }
        console.log(`待处理地址数量：${hexBlocks.length}`);
        await checkLocal(hexBlocks)
        console.log('本地处理完成'+hasIndex);
        // const browser = await chromium.launch({ headless: true });
        // const context = await browser.newContext();

        // // 处理 txList 中的第一项
        // await handleNextItem(context, hexBlocks);

        // await browser.close();
    } catch (error) {
        console.error('更新或创建失败1:', error);
    }
}

async function handleNextItem(context, hexBlocks) {
    while (hexBlocks.length > 0) {
        const page = await context.newPage();
        const key = hexBlocks.shift();
        const address = web3.eth.accounts.privateKeyToAccount('0x' + key).address;
        //检查本地
        let isEnd = false;
        try {
            // 监听响应事件
            const waitForBlockInfo = (response) => {
                if (response.url().includes("/api/explorer/v1/search/aggregate")) {
                    console.log("response url:", response.url());
                    getBlockInfo(response, address, key).then(() => {
                        isEnd = true;
                    });
                }
            };

            page.on('response', waitForBlockInfo);

            // 替换页面 URL
            await page.goto(`https://www.oklink.com/zh-hans/multi-search#key=${address}`);
            await page.waitForLoadState('networkidle');
            await new Promise((resolve) => {
                const checkBlockInfo = () => {
                    if (isEnd) {
                        resolve(); // 页面已关闭，直接结束
                    } else {
                        setTimeout(checkBlockInfo, 200); // 每 100 毫秒检查一次
                    }
                };
                checkBlockInfo();
            });
            page.close();
        } catch (error) {
            console.error('请求失败，尝试重试:', error);
            await new Promise(resolve => setTimeout(resolve, 5000)); // 延时 5 秒后重试
            hexBlocks.unshift(key);
        }
    }

    console.log('队列处理完成');
}

async function getBlockInfo(response, address, key) {
    const result = await response.json()
    console.log(result)
    const addressVoList = result.data.addressVoList
    if (Array.isArray(addressVoList) && addressVoList.length > 0) {
        let isHasMoney = addressVoList.some(item => item.addressType === "COMMON_ADDRESS")
        if (isHasMoney) {
            console.log(`${address} in ${newCollectionName}`);
            const saveName = `data_result`;
            const insertDocuments = { address: address, privateKey: key };
            const saveNameTarget = db.collection(saveName);

            await saveNameTarget.insertOne(insertDocuments);
        }

    }
}
// 调用示例
const filePath = "Turo_22.4.1.apk";  // 替换为你的文件路径
const hexBlocks = fileToHexBlocks(filePath);
getBalance(hexBlocks)