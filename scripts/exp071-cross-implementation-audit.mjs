import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";
import { Wallet, SigningKey, hashMessage, getBytes, verifyMessage } from "ethers";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const vectors=[{privateKey:"0".repeat(63)+"1",message:"EXP-071 cross implementation vector A"},{privateKey:"0".repeat(63)+"2",message:"EXP-071 cross implementation vector B"},{privateKey:"0".repeat(63)+"3",message:"EXP-071 cross implementation vector C"}];
const rows=[];
for(const [i,v] of vectors.entries()){
 const priv=getBytes("0x"+v.privateKey);
 const eKey=ec.keyFromPrivate(v.privateKey,"hex");
 const ePub=eKey.getPublic(true,"hex");
 const nPub=Buffer.from(secp256k1.publicKeyCreate(priv,true)).toString("hex");
 const ethersPub=SigningKey.computePublicKey("0x"+v.privateKey,true).slice(2).toLowerCase();
 const digest=hashMessage(v.message);
 const digestBytes=getBytes(digest);
 const eSig=eKey.sign(digest.slice(2),{canonical:true});
 const eSig64=Buffer.from(eSig.r.toArray("be",32).concat(eSig.s.toArray("be",32)));
 const nSig=secp256k1.ecdsaSign(digestBytes,priv);
 const eVer=ec.keyFromPublic(ePub,"hex");
 const eToNative=secp256k1.ecdsaVerify(eSig64,digestBytes,Buffer.from(nPub,"hex"));
 const nativeToE=eVer.verify(digest.slice(2),{r:ec.keyFromPrivate(v.privateKey,"hex").getPrivate().constructor(eSig.r),s:ec.keyFromPrivate(v.privateKey,"hex").getPrivate().constructor(eSig.s)});
 const nativeSignatureToE=eVer.verify(digest.slice(2),{r:eKey.getPrivate().constructor(nSig.signature.subarray(0,32).toString("hex"),16),s:eKey.getPrivate().constructor(nSig.signature.subarray(32,64).toString("hex"),16)});
 const wallet=new Wallet("0x"+v.privateKey);
 const walletSignature=await wallet.signMessage(v.message);
 const ethersAccepted=verifyMessage(v.message,walletSignature).toLowerCase()===wallet.address.toLowerCase();
 const tamperedRejected=verifyMessage(v.message+" tampered",walletSignature).toLowerCase()!==wallet.address.toLowerCase();
 rows.push({vector:i+1,compressedPublicKeysMatch:ePub===nPub&&nPub===ethersPub,ellipticSignatureVerifiedByNative:eToNative,ellipticSignatureVerifiedByElliptic:eVer.verify(digest.slice(2),eSig),nativeSignatureVerifiedByElliptic:nativeSignatureToE,nativeSignatureVerifiedByNative:secp256k1.ecdsaVerify(nSig.signature,digestBytes,Buffer.from(nPub,"hex")),ethersMessageSignatureVerified:ethersAccepted,tamperedMessageRejected:tamperedRejected,ellipticLowS:eSig.s.cmp(ec.n.shrn(1))<=0,nativeLowS:Buffer.compare(nSig.signature.subarray(32,64),Buffer.from(ec.n.shrn(1).toArray("be",32)))<=0});
}
const invalid="02"+"fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f";
let nativeInvalidRejected=false,ellipticInvalidRejected=false,ethersInvalidRejected=false;
try{nativeInvalidRejected=!secp256k1.publicKeyVerify(Buffer.from(invalid,"hex"));}catch{nativeInvalidRejected=true;}
try{ec.keyFromPublic(invalid,"hex");}catch{ellipticInvalidRejected=true;}
try{SigningKey.computePublicKey("0x"+invalid,true);}catch{ethersInvalidRejected=true;}
const checks={compressedPublicKeysMatch:rows.every(x=>x.compressedPublicKeysMatch),crossLibrarySignatureVerification:rows.every(x=>x.ellipticSignatureVerifiedByNative&&x.nativeSignatureVerifiedByElliptic),nativeSelfVerification:rows.every(x=>x.nativeSignatureVerifiedByNative),ellipticSelfVerification:rows.every(x=>x.ellipticSignatureVerifiedByElliptic),ethersMessageSignatureVerification:rows.every(x=>x.ethersMessageSignatureVerified),tamperedMessageRejected:rows.every(x=>x.tamperedMessageRejected),lowS:rows.every(x=>x.ellipticLowS&&x.nativeLowS),invalidPointRejected:nativeInvalidRejected&&ellipticInvalidRejected&&ethersInvalidRejected};
const pass=Object.values(checks).every(Boolean)&&rows.length===3;
const result={schema:"ecc-cross-implementation-audit/v1",experiment:"EXP-071",status:pass?"complete":"failed",curve:"secp256k1",scope:"cross-library public-key and signature validation only; no key recovery",implementations:["elliptic","secp256k1","ethers"],vectors:rows,invalidPoint:{nativeInvalidRejected,ellipticInvalidRejected,ethersInvalidRejected},checks,note:"Scalars 1, 2, 3 are public toy fixtures only; never production credentials."};
for(const f of ["research/ecc-acceptance/results/exp-071-cross-implementation-audit.json","research/ecc-gallery/data/exp-071-cross-implementation-audit.json"])fs.writeFileSync(path.join(root,f),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-071 · secp256k1 跨实现一致性审计","","- 实现：elliptic、secp256k1、ethers。","- 数据：3 组公开玩具测试向量（标量 1、2、3），不使用真实凭据。","- 范围：公钥编码一致性、签名交叉验签、篡改拒绝、low-S、无效点拒绝。","- 不进行私钥恢复或秘密标量搜索。","","| 验收项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"FAIL")+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。"];
for(const f of ["research/ecc-acceptance/reports/exp-071-cross-implementation-audit.md","research/ecc-gallery/reports/exp-071-cross-implementation-audit.md"])fs.writeFileSync(path.join(root,f),md.join("\n")+"\n");
console.log(JSON.stringify(result));if(!pass)process.exitCode=1;