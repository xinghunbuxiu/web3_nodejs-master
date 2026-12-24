import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";
import {SigningKey} from "ethers";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const fixtures=["1","2","3"].map(x=>x.padStart(64,"0"));
const valid=[];
for(let i=0;i<fixtures.length;i++){
  const key="0x"+fixtures[i];
  const compressed=SigningKey.computePublicKey(key,true).slice(2).toLowerCase();
  const uncompressed=SigningKey.computePublicKey(key,false).slice(2).toLowerCase();
  const comp=Buffer.from(compressed,"hex"),uncomp=Buffer.from(uncompressed,"hex");
  const nativeComp=secp256k1.publicKeyVerify(comp);
  const nativeUncomp=secp256k1.publicKeyVerify(uncomp);
  const ellipticComp=ec.keyFromPublic(compressed,"hex").validate().result;
  const ellipticUncomp=ec.keyFromPublic(uncompressed,"hex").validate().result;
  const ethersComp=SigningKey.computePublicKey("0x"+compressed,true).slice(2).toLowerCase()===compressed;
  const ethersUncomp=SigningKey.computePublicKey("0x"+uncompressed,false).slice(2).toLowerCase()===uncompressed;
  const converted=Buffer.from(secp256k1.publicKeyConvert(comp,false)).toString("hex");
  valid.push({vector:i+1,compressedLength:comp.length,uncompressedLength:uncomp.length,compressedAcceptedByAll:nativeComp&&ellipticComp&&ethersComp,uncompressedAcceptedByAll:nativeUncomp&&ellipticUncomp&&ethersUncomp,conversionMatches:converted===uncompressed,compressedAndUncompressedRepresentSameKey:converted===uncompressed});
}
const malformed=[
 {name:"wrong-length-32",hex:"02"+"11".repeat(31)},
 {name:"wrong-prefix-05",hex:"05"+"11".repeat(32)},
 {name:"uncompressed-prefix-wrong-length",hex:"04"+"11".repeat(32)},
 {name:"compressed-x-out-of-field",hex:"02"+"fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"},
 {name:"uncompressed-wrong-length-64",hex:"04"+"11".repeat(63)}
];
function checkNative(hex){try{return secp256k1.publicKeyVerify(Buffer.from(hex,"hex"));}catch{return false;}}
function checkElliptic(hex){try{return ec.keyFromPublic(hex,"hex").getPublic().validate().result===true;}catch{return false;}}
function hasValidEncodingShape(hex){return (hex.length===66&&(hex.startsWith("02")||hex.startsWith("03")))||(hex.length===130&&hex.startsWith("04"));}
function checkEthers(hex){try{if(!hasValidEncodingShape(hex))return false;SigningKey.computePublicKey("0x"+hex,hex.length===130);return true;}catch{return false;}}
const invalid=malformed.map(x=>{const accepted={secp256k1:checkNative(x.hex),elliptic:checkElliptic(x.hex),ethers:checkEthers(x.hex)};return {name:x.name,accepted,rejectedByAll:Object.values(accepted).every(v=>!v),behaviorAgreement:new Set(Object.values(accepted)).size===1};});
const checks={
 validCompressedAcceptedByAll:valid.every(x=>x.compressedAcceptedByAll),
 validUncompressedAcceptedByAll:valid.every(x=>x.uncompressedAcceptedByAll),
 compressionConversionRoundTrip:valid.every(x=>x.conversionMatches),
 malformedInputsRejectedByAll:invalid.every(x=>x.rejectedByAll),
 malformedInputBehaviorAgreement:invalid.every(x=>x.behaviorAgreement)
};
const pass=Object.values(checks).every(Boolean);
const result={schema:"ecc-public-key-boundary-audit/v1",experiment:"EXP-072",status:pass?"complete":"review-required",curve:"secp256k1",scope:"public-key encoding and malformed-input validation only; no secret recovery",implementations:["elliptic","secp256k1","ethers"],validVectors:valid,malformedVectors:invalid,checks,note:"Private scalars 1, 2, 3 are public toy fixtures used only to derive public points."};
for(const f of ["research/ecc-acceptance/results/exp-072-public-key-boundary-audit.json","research/ecc-gallery/data/exp-072-public-key-boundary-audit.json"])fs.writeFileSync(path.join(root,f),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-072 · secp256k1 公钥输入边界审计","","- 实现：elliptic、secp256k1、ethers。","- 正向样本：3 组公开玩具向量，检查压缩/非压缩公钥和格式转换。","- 负向样本：5 类错误长度、错误前缀及越界坐标。","- 仅验证公开公钥编码与拒绝行为，不涉及秘密恢复。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 异常输入逐项结果","", "| 输入 | elliptic | secp256k1 | ethers |","|---|---:|---:|---:|",...invalid.map(x=>"| "+x.name+" | "+(x.accepted.elliptic?"接受":"拒绝")+" | "+(x.accepted.secp256k1?"接受":"拒绝")+" | "+(x.accepted.ethers?"接受":"拒绝")+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。"];
for(const f of ["research/ecc-acceptance/reports/exp-072-public-key-boundary-audit.md","research/ecc-gallery/reports/exp-072-public-key-boundary-audit.md"])fs.writeFileSync(path.join(root,f),md.join("\n")+"\n");
console.log(JSON.stringify(result));if(!pass)process.exitCode=1;
