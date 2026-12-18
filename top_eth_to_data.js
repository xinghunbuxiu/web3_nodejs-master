const { MongoClient } = require("mongodb");
// 连接数据库
const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
const client = new MongoClient(uri);
var db;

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
async function checkLocal(addresses) {
    try {
        for (const address of addresses) {
            const result = address.slice(2).toLowerCase()
            const firstChar = result[0];
            if (firstChar >= '0' && firstChar <= 'f') {
                const newCollectionName = `data${firstChar}.pkl`;
                const targetCollection = db.collection(newCollectionName);

                // 查找匹配的地址
                const existingDoc = await targetCollection.findOne({ address: result });

                if (!existingDoc) {
                    await targetCollection.insertOne({ result });
                    console.log('插入成功:', result);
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

async function main() {
    await connectToDatabase();
    const topEthBsc = db.collection('topEthBsc');
    const cursor = topEthBsc.find({})
    const batch = await cursor.toArray();
    const addresses = batch.map(item => item.address);
    await checkLocal(addresses);

}

main()