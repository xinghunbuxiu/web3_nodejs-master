import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const hex32=n=>n.toString(16).padStart(64,"0");
const strictSec1CompressedGuard=bytes=>{
  if(!(Buffer.isBuffer(bytes)||bytes instanceof Uint8Array))return {accepted:false,reason:"type"};
  if(bytes.length!==33)return {accepted:false,reason:"length"};
  const raw=Buffer.from(bytes);
  if(raw[0]!==2&&raw[0]!==3)return {accepted:false,reason:"prefix"};
  const x=BigInt("0x"+raw.subarray(1).toString("hex"));
  if(x>=P)return {accepted:false,reason:"x-out-of-field"};
  return {accepted:true,reason:null};
};
const canonical=[1n,2n,3n].map(k=>({name:"public-fixture-"+k,bytes:secp256k1.publicKeyCreate(Buffer.from(hex32(k),"hex"),true)}));
const malformed=[
  {name:"x-equals-p",bytes:Buffer.from("02"+hex32(P),"hex"),reason:"x-out-of-field"},
  {name:"x-equals-p-plus-one",bytes:Buffer.from("03"+hex32(P+1n),"hex"),reason:"x-out-of-field"},
  {name:"wrong-prefix",bytes:Buffer.from("04"+hex32(1n),"hex"),reason:"prefix"},
  {name:"short-input",bytes:Buffer.from("02"+hex32(1n).slice(0,62),"hex"),reason:"length"},
  {name:"long-input",bytes:Buffer.from("02"+hex32(1n)+"00","hex"),reason:"length"}
];
const validResults=canonical.map(f=>{
 const guard=strictSec1CompressedGuard(f.bytes);
 let native=false,parser=false,curve=false;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch{}
 try{const p=ec.keyFromPublic(f.bytes).getPublic();parser=true;curve=p.validate();}catch{}
 return {name:f.name,byteType:f.bytes.constructor.name,guardAccepted:guard.accepted,guardReason:guard.reason,nativeAccepted:native,parserConstructed:parser,curveValidated:curve};
});
const malformedResults=malformed.map(f=>{
 const guard=strictSec1CompressedGuard(f.bytes);
 let native=false,parser=false,curve=false;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch{}
 try{const p=ec.keyFromPublic(f.bytes).getPublic();parser=true;curve=p.validate();}catch{}
 return {name:f.name,expectedGuardReason:f.reason,guardAccepted:guard.accepted,guardReason:guard.reason,nativeAccepted:native,parserConstructed:parser,curveValidated:curve};
});
const checks={
allCanonicalPublicFixturesPassGuardAndBothLibraries:validResults.every(x=>x.guardAccepted&&x.nativeAccepted&&x.parserConstructed&&x.curveValidated),
allMalformedFixturesRejectedByGuard:malformedResults.every(x=>!x.guardAccepted&&x.guardReason===x.expectedGuardReason),
noncanonicalPPlusOneRejectedBeforeParser:malformedResults.find(x=>x.name==="x-equals-p-plus-one")?.guardReason==="x-out-of-field"&&malformedResults.find(x=>x.name==="x-equals-p-plus-one")?.parserConstructed===true,
guardDoesNotRejectCanonicalControls:validResults.length===3&&validResults.every(x=>x.guardAccepted),
nativeVerifierRejectsAllMalformedFixtures:malformedResults.every(x=>!x.nativeAccepted),
bufferAndUint8ArrayInputsSupported:validResults.every(x=>x.byteType==="Uint8Array"||x.byteType==="Buffer")
};
const result={schema:"ecc-sec1-compressed-canonical-guard-audit/v2",experiment:"EXP-081",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive validation of original SEC1 compressed public-key bytes before parser invocation",fixtures:{canonicalPublicFixtures:canonical.length,malformedFixtures:malformed.length},checks,validResults,malformedResults,guardContract:["accept Buffer or Uint8Array","exactly 33 bytes","prefix is 0x02 or 0x03","original encoded x is strictly less than p"],note:"Public synthetic fixtures only. This validates an input-validation guard; it does not recover or analyze secret scalars."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-081-sec1-canonical-guard-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-081 · SEC1 压缩公钥前置规范性校验","",
"- 目标：在调用解析器之前，对原始压缩公钥字节执行严格规范性检查。",
"- 防御规则：接受 Buffer/Uint8Array；长度恰为 33 字节；前缀为 0x02/0x03；原始 x 严格小于 p。","",
"## 验证断言","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"",
"## 正向样本",...validResults.map(x=>"- "+x.name+" ("+x.byteType+"): guard="+x.guardAccepted+", native="+x.nativeAccepted+", elliptic="+x.parserConstructed+", curve="+x.curveValidated),"",
"## 异常样本",...malformedResults.map(x=>"- "+x.name+": guard="+x.guardAccepted+" ("+x.guardReason+"), native="+x.nativeAccepted+", elliptic="+x.parserConstructed),"",
"## 结论","本次修订同时接受 Buffer 与 Uint8Array，避免将合法公钥因容器类型而误拒绝；同时在解析前拦截长度、前缀及越界 x。特别是 x=p+1 虽可被 elliptic 解析并约化，但在调用解析器前即被 guard 拒绝。有限样本结果不构成对所有实现或所有输入的形式化证明。","",
"总体状态："+result.status.toUpperCase(),""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-081-sec1-canonical-guard-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,validResults,malformedResults}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
