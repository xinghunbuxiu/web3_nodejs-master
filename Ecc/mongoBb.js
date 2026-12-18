const express = require("express");
const { MongoClient } = require("mongodb");
const maxXY = BigInt('0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff');
const xyScale = BigInt('0xfff00000000000000000000000000000000000000000000000000000000000');
const scaleFactor = maxXY / xyScale;
// 连接数据库
// const uri = 'mongodb://127.0.0.1:27017/eth_accounts';
// const client = new MongoClient(uri);
// client.connect();
// const dbName = 'eth_accounts'; // 替换为您的数据库名称
// const db = client.db(dbName);
let app = express();
// index.html 首页
app.use("/", express.static("./"));
// 获取GET请求的search 
let url = require("url");
/* 获取POST请求的search  */
let bobyParser = require("body-parser");
app.use(bobyParser.urlencoded({ extended: false }));

app.get("/find", async (req, res) => {
    let query = url.parse(req.url, true).query;
    let pointXy = query.point || null;
    console.log(pointXy);
    let point = JSON.parse(pointXy);
    const p = point.result ? point.result : point
    let x = BigInt(p.x) / xyScale;

    let y = BigInt(p.y) / xyScale;
    const points = await findPoint(Number(x), Number(y))
    console.log(points);
    res.json(points)
});
async function findPoint(x1, y1) {
    console.log(x1, y1);
    const collectionName = 'eth-point_twice'
    const collection = db.collection(collectionName);
    const result = await collection.find({
        scaleX: x1,
        scaleY: y1
    }).toArray();
    return result;
}
console.log('监听', 3000)
// 运行服务器   监听127.0.0.1:300端口 (端口号可以任意改)
app.listen(3000);