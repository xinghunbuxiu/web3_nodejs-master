const { chromium } = require('playwright');
const axios = require('axios');

var page = 1

const blockNum = 0;
var txList = []

async function getTopList(page, chainName) {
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
        if (Array.isArray(positionList) && positionList.length > 0) {
            for (let i = 0; i < positionList.length; i++) {
                let holderAddress = positionList[i].holderAddress
                let amount = positionList[i].amount
                // 构造更新内容
                const updateContent = {
                    $set: {
                        balance: amount,
                    }
                };

                const account = await AccountModel.findOneAndUpdate(
                    { address: holderAddress }, // 查询条件
                    updateContent, // 更新内容
                    { upsert: true, new: true } // 选项：upsert 为 true 表示如果不存在则插入新记录，new 为 true 表示返回更新后的文档
                )
                if (account) {
                    console.log('更新或创建成功:', account);
                } else {
                    console.error('更新或创建失败:', err);
                };

            }
            page += 1
            await getTopList(page, chainName)
        }

    } catch (error) {
        console.error(error);
    }
}

getTopList(page, 'eth')


// async function getBlockTran(page, chainName, blockNum) {
//     // 构建 URL
//     const fullUrl = 'https://www.oklink.com/api/v5/explorer/block/transaction-list?page=' + page + '&chainShortName=' + chainName + '&height=' + blockNum + '&limit=100';
//     console.log(fullUrl)
//     // API 密钥
//     const apiKey = 'd33dfdff-74c3-4c80-b6ea-2d1080fcdf4d';

//     try {
//         const response = await axios.get(fullUrl, {
//             headers: {
//                 'Ok-Access-Key': apiKey
//             }
//         });
//         // console.log(response)
//         const blockList = response.data.data[0].blockList
//         const totalPage = response.data.data[0].totalPage
//         if (Array.isArray(blockList) && blockList.length > 0) {
//             for (let i = 0; i < blockList.length; i++) {
//                 let txid = blockList[i].txid
//                 let blockHash = blockList[i].blockHash
//                 let from = blockList[i].from
//                 let to = blockList[i].to
//                 // await getAddressByTxh(txid, blockNum)
//                 // await getAddressByTxh(blockHash, blockNum)
//                 await getCode(from, null, blockNum);
//                 await getCode(to, null, blockNum);
//             }
//             console.log(`当前地址数量：${txList.length}`);

//             if (txList.length >= 1000 || blockNum == 0) {
//                 await saveBalacne2()
//                 console.log(`已经到了10000条数据，开始保存数据`);
//                 txList = []
//             }
//             if (page + 1 <= totalPage) {
//                 page += 1
//                 await delay(400)
//                 await getBlockTran(page, chainName, blockNum)
//             }
//         }
//     } catch (error) {
//         console.error("error");
//         await delay(400)
//         await getBlockTran(page, chainName, blockNum)
//     }
// }
// async function delay(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
// }
// async function getAddressByTxh(txh, blockNumber) {
//     // 生成公钥
//     const address = web3.eth.accounts.privateKeyToAccount(txh).address;
//     await getCode(address, txh, blockNumber);
// }

// // 验证地址是否是合约地址
// async function getCode(address, key, blockNumber) {
//     if (!address) { return; };
//     const existingItem = txList.find(item => item.address === address);
//     if (existingItem) {
//         return;
//     };
//     if (address.startsWith('0x')) {
//         // console.log(`增加address=${address}`);
//         txList.push({ address, key, blockNumber })
//     };
// }


// async function saveBalacne() {

//     if (txList.length === 0) {
//         return;
//     }
//     while (txList.length > 0) {
//         const item = txList.shift();
//         const { address, key, blockNumber } = item;
//         let holderAddress = address
//         // 构造更新内容
//         const updateContent = {
//             $set: {
//                 balance: 2,
//                 blockNumber: blockNumber
//             }
//         };
//         const account = await AccountModel.findOneAndUpdate(
//             { address: holderAddress }, // 查询条件
//             updateContent, // 更新内容
//             { upsert: true, new: true } // 选项：upsert 为 true 表示如果不存在则插入新记录，new 为 true 表示返回更新后的文档
//         )
//         if (account) {
//             console.log('更新或创建成功:', account);
//         } else {
//             console.error('更新或创建失败:');
//         };
//     }

// }


// async function saveBalacne2(batchSize = 1000) {
//     try {
//         // 分批次处理
//         for (let i = 0; i < txList.length; i += batchSize) {
//             const batch = txList.slice(i, i + batchSize);
//             const bulkOps = [];

//             for (const item of batch) {
//                 const { address, key, blockNumber } = item;
//                 let holderAddress = address;

//                 // 构造更新内容
//                 const updateContent = {
//                     $set: {
//                         balance: 2,
//                         blockNumber: blockNumber
//                     }
//                 };

//                 // 构造批量更新操作
//                 bulkOps.push({
//                     updateOne: {
//                         filter: { address: holderAddress },
//                         update: updateContent,
//                         upsert: true
//                     }
//                 });
//             }

//             // 执行批量更新
//             const result = await AccountModel.bulkWrite(bulkOps);
//             console.log(`批量更新结果 (${i}-${i + batchSize}):`, result);
//         }
//     } catch (error) {
//         console.error('批量更新失败:', error);
//     } finally {
//         await client.close();
//     }
// }


// // 获取地址余额
// async function getBalance() {
//     try {
//         if (txList.length === 0) {
//             return;
//         }
//         console.log(`待处理地址数量：${txList.length}`);
//         const browser = await chromium.launch({ headless: true });
//         const context = await browser.newContext();

//         // 处理 txList 中的第一项
//         await handleNextItem(context);

//         await browser.close();
//     } catch (error) {
//         console.error('更新或创建失败1:', error);
//     }
// }

// async function handleNextItem(context) {
//     while (txList.length > 0) {
//         const page = await context.newPage();
//         const item = txList.shift();
//         const { address, key, blockNumber } = item;
//         let isEnd = false;

//         try {
//             //key 为null 表示是有交易的地址
//             if (key == null) {
//                 let holderAddress = address
//                 // 构造更新内容
//                 const updateContent = {
//                     $set: {
//                         balance: 2,
//                         blockNumber: blockNumber
//                     }
//                 };
//                 const account = await AccountModel.findOneAndUpdate(
//                     { address: holderAddress }, // 查询条件
//                     updateContent, // 更新内容
//                     { upsert: true, new: true } // 选项：upsert 为 true 表示如果不存在则插入新记录，new 为 true 表示返回更新后的文档
//                 )
//                 if (account) {
//                     console.log('更新或创建成功:', account);
//                 } else {
//                     console.error('更新或创建失败:');
//                 };
//                 continue;
//             }
//             // 监听响应事件
//             const waitForBlockInfo = (response) => {
//                 if (response.url().includes("/api/explorer/v1/search/aggregate")) {
//                     console.log("response url:", response.url());
//                     getBlockInfo(response, address, key, blockNumber).then(() => {
//                         isEnd = true;
//                     });
//                 }
//             };

//             page.on('response', waitForBlockInfo);

//             // 替换页面 URL
//             await page.goto(`https://www.oklink.com/zh-hans/multi-search#key=${address}`);
//             await page.waitForLoadState('networkidle');
//             await new Promise((resolve) => {
//                 const checkBlockInfo = () => {
//                     if (isEnd) {
//                         resolve(); // 页面已关闭，直接结束
//                     } else {
//                         setTimeout(checkBlockInfo, 200); // 每 100 毫秒检查一次
//                     }
//                 };
//                 checkBlockInfo();
//             });
//             page.close();
//         } catch (error) {
//             console.error('请求失败，尝试重试:', error);
//             await new Promise(resolve => setTimeout(resolve, 5000)); // 延时 5 秒后重试
//             txList.unshift(item);
//         }
//     }

//     console.log('队列处理完成');
// }

// // getBalance('0x41995207fcf9372864b0f15534cb86cc304f1587', null, 1)

// async function getBlockInfo(response, address, key, blockNumber) {
//     const result = await response.json()
//     console.log(result)
//     const addressVoList = result.data.addressVoList
//     if (Array.isArray(addressVoList) && addressVoList.length > 0) {
//         let isHasMoney = false
//         for (let i = 0; i < addressVoList.length; i++) {
//             let addressType = addressVoList[i].addressType
//             if (addressType == "COMMON_ADDRESS") {
//                 isHasMoney = true
//                 break
//             }
//         }
//         let holderAddress = address
//         let amount = 0
//         if (isHasMoney) {
//             amount = 1
//         }
//         // 构造更新内容
//         const updateContent = {
//             $set: {
//                 balance: amount,
//                 blockNumber: blockNumber
//             }
//         };
//         if (key !== null) {
//             updateContent.$set.key = key;
//         }
//         const account = await AccountModel.findOneAndUpdate(
//             { address: holderAddress }, // 查询条件
//             updateContent, // 更新内容
//             { upsert: true, new: true } // 选项：upsert 为 true 表示如果不存在则插入新记录，new 为 true 表示返回更新后的文档
//         )
//         if (account) {
//             console.log('更新或创建成功:', account);
//         } else {
//             console.error('更新或创建失败:');
//         };
//     }
// }

// //从创世区块0开始遍历
// async function throughBlock(blockNumber) {
//     if (!blockNumber) { console.log('blockNumber is 0'); return false; };
//     for (var i = blockNumber; i > blockNum; i--) {
//         if (i != blockNumber) { page = 1 }
//         await getBlockTran(page, "eth", i);
//     };
// }

// throughBlock(20760631)
//20780319   20761081
// txList.push({ address: '0x0000000000000000000000000000000000000000', key: null, blockNumber: 1 })
// getBalance()