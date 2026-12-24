import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const hex32=n=>n.toString(16).padStart(64,"0");
const guard=bytes=>{
  if(!(Buffer.isBuffer(bytes)||bytes instanceof Uint8Array))return {accepted:false,reason:"type"};
  if(bytes.length!==65)return {accepted:false,reason:"length"};
  const b=Buffer.from(bytes);
  if(b[0]!==4)return {accepted:false,reason:"prefix"};
  const x=BigInt("0x"+b.subarray(1,33).toString("hex"));
  const y=BigInt("0x"+b.subarray(33,65).toString("hex"));
  if(x>=P)return {accepted:false,reason:"x-out-of-field"};
  if(y>=P)return {accepted:false,reason:"y-out-of-field"};
  return {accepted:true,reason:null};
};
const canonical=[1n,2n,3n].map(k=>({name:"public-fixture-"+k,bytes:secp256k1.publicKeyCreate(Buffer.from(hex32(k),"hex"),false)}));
const pBytes=n=>Buffer.from("04"+hex32(n)+hex32(1n),"hex");
const malformed=[
 {name:"x-equals-p",bytes:pBytes(P),reason:"x-out-of-field"},
 {name:"x-equals-p-plus-one",bytes:pBytes(P+1n),reason:"x-out-of-field"},
 {name:"y-equals-p",bytes:Buffer.from("04"+hex32(1n)+hex32(P),"hex"),reason:"y-out-of-field"},
 {name:"y-equals-p-plus-one",bytes:Buffer.from("04"+hex32(1n)+hex32(P+1n),"hex"),reason:"y-out-of-field"},
 {name:"wrong-prefix",bytes:Buffer.from("05"+hex32(1n)+hex32(1n),"hex"),reason:"prefix"},
 {name:"short-input",bytes:Buffer.from("04"+hex32(1n)+hex32(1n).slice(0,62),"hex"),reason:"length"},
 {name:"long-input",bytes:Buffer.from("04"+hex32(1n)+hex32(1n)+"00","hex"),reason:"length"}
];
const inspect=f=>{
 const g=guard(f.bytes);let native=false,parser=false,curve=false,parsedX=null,parsedY=null;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch{}
 try{const q=ec.keyFromPublic(f.bytes).getPublic();parser=true;curve=q.validate();parsedX=q.getX().toString(16);parsedY=q.getY().toString(16);}catch{}
 return {name:f.name,guardAccepted:g.accepted,guardReason:g.reason,expectedGuardReason:f.reason??null,nativeAccepted:native,parserConstructed:parser,curveValidated:curve,parsedX,parsedY};
};
const validResults=canonical.map(inspect), malformedResults=malformed.map(inspect);
const checks={
 allCanonicalUncompressedFixturesPassGuardAndBothLibraries:validResults.every(x=>x.guardAccepted&&x.nativeAccepted&&x.parserConstructed&&x.curveValidated),
 allMalformedFixturesRejectedByGuard:malformedResults.every(x=>!x.guardAccepted&&x.guardReason===x.expectedGuardReason),
 nativeVerifierRejectsAllMalformedFixtures:malformedResults.every(x=>!x.nativeAccepted),
 xAndYFieldBoundsCheckedIndependently:malformedResults.some(x=>x.name==="x-equals-p"&&x.guardReason==="x-out-of-field")&&malformedResults.some(x=>x.name==="y-equals-p"&&x.guardReason==="y-out-of-field"),
 malformedFixtureCoverage:malformedResults.length===7
};
const result={schema:"ecc-sec1-uncompressed-coordinate-guard-audit/v1",experiment:"EXP-083",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive SEC1 uncompressed public-key byte validation before parser invocation",encoding:{length:65,prefix:"0x04",coordinates:"32-byte big-endian x || 32-byte big-endian y",coordinateRule:"0 <= x,y < p"},checks,validResults,malformedResults,note:"Guard acceptance establishes only SEC1 shape and coordinate field bounds; it does not establish curve membership. Parser behavior is recorded separately and is not treated as the guard oracle."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-083-sec1-uncompressed-coordinate-guard-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-083 · SEC1 非压缩公钥坐标 guard 审计","","- 规范形状：65 字节，前缀 0x04，后接 32 字节大端 x 与 32 字节大端 y。","- 前置边界：分别要求 x < p 且 y < p；不把边界通过等同于曲线成员资格。","","## 检查结果","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 合法样本",...validResults.map(x=>"- "+x.name+": guard="+x.guardAccepted+", native="+x.nativeAccepted+", elliptic="+x.parserConstructed+", curve="+x.curveValidated),"","## 异常样本",...malformedResults.map(x=>"- "+x.name+": guard="+x.guardAccepted+" ("+x.guardReason+"), native="+x.nativeAccepted+", elliptic="+x.parserConstructed+", curve="+x.curveValidated),"","## 结论","本实验只检查 SEC1 非压缩编码的长度、前缀和 x/y 有限域边界。曲线方程验证属于后续独立步骤；guard 接受不能替代曲线成员资格验证。","", "总体状态："+result.status.toUpperCase(),""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-083-sec1-uncompressed-coordinate-guard-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,validResults,malformedResults}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
