const { MongoClient } = require("mongodb");

// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);
const dbName = 'eth_accounts'; // 替换为您的数据库名称

const collectionName = 'eth-address-key'
const batchSize = 10000; // 每次查询的文档数量

async function main() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        let skip = 0;
        let hasMoreDocuments = true;

        while (hasMoreDocuments) {
            // 分页查询
            console.log(`Processing batch ${skip} to ${skip + batchSize}`);
            const cursor = collection.find({}, { projection: { address: 1, privateKey: 1, _id: 0 } }).skip(skip).limit(batchSize);
            const docs = await cursor.toArray();

            if (docs.length === 0) {
                hasMoreDocuments = false;
                break;
            }

            for (const doc of docs) {
                const address = doc.address;
                const firstChar = address[0].toLowerCase();

                if ('0' <= firstChar && firstChar <= 'f') {
                    const newCollectionName = `data${firstChar}.pkl`;
                    const targetCollection = db.collection(newCollectionName);

                    // 查找匹配的地址
                    const existingDoc = await targetCollection.findOne({ address: address });

                    if (!existingDoc) {
                        // 如果不存在，则跳过
                        console.log(`Document not exists in collection ${newCollectionName} with address ${address}`);
                    } else {
                        // 如果不存在，则插入新文档
                        await newCollection.insertOne({ address: address, privateKey: doc.privateKey, newEth: true });
                        console.log(`Inserted new document in collection ${newCollectionName} with address ${address}`);
                    }
                } else {
                    console.log(`Address ${address} does not start with a valid character`);
                }
            }

            skip += batchSize;
        }

        console.log('Processing completed.');
    } catch (error) {
        console.error('Error processing:', error);
    } finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}

async function main2() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        let skip = 0;
        let hasMoreDocuments = true;

        while (hasMoreDocuments) {
            // 分页查询
            console.log(`Processing batch ${skip} to ${skip + batchSize}`);
            const cursor = collection.find({}, { projection: { address: 1, privateKey: 1, _id: 0 } }).skip(skip).limit(batchSize);
            const batch = await cursor.toArray();

            if (batch.length === 0) {
                hasMoreDocuments = false;
                break;
            }
            // 按首字母分组
            const groupedDocs = {};
            for (const doc of batch) {
                if (!doc.address) continue;
                const firstLetter = doc.address[0].toLowerCase();
                if (firstLetter >= '0' && firstLetter <= 'f') {
                    if (!groupedDocs[firstLetter]) {
                        groupedDocs[firstLetter] = [];
                    }
                    groupedDocs[firstLetter].push(doc);
                }
            }
            for (const [firstLetter, docs] of Object.entries(groupedDocs)) {
                const collectionName = `data${firstLetter}.pkl`;
                const targetCollection = db.collection(collectionName);
                const addresses = docs.map(doc => { return doc.address; });
                // 筛选出在数据库中的地址
                const existingAddresses = await targetCollection.distinct('address', { address: { $in: addresses } });
                console.log(`existingAddresses (${firstLetter})= ${existingAddresses.length}`);
                if (existingAddresses.length > 0) {
                    const saveName = `data${firstLetter}`;
                    const saveNameTarget = db.collection(saveName);
                    // 筛选出的地址
                    const insertDocuments = docs.filter(doc => existingAddresses.has(doc));

                    // 执行批量插入操作
                    if (insertDocuments.length > 0) {
                        await saveNameTarget.insertMany(insertDocuments);
                    }
                }
            }

            skip += batchSize;
        }

        console.log('Processing completed.');
    } catch (error) {
        console.error('Error processing:', error);
    } finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}

main2().catch(console.error)