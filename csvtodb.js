const { MongoClient } = require("mongodb");

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);

var tables = [
    'accountmodels',
    'accountmodels1',
]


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

async function processTempCollectionAndInsertIntoMainCollection(db, collectionName, tempCollectionName) {
    const collection = db.collection(collectionName);
    const tempCollection = db.collection(tempCollectionName);

    const batchSize = 50000;
    let skip = 0;
    let hasMoreData = true;
    // 查询 tempCollection 的文档总数
    const globalUniqueAddresses = new Set();
    var startTime = (new Date()).getTime()
    while (hasMoreData) {
        console.log(`Processing batch ${skip} to ${skip + batchSize}`);
        const batch = await tempCollection.find().skip(skip).limit(batchSize).toArray();

        if (batch.length === 0) {
            hasMoreData = false;
            break;
        }

        // 在当前批次中去重
        const batchUniqueAddresses = new Set(batch.map(doc => doc.address));

        // 合并到全局去重集合
        batchUniqueAddresses.forEach(address => globalUniqueAddresses.add(address));

        skip += batchSize;
    }
    // 批量插入去重后的数据
    const docsToInsert = Array.from(globalUniqueAddresses).map(address => ({ address, key: '' }));
    await collection.insertMany(docsToInsert);
    var runTime = (new Date()).getTime() - startTime
    console.log(`批量更新耗时：${runTime}ms`)
    console.log(`Inserted ${globalUniqueAddresses.size} unique addresses into the collection.`);
}

async function processTempCollectionAndInsertIntoMainCollection1(db, collectionName) {
    const collection = db.collection(collectionName);
    // 查询 tempCollection 的文档总数
    const globalUniqueAddresses = new Set();

    for (const table of tables) {
        const tempCollection = db.collection(table);

        const batch = await tempCollection.find().toArray()
        // 在当前批次中去重
        const batchUniqueAddresses = new Set(batch.map(doc => doc.address));

        // 合并到全局去重集合
        batchUniqueAddresses.forEach(address => globalUniqueAddresses.add(address));
    }
    var startTime = (new Date()).getTime()
    // 批量插入去重后的数据
    const docsToInsert = Array.from(globalUniqueAddresses).map(address => ({ address, key: '' }));
    await collection.insertMany(docsToInsert);
    var runTime = (new Date()).getTime() - startTime
    console.log(`批量更新耗时：${runTime}ms`)
    console.log(`Inserted ${globalUniqueAddresses.size} unique addresses into the collection.`);
}

async function processTempCollectionAndInsertIntoMainCollection2(db, from, to) {
    const collection = db.collection(from);
    const toCollection = db.collection(to);

    const batchSize = 50000;
    let skip = 0;
    let hasMoreData = true;
    // 查询 tempCollection 的文档总数
    const globalUniqueAddresses = new Set();
    var startTime = (new Date()).getTime()
    while (hasMoreData) {
        console.log(`Processing batch ${skip} to ${skip + batchSize}`);
        const batch = await collection.find().skip(skip).limit(batchSize).toArray();

        if (batch.length === 0) {
            hasMoreData = false;
            break;
        }
        // 获取所有需要更新的 address
        const addressesToUpdate = batch.map(doc => `0x${doc.address}`);

        // 批量查询哪些 address 已经存在于 toCollection 中
        const existingAddresses = await toCollection.distinct('address', { address: { $in: addressesToUpdate } });
        console.log(`existingAddresses= ${existingAddresses.length}`);
        if (existingAddresses.length > 0) {
            // 构建更新操作
            const updateOperations = batch.filter(doc => existingAddresses.includes(`0x${doc.address}`)).map(doc => ({
                updateOne: {
                    filter: { address: `0x${doc.address}` },
                    update: { $set: { key: doc.id } },
                }
            }));

            // 执行批量更新操作
            await toCollection.bulkWrite(updateOperations);
        }

        skip += batchSize;
    }
    var runTime = (new Date()).getTime() - startTime
    console.log(`批量更新耗时：${runTime}ms`)
    console.log(`Inserted ${globalUniqueAddresses.size} unique addresses into the collection.`);
}

async function processTempCollectionAndInsertIntoMainCollection3(db, from) {
    const collection = db.collection(from);

    const batchSize = 100000;
    let skip = 0;
    let hasMoreData = true;

    // 查询 tempCollection 的文档总数
    const globalUniqueAddresses = new Set();
    var startTime = (new Date()).getTime();

    while (hasMoreData) {
        console.log(`Processing batch ${skip} to ${skip + batchSize}`);
        const batch = await collection.find().skip(skip).limit(batchSize).toArray();

        if (batch.length === 0) {
            hasMoreData = false;
            break;
        }

        // 获取所有需要更新的 address
        const addressesToUpdate = batch.map(doc => {
            const address = doc.address;
            if (address && typeof address === 'string') {
                if (address.startsWith('0x')) {
                    return address.slice(2); // 去掉前缀 "0x"
                } else {
                    return address
                }
            }
            null
        }).filter(address => address !== null && address !== 'undefined'); // 去掉前缀 "0x"

        // 按首字母分组
        const groupedAddresses = {};
        for (const address of addressesToUpdate) {
            if (!address) continue;
            const firstLetter = address.charAt(0).toLowerCase();
            if (firstLetter >= '0' && firstLetter <= 'f') {
                if (!groupedAddresses[firstLetter]) {
                    groupedAddresses[firstLetter] = [];
                }
                groupedAddresses[firstLetter].push(address);
            }
        }

        // 遍历分组并将数据插入到对应的表中
        for (const [firstLetter, addresses] of Object.entries(groupedAddresses)) {
            const collectionName = `data${firstLetter}.pkl`;
            const targetCollection = db.collection(collectionName);

            // 筛选出不在数据库中的地址
            const existingAddresses = await targetCollection.distinct('address', { address: { $in: addresses } });
            console.log(`existingAddresses (${firstLetter})= ${existingAddresses.length}`);

            // 筛选出不在数据库中的地址
            const nonExistingAddresses = addresses.filter(address => !existingAddresses.includes(address));

            // 构建插入操作
            const insertDocuments = nonExistingAddresses.map(address => ({
                address: address,
                key: null // 根据实际情况设置初始值
            }));

            // 执行批量插入操作
            if (insertDocuments.length > 0) {
                await targetCollection.insertMany(insertDocuments);
            }
        }

        skip += batchSize;
    }

    var runTime = (new Date()).getTime() - startTime;
    console.log(`批量更新耗时：${runTime}ms`);
    console.log(`Inserted ${globalUniqueAddresses.size} unique addresses into the collection.`);
}


async function processTempCollectionAndInsertIntoMainCollection4(db, from) {
    const collection = db.collection(from);

    const batchSize = 50000;
    let skip = 0;
    let hasMoreData = true;
    // 查询 tempCollection 的文档总数
    const globalUniqueAddresses = new Set();
    var startTime = (new Date()).getTime()
    while (hasMoreData) {
        console.log(`Processing batch ${skip} to ${skip + batchSize}`);
        const batch = await collection.find().skip(skip).limit(batchSize).toArray();

        if (batch.length === 0) {
            hasMoreData = false;
            break;
        }
        // 获取所有需要更新的 address
        const addressesToUpdate = batch
            .map(doc => doc.address)
            .filter(address => address && typeof address === 'string' && address.startsWith('0x'))
            .map(address => address.slice(2));

        // 按首字母分组
        const groupedAddresses = addressesToUpdate.reduce((acc, address) => {
            const firstLetter = address.charAt(0).toLowerCase();
            if (firstLetter >= '0' && firstLetter <= 'f') {
                if (!acc[firstLetter]) {
                    acc[firstLetter] = [];
                }
                acc[firstLetter].push(address);
            }
            return acc;
        }, {});

        // 并行处理每个分组
        await Promise.all(Object.entries(groupedAddresses).map(async ([firstLetter, addresses]) => {
            const collectionName = `data${firstLetter}.pkl`;
            const targetCollection = db.collection(collectionName);

            // 筛选出已存在的地址
            const existingAddresses = await targetCollection.distinct('address', { address: { $in: addresses } });
            console.log(`existingAddresses (${firstLetter})= ${existingAddresses.length}`);

            if (existingAddresses.length > 0) {
                // 构建更新操作
                const updateOperations = batch.filter(doc => existingAddresses.includes(doc.address)).map(doc => ({
                    updateOne: {
                        filter: { address: doc.address },
                        update: { $set: { key: doc.privateKey } },
                    }
                }));

                // 执行批量更新操作
                await targetCollection.bulkWrite(updateOperations);
            }
        }));

        skip += batchSize;
    }
    var runTime = (new Date()).getTime() - startTime
    console.log(`批量更新耗时：${runTime}ms`)
    console.log(`Inserted ${globalUniqueAddresses.size} unique addresses into the collection.`);
}

async function mergingData() {
    try {
        const db = await connectToDatabase();
        const collectionName = 'accountmodels';
        const tempCollectionName = 'temp_accountmodels';

        await processTempCollectionAndInsertIntoMainCollection(db, collectionName, tempCollectionName);
        console.log('All documents processed and inserted successfully.');
    } catch (error) {
        console.error('Error processing and inserting documents:', error);
    }
};

async function mergingData1() {
    try {
        const db = await connectToDatabase();
        const collectionName = 'accountmodels2';
        await processTempCollectionAndInsertIntoMainCollection1(db, collectionName);
        console.log('All documents processed and inserted successfully.');
    } catch (error) {
        console.error('Error processing and inserting documents:', error);
    }
};

async function mergingData4() {
    try {
        const db = await connectToDatabase();
        const keys_record1 = 'eth-address-key';

        await processTempCollectionAndInsertIntoMainCollection4(db, keys_record1);
        console.log('All documents processed and inserted successfully.');
    } catch (error) {
        console.error('Error processing and inserting documents:', error);
    }
};

// mergingData3 合并排重
async function mergingData3() {
    try {
        const db = await connectToDatabase();
        const from = 'dataF.pkl';
        await processTempCollectionAndInsertIntoMainCollection3(db, from);
        console.log('All documents processed and inserted successfully.');
    } catch (error) {
        console.error('Error processing and inserting documents:', error);
    }
};
// mergingData()
mergingData4()