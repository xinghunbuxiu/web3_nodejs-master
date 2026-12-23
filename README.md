# 使用nodejs 爬取以太坊区块链数据

## 技术栈：node mongodb mongoose web3 pm2

> **目的:** 获取以太坊网络上边(所有)钱包的余额数量,交易数量等数据.(其实也可以用web3抓取数据,然后保存到自己数据库,做一个自己的区块链浏览器)  

> **思路:** 
1.通过infura的接口(也可以自己下载geth客户端,然后自己作为一个节点,暴露api给web3),连接到以太坊主网络.    
2.通过web3.eth.getBlock方法遍历所有的区块,并将遍历过的区块保存在mongodb.     
3.在这个区块中遍历所有的transactions(web3.eth.getTransaction).   
4.然后再获取所有的transaction中交易双方的地址(from和to),这样就能收集到区块中所有有交易的以太坊钱包地址,将其保存在mongodb以便之后使用.   
5.然后使用web3.eth.getBalance方法获取所有地址的余额,并将其保存至数据库.

## 核心代码

**预先准备:**
安装好nodejs,mongodb,  
然后：
npm i -S web3
npm i -S mongoose

**app.js代码:**
```javascript    
let Web3 = require('web3'),
		web3,
		mongoose = require('mongoose'),
		AccountModel = require('./accountmodel.js'),
		infura_live = 'https://mainnet.infura.io/v3/<你自己的appid>';
if( typeof web3 !== 'undefined'){
	web3 = new Web3(web3.currentProvider);
}else{
	web3 = new Web3(new Web3.providers.HttpProvider(infura_live));
}
function toEth(res){
	if(typeof res == 'number')return (res/(10**18)).toFixed(8);
}

//新增账户地址
function addNewAccount(newAddress){
	return new Promise((resolve,reject)=>{
		AccountModel.find({address:newAddress},(err,docs)=>{
			if(err) return console.log(err)
			if(docs.length!=0){
				console.log('address:'+newAddress+' exists!');
				resolve();
			}else{
				new AccountModel({
					address:newAddress
				}).save((err,doc)=>{
					if(err) return console.log('save failed.');
						console.log('AccountModel %s save succeed.',newAddress);
						resolve();
				});
			}
		})
	})
}
//检查当前区块是否已经获取过了
function checkBlock(newBlock){
	return new Promise((resolve,reject)=>{
		AccountModel.find({$where:'this.block!=undefined'},(err,doc)=>{
			if(err) return console.log(err);
			if(doc.length==0){
				AccountModel.create({block:0},(err,doc)=>{
					console.log('initial block to 0.')
				})
				resolve({
					curBlock:0,
					canContinue:true
				})
			}else{
			resolve( {
				curBlock:doc[0].block,
				canContinue:newBlock>doc[0].block
			});
		}
	})
})
}
//更新最新区块
function updateBlock(newBlock){
	return new Promise((resolve,reject)=>{
		AccountModel.update({$where:'this.block!=undefined'},{block:newBlock},(err,doc)=>{
			if(err) return console.log(err)
			console.log('updateBlock succeed: ',newBlock);
			resolve();
		})
	})
}

var allTransactions = [];
var startBlock = 0;//可以自己指定,开始的几万个区块都没有什么交易
var latest = 5995950;//可以直接用web3.eth.getBlock('latest',.... 获取最新的区块
var endBlock = 10000;
(async function(){
	console.log('started async function...');
	for(var a = start; a < startBlock + endBlock; a++){
		console.log('fetch block:',a);
		var can = await checkBlock(a);
		//如果当前区块已经获取过了，则直接跳过
		if(!can.canContinue){
			console.log('skip this block');
			continue
		}
		//更新已获取区块
		await updateBlock(a);
		//获取这个块的内容
		await new Promise((resolve,reject)=>{
			web3.eth.getBlock(a,(err,res)=>{
				if(err){
					return {err:err,block:a};
				}else{
					//res.transactions 即为这个块含有的所有交易hash
					console.log('transactions:',JSON.stringify(res.transactions));
					var txs = res.transactions;
					//如果没有transaction，则直接跳过这个块
					if(txs.length==0){
						console.log('no txs,skip this block.')
						resolve();
					}else{
						//异步继发遍历所有交易hash
						(async function(){
							var allAddress = [];
							for(let o = 0; o < txs.length; o++){
								console.log('fetch txs:',txs[o]);
								await new Promise((resolve,reject)=>{
									web3.eth.getTransaction(txs[o],(err,res)=>{
										if(err) {
											return {err:err,block:a,transaction:allTransactions[o]}
										}else{
											allAddress.push(res.from);
											allAddress.push(res.to);
										};
										//每获取到一个txs的时候，就去抓取这个transaction中的from,to数据，即交易的发送方和接收方.异步继发储存在mongodb.
										(async function(){
											for(let p = 0; p < allAddress.length; p++){
												console.log('add new Address:',allAddress[p]);
												if(allAddress[p] =='undefined') {
													console.log('skip undefined address:',allAddress[p]);
													continue;
												}
												await addNewAccount(allAddress[p]);
										}
										}());
										resolve();
									})
								})
							}
						}());
						resolve();
					}
				}
			});
		})
	}
})();


//获取每一个地址的ether数量
function getBalance(){
AccountModel.find({$where:'this.address!=undefined'},(err,docs)=>{
if(err) return console.log(err);
	console.log(docs.length);
	(async function(){
		for(let a = 0; a < docs.length; a++){
			var addr = docs[a].address;
			console.log('check addr:',addr);
			var bal = await checkBalance(addr);
			if(bal){
				console.log('skip this addr.');
				continue
			}
			console.log('get balance of ',addr,'total:',docs.length,'now:',a);
			await new Promise((resolve,reject)=>{
				web3.eth.getBalance(addr,(err,doc)=>{
					var ether = toEth(doc-0);
					AccountModel.update({address:addr},{balance:ether},(err,doc)=>{
						if(err) return console.log(err);
						console.log('set balance %s of %s succeed.',ether,addr);
						resolve();
					})
				});
			});
		};
		console.log('finished get balance.....')
	}());
})
}
// getBalance()
```  
**accountmodel.js代码**
```javascript
let mongoose = require('mongoose');
//链接到mongodb的eth_accounts数据库
mongoose.connect('mongodb://127.0.0.1:27017/eth_accounts',{ useNewUrlParser: true },(err)=>{
	console.log('connected to mongodb.');
});
//创建一个Schema
var AccountSchema = new mongoose.Schema({
	number:Number,
	address:String,
	balance:String,
	txs:Number,
	block:Number
})

//创建并导出模型
AccountModel = mongoose.model('AccountModel',AccountSchema);
module.exports = AccountModel;
```

## 确保开启mongodb之后   
pm2 start app.js

web3.eth.accounts.create();
> {
    address: "0xb8CE9ab6943e0eCED004cDe8e3bBed6568B2Fa01",
    privateKey: "0x348ce564d427a3311b6536bbcff9390d69395b06ed6c486954e971d960fe8709",
    signTransaction: function(tx){...},
    sign: function(data){...},
    encrypt: function(password){...}
}

web3.eth.accounts.create('2435@#@#@±±±±!!!!678543213456764321§34567543213456785432134567');
> {
    address: "0xF2CD2AA0c7926743B1D4310b2BC984a0a453c3d4",
    privateKey: "0xd7325de5c2c1cf0009fac77d3d04a9c004b038883446b065871bc3e831dcd098",
    signTransaction: function(tx){...},
    sign: function(data){...},
    encrypt: function(password){...}
}

web3.eth.accounts.create(web3.utils.randomHex(32));
> {
    address: "0xe78150FaCD36E8EB00291e251424a0515AA1FF05",
    privateKey: "0xcc505ee6067fba3f6fc2050643379e190e087aeffe5d958ab9f2f3ed3800fa4e",
    signTransaction: function(tx){...},
    sign: function(data){...},
    encrypt: function(password){...}
}
0x4c0883a69102937d6231471b5dbb6204fe5129617082792ae468d01a3f362318
0x2c7536E3605D9C16a7a3D7b1898e529396a65c23


web3.eth.personal.importRawKey("cd3376bb711cb332ee3fb2ca04c6a8b9f70c316fcdf7a1f44ef4c7999483295e", "password1234")
.then(console.log);
> "0x8f337bf484b2fc75e4b0436645dcc226ee2ac531"


0xfad9c8855b740a0b7ed4c221dbad0f33a83a49cad6b3fe8d5817ac83d38b6a19

0x96216849c49358B10257cb55b28eA603c874b05E


   address: '0x85D70633b90e03e0276B98880286D0D055685ed7',
    privateKey: '0xbce9b59981303e76c4878b1a6d7b088ec6b9dd5c966b7d5f54d7a749ff683387'
	
0xa760Cb2169e7004b1d1A5f89Db8722c052Bb75E0

c0fa1bc00531bd78ef38c628449c5102aeabd49b5dc3a2a516ea6ea959d6658e


	
c4bbcb1fbec99d65bf59d85c8cb62ee2db963f0fe106f483d9afa73bd4e39a8a
 0xDCCD62d450c645f6437680b8A4DaA098396DcE0e

 
23d4a09295be678b21a5f1dceae1f634a69c1b41775f680ebf8165266471401b
 0xCFcb12D849569A3d1Cf971721665B2dCe0279A91

 0x1dcc4de8dec75d7aab85b567b6ccd41ad312451b948a7413f0a142fd40d49347
 0xedB522Ff113107F5fAe9675CF70c0dc3E61daCE8

 the truth is out there
711cb5698b6143e1472328f00d972ff4968b005f6cb975bbfa132a91ede84877
 0x45634c4A3D7fA105699c0F88cfc95A153A139Bcb 
 0.00000000000001

 0x2a260a110bc7b03f19C40a0BD04FF2C5DCB57594
 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
 
 0xCFcb12D849569A3d1Cf971721665B2dCe0279A91
 23d4a09295be678b21a5f1dceae1f634a69c1b41775f680ebf8165266471401b

 0xDCCD62d450c645f6437680b8A4DaA098396DcE0e
 c4bbcb1fbec99d65bf59d85c8cb62ee2db963f0fe106f483d9afa73bd4e39a8a


 0x6C28FF7e26a22457AEf510FBe352e2b69346c626
 a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3

 
0xfb35AD702E715E61A3F362C62DA7C1BD235102FC
5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8

0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470
0x9cce34f7ab185c7aba1b7c8140d620b4bda941d6 MetaWar

Address: 0xf7656eeec49cc7c2dbee3c08c9f203b25f093cdf
Private Key: 0xd4e56740f876aef8c010b86a40d5f56745a118d0906a34e69aec8c0db1cb8fa3

Address: 0x8bbf1067d97e0601a649f940da899b67fef1d36e
Private Key: 0x11bbe8db4e347b4e8c937c1c8370e4b5ed33adb3db69cbdb7a38e1e50b1b82fa

Address: 0x1ef9b1562368485b6411bc6bfbee1c126ceb6225
Private Key: 0x41941023680923e0fe4d74a34bdac8141f2540e3ae90623718e47d66d1ca4a2d

Address: 0x1f4fd9e20b651e916b337595d0ec3bd0852b72d4
Private Key: 0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee

79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798=== 
0xC8C432A9180a6494e97747E263F58Ee82132289E: 0.000000000000008028 ETH

fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364140
0x80C0dbf239224071c59dD8970ab9d542E3414aB2:

key=fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd036411d=== 0x1a7a11C766A414B66F9C4D59a36D7e730E4Bca1D: 0.000006976186090208 ETH

key=ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb=== 0x8d362265D763Ac90aC94DC7e90DEc2A5E53387cA: 0.00000000000001761 ETH

bscBalance for key=23d4a09295be678b21a5f1dceae1f634a69c1b41775f680ebf8165266471401b=== 0xCFcb12D849569A3d1Cf971721665B2dCe0279A91: 0.000000000000003717 ETH

bscBalance for kfey=e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855=== 0x41aD2bc63A2059f9b623533d87fe99887D794847: 0.000000000000008552 ETH
bscBalance for key=6ac3c336e4094835293a3fed8a4b5fedde1b5e2626d9838fed50693bba00af0e=== 0xa691f7C98FC3679ee70aB3C599631a5Bd7d6Db96: 0.000001575 ETH
bscBalance for key=6ac3c336e4094835293a3fed8a4b5fedde1b5e2626d9838fed50693bba00af0e=== 0xa691f7C98FC3679ee70aB3C599631a5Bd7d6Db96: 0.000001575 ETH
bscBalance for key=9999999999999999999999999999999999999999999999999999999999999999=== 0x0D8e461687b7D06f86EC348E0c270b0F279855F0: 0.00000000000000173 ETH
ethBalance for key=8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92=== 0x80E8816651790d4D6C187eeF09F90B7A19408BB8: 0.00000000000002894 ETH

bscBalance for key=a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e=== 0x12Efa56d89E9aE1846Fd6FffE8E3Cf93F6503b1D: 0.000000000000012113 ETH

key=1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef=== 0x1Be31A94361a391bBaFB2a4CCd704F57dc04d4bb: 0.000000000000014695 bsc

Balance for key=fad9c8855b740a0b7ed4c221dbad0f33a83a49cad6b3fe8d5817ac83d38b6a19=== 0x96216849c49358B10257cb55b28eA603c874b05E: 0.000000000000014463 bsc

Balance for key=6e71edae12b1b97f4d1f60370fef10105fa2faae0126114a169c64845d6126c9=== 0x029b443E1607021C61058Cc1bBf07107185Cb808: 0.000000000000006278 eth


Accounts
Account #0: 0xf39Fd6e5laad88F6F4ce6aB8827279cffFb92266 (10000 ETH)Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
Account #1: 0x70997970C51812dc3A010c7d01b50e0d17dc79c8 (10000 ETH)Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
Account #2: 0x3C44cdpdB6a900fa2b585dd299e03d12FA4293BC (10000 ETH)Private Key: 0x5de41llafala4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
Account #3: 0x90F79bf6EB2c4f870365E785982E1f101E93b906 (10000 ETH)Private Key: 0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6
Balance for key=6e71edae12b1b97f4d1f60370fef10105fa2faae0126114a169c64845d6126c9=== 0x029b443E1607021C61058Cc1bBf07107185Cb808: 0.000000000000006278 eth

key=483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8=== 0x117DF8E640fbe7d0C842ff67021a9a113546bC59: 0.000000000000002 eth

Balance for key=c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470=== 0x9cce34F7aB185c7ABA1b7C8140d620B4BDA941d6: 0.000000000000000868 eth

key=e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855=== 0x41aD2bc63A2059f9b623533d87fe99887D794847: 0.000000000000000037 eth



求解 先求出公钥匙 - offset 求出最后一个点 作为p1

随机找一组数 计算出最后一个点 作为p2

使用P1-p2	那么得到的结果便是两组数的差异 那么p2 是我自己构造的 k 是 已知的，那么如果知道了 两者之差 变可以求出P1 的 k

## ECC Research Lab（持续实验目录）

实验 01–026 的固定导航与展示页位于 [research/ecc-gallery/index.html](research/ecc-gallery/index.html)。本轮新增 EXP-026：Ripley K/L 累积空间统计，使用 2,648 个唯一公开坐标、32 个累计半径、199 组 Pilot 与 499 组独立 Calibration；CI 结果以工作流运行记录和生成的 JSON artifact 为准。研究仅涉及公开坐标的空间统计，不进行私钥或秘密标量反推。

- 复算脚本：[scripts/exp026-ripley-kl-global.mjs](scripts/exp026-ripley-kl-global.mjs)
- 工作流：[.github/workflows/ecc-ripley-kl.yml](.github/workflows/ecc-ripley-kl.yml)
- Gallery：[ECC Research Lab](research/ecc-gallery/index.html#exp026)


EXP-027 extends the Ripley K/L cumulative spatial test to radius 0.25 with 50 cumulative radii, preserving the EXP-005 unique-coordinate fixture and Renderer Profile v1. See [the experiment report](research/ecc-acceptance/reports/exp-027-ripley-kl-extended.md), [reproduction script](scripts/exp027-ripley-kl-extended.mjs), and [gallery](research/ecc-gallery/index.html#exp027).


## ECC Research EXP-027

- [EXP-027 扩展半径 Ripley K/L 全曲线报告](research/ecc-acceptance/reports/exp-027-ripley-kl-extended.md)
- [EXP-027 Gallery 展示数据 JSON](research/ecc-gallery/data/exp-027-ripley-kl-extended.json)
- [ECC 实验展示页](https://34dcbb80.ecc-research-gallery.pages.dev/#exp027)


## ECC Research EXP-028

- [EXP-028 多尺度区域强度检验报告](research/ecc-acceptance/reports/exp-028-multiscale-quadrat.md)
- [EXP-028 复算结果 JSON](research/ecc-gallery/data/exp-028-multiscale-quadrat.json)
- [ECC 实验展示页](https://research-ecc-math-validation.ecc-research-gallery.pages.dev/#exp028)


## ECC Research EXP-029

- [EXP-029 多相位多方向检验报告](research/ecc-acceptance/reports/exp-029-multiphase-quadrat.md)
- [EXP-029 结果 JSON](research/ecc-acceptance/results/exp-029-multiphase-quadrat.json)
- [ECC Gallery EXP-029](https://research-ecc-math-validation.ecc-research-gallery.pages.dev/#exp029)

## ECC Research EXP-030

- [EXP-030 方向性成对空间结构检验报告](research/ecc-acceptance/reports/exp-030-directional-pair-anisotropy.md)
- [EXP-030 结果 JSON](research/ecc-acceptance/results/exp-030-directional-pair-anisotropy.json)
- [ECC Gallery EXP-030](https://research-ecc-math-validation.ecc-research-gallery.pages.dev/#exp030)
