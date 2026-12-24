import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const scalar=Buffer.from("01".padStart(64,"0"),"hex");
const canonical=Buffer.from(secp256k1.publicKeyCreate(scalar,true));
const guard=input=>{
  if(!(Buffer.isBuffer(input)||input instanceof Uint8Array))return {accepted:false,reason:"type"};
  const bytes=Buffer.from(input);
  if(bytes.length!==33)return {accepted:false,reason:"length"};
  if(bytes[0]!==2&&bytes[0]!==3)return {accepted:false,reason:"prefix"};
  const x=BigInt("0x"+bytes.subarray(1).toString("hex"));
  const p=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
  if(x>=p)return {accepted:false,reason:"x-out-of-field"};
  return {accepted:true,reason:null};
};
const padded=Buffer.concat([Buffer.from([0xaa,0xbb,0xcc]),canonical,Buffer.from([0xdd,0xee])]);
const offsetView=new Uint8Array(padded.buffer,padded.byteOffset+3,33);
const subarrayView=padded.subarray(3,36);
const cases=[
 {name:"buffer",input:Buffer.from(canonical),expected:true},
 {name:"plain-uint8array",input:new Uint8Array(canonical),expected:true},
 {name:"offset-uint8array-view",input:offsetView,expected:true},
 {name:"subarray-view",input:subarrayView,expected:true},
 {name:"dataview",input:new DataView(canonical.buffer,canonical.byteOffset,canonical.byteLength),expected:false},
 {name:"plain-number-array",input:Array.from(canonical),expected:false},
 {name:"arraybuffer",input:canonical.buffer.slice(canonical.byteOffset,canonical.byteOffset+canonical.byteLength),expected:false},
 {name:"short-uint8array",input:new Uint8Array(canonical.subarray(0,32)),expected:false}
];
const results=cases.map(c=>{
 const before=c.input instanceof Uint8Array?Buffer.from(c.input):null;
 const g=guard(c.input);
 let nativeAccepted=false;
 try{nativeAccepted=secp256k1.publicKeyVerify(c.input);}catch{}
 const after=c.input instanceof Uint8Array?Buffer.from(c.input):null;
 return {name:c.name,expectedAccepted:c.expected,guardAccepted:g.accepted,guardReason:g.reason,nativeAccepted,inputUnchanged:before===null?null:before.equals(after)};
});
const checks={
 allExpectedContainerDecisionsMatch:results.every(x=>x.guardAccepted===x.expectedAccepted),
 allSupportedViewsAcceptedByNativeAndGuard:results.filter(x=>x.expectedAccepted).every(x=>x.guardAccepted&&x.nativeAccepted),
 allUint8ArrayInputsRemainUnchanged:results.filter(x=>x.inputUnchanged!==null).every(x=>x.inputUnchanged),
 offsetViewUsesOnlyItsVisibleBytes:results.find(x=>x.name==="offset-uint8array-view")?.guardAccepted===true,
 unsupportedContainersRejected:results.filter(x=>["dataview","plain-number-array","arraybuffer"].includes(x.name)).every(x=>!x.guardAccepted),
 malformedLengthRejected:results.find(x=>x.name==="short-uint8array")?.guardReason==="length"
};
const result={schema:"ecc-sec1-guard-input-container-audit/v1",experiment:"EXP-086",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive input-container and typed-array-view handling for a public SEC1 compressed point",fixtureCount:results.length,checks,results,note:"Only public synthetic encoding bytes are tested. This checks input representation and immutability, not secret values or ordered point data."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-086-sec1-guard-input-container-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-086 · SEC1 guard 输入容器与视图边界审计","","使用同一个公开压缩公钥，比较 Buffer、Uint8Array、带偏移视图、subarray，以及不支持的容器类型。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 样本","", "| 样本 | guard | native | 输入未变 | 原因 |","|---|---:|---:|---:|---|",...results.map(x=>"| "+x.name+" | "+x.guardAccepted+" | "+x.nativeAccepted+" | "+(x.inputUnchanged??"n/a")+" | "+(x.guardReason??"—")+" |"),"","结论仅适用于本次 guard 与依赖版本；输入容器支持范围应由应用接口明确规定。","","总体状态："+result.status.toUpperCase(),""]; 
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-086-sec1-guard-input-container-audit.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,checks,results}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
