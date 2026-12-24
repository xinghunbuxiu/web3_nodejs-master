import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const MAX=(1n<<256n)-1n;
const hex32=n=>n.toString(16).padStart(64,"0");
const guard=bytes=>{
  if(!(Buffer.isBuffer(bytes)||bytes instanceof Uint8Array))return {accepted:false,reason:"type"};
  if(bytes.length!==33)return {accepted:false,reason:"length"};
  const b=Buffer.from(bytes);
  if(b[0]!==2&&b[0]!==3)return {accepted:false,reason:"prefix"};
  const x=BigInt("0x"+b.subarray(1).toString("hex"));
  return x<P?{accepted:true,reason:null}:{accepted:false,reason:"x-out-of-field"};
};
const xCases=[
  ["zero",0n,true],
  ["one",1n,true],
  ["p-minus-two",P-2n,true],
  ["p-minus-one",P-1n,true],
  ["p",P,false],
  ["p-plus-one",P+1n,false],
  ["max-u256",MAX,false]
];
const matrix=[];
for(const [name,x,expected] of xCases){
  for(const prefix of [2,3]){
    const bytes=Buffer.from(prefix.toString(16).padStart(2,"0")+hex32(x),"hex");
    for(const [container,view] of [["Buffer",bytes],["Uint8Array",new Uint8Array(bytes)]]){
      const actual=guard(view);
      matrix.push({name,prefix:"0x"+prefix.toString(16).padStart(2,"0"),container,expectedAccepted:expected,accepted:actual.accepted,reason:actual.reason});
    }
  }
}
const malformedShape=[
  {name:"wrong-prefix-04",bytes:Buffer.from("04"+hex32(1n),"hex"),reason:"prefix"},
  {name:"wrong-prefix-05",bytes:Buffer.from("05"+hex32(1n),"hex"),reason:"prefix"},
  {name:"short-32-byte",bytes:Buffer.from("02"+hex32(1n).slice(0,62),"hex"),reason:"length"},
  {name:"long-34-byte",bytes:Buffer.from("02"+hex32(1n)+"00","hex"),reason:"length"},
  {name:"string-input",bytes:"02"+hex32(1n),reason:"type"}
].map(f=>{const outcome=guard(f.bytes);return {name:f.name,accepted:outcome.accepted,reason:outcome.reason,expectedReason:f.reason};});
const checks={
  allXBoundaryDecisionsMatchStrictLessThanP:matrix.every(x=>x.accepted===x.expectedAccepted),
  bothPrefixesHaveIdenticalFieldBoundaryBehavior:[2,3].every(prefix=>xCases.every(([name,x,expected])=>matrix.filter(v=>v.prefix==="0x"+prefix.toString(16).padStart(2,"0")&&v.name===name).every(v=>v.accepted===expected))),
  bufferAndUint8ArrayBehaveIdentically:matrix.every(x=>{const peer=matrix.find(y=>y.name===x.name&&y.prefix===x.prefix&&y.container!==x.container);return peer&&peer.accepted===x.accepted&&peer.reason===x.reason;}),
  allMalformedShapesRejectedForExpectedReason:malformedShape.every(x=>!x.accepted&&x.reason===x.expectedReason),
  boundaryMatrixHasExpectedCoverage:matrix.length===28&&xCases.length===7
};
const result={schema:"ecc-sec1-field-boundary-guard-audit/v1",experiment:"EXP-082",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive SEC1 compressed-key guard boundary behavior; no point decoding or secret scalar operations",fieldPrime:"0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f",xBoundaryCases:xCases.map(([name,x,expected])=>({name,x:hex32(x),expectedAccepted:expected})),matrix,malformedShape,checks,note:"Guard acceptance means only that the SEC1 byte shape and x-field bound are canonical. It does not assert that x lifts to a curve point or that a public-key parser will accept it."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-082-sec1-field-boundary-guard-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-082 · SEC1 有限域边界 guard 审计","","- 目标：独立验证压缩公钥前置 guard 对 x 坐标边界的判断是否严格等价于 x < p。","- 覆盖：x=0、1、p−2、p−1、p、p+1、2²⁵⁶−1；前缀 0x02/0x03；Buffer/Uint8Array。","","## 检查结果","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 边界矩阵","", "| x 样本 | 期望 guard | 0x02 / 0x03 | 容器 |","|---|---:|---|---|",...xCases.flatMap(([name,x,expected])=>["Buffer","Uint8Array"].map(container=>{const rows=matrix.filter(v=>v.name===name&&v.container===container);return "| "+name+" | "+expected+" | "+rows.map(v=>v.accepted?"accept":"reject").join(" / ")+" | "+container+" |";})),"","## 解释","guard 接受只表示编码长度、前缀及 x<p 条件满足，不代表该 x 一定能提升为曲线点，也不代表后续公钥解析一定成功。本实验只审计输入边界判定，不涉及秘密标量。","","总体状态："+result.status.toUpperCase(),""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-082-sec1-field-boundary-guard-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,matrixCount:matrix.length,malformedShape}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
