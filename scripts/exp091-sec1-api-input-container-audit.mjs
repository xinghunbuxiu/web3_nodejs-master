import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import secp256k1 from "secp256k1";
import { SigningKey } from "ethers";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const scalar=Buffer.alloc(32); scalar[31]=1;
const compressed=Buffer.from(secp256k1.publicKeyCreate(scalar,true));
const uncompressed=Buffer.from(secp256k1.publicKeyCreate(scalar,false));

function toBytes(input){
  if(typeof input==="string"){
    if(!/^0x(?:[0-9a-fA-F]{2})+$/.test(input)) return null;
    return Buffer.from(input.slice(2),"hex");
  }
  if(Buffer.isBuffer(input)||input instanceof Uint8Array) return Buffer.from(input);
  return null;
}
function strictGuard(input){
  const bytes=toBytes(input);
  if(!bytes) return {accepted:false,reason:"unsupported-or-malformed-container"};
  const shape=(bytes.length===33&&(bytes[0]===2||bytes[0]===3))||(bytes.length===65&&bytes[0]===4);
  return {accepted:shape,reason:shape?null:"noncanonical-sec1-shape",bytes};
}
const fixtures=[
  {name:"compressed-hex",input:"0x"+compressed.toString("hex"),expected:true},
  {name:"compressed-buffer",input:Buffer.from(compressed),expected:true},
  {name:"compressed-uint8array",input:new Uint8Array(compressed),expected:true},
  {name:"uncompressed-hex",input:"0x"+uncompressed.toString("hex"),expected:true},
  {name:"uncompressed-buffer",input:Buffer.from(uncompressed),expected:true},
  {name:"uncompressed-uint8array",input:new Uint8Array(uncompressed),expected:true},
  {name:"hex-without-prefix",input:compressed.toString("hex"),expected:false},
  {name:"odd-length-hex",input:"0x"+compressed.toString("hex").slice(0,-1),expected:false},
  {name:"invalid-hex-character",input:"0x"+compressed.toString("hex").slice(0,-2)+"zz",expected:false},
  {name:"data-view",input:new DataView(new Uint8Array(compressed).buffer),expected:false},
  {name:"number-array",input:Array.from(compressed),expected:false},
  {name:"truncated-32-byte-uint8array",input:new Uint8Array(compressed.subarray(0,32)),expected:false}
];
const rows=fixtures.map(f=>{
  const guard=strictGuard(f.input);
  let rawApiAccepted=false,guardedApiAccepted=false,rawError=null,rawOutput=null,guardedOutput=null;
  try{
    const arg=typeof f.input==="string"?f.input:f.input;
    rawOutput=SigningKey.computePublicKey(arg,true);
    rawApiAccepted=true;
  }catch(e){rawError=e.message;}
  if(guard.accepted){
    try{
      guardedOutput=SigningKey.computePublicKey("0x"+guard.bytes.toString("hex"),true);
      guardedApiAccepted=true;
    }catch{}
  }
  return {name:f.name,inputType:typeof f.input==="string"?"hex-string":Buffer.isBuffer(f.input)?"buffer":f.input instanceof Uint8Array?"uint8array":f.input instanceof DataView?"data-view":"array",expected:f.expected,rawApiAccepted,guardAccepted:guard.accepted,guardReason:guard.reason,guardedApiAccepted,outputsMatch:rawOutput!==null&&guardedOutput!==null&&rawOutput.toLowerCase()===guardedOutput.toLowerCase(),rawError};
});
const valid=rows.filter(x=>x.expected),invalid=rows.filter(x=>!x.expected);
const checks={
  allCanonicalContainersAccepted:valid.length===6&&valid.every(x=>x.guardAccepted&&x.guardedApiAccepted),
  canonicalContainersProduceIdenticalPublicKey:valid.every(x=>x.rawApiAccepted&&x.outputsMatch),
  malformedHexRejectedBeforeApi:rows.filter(x=>x.name.includes("hex-")||x.name==="hex-without-prefix").every(x=>!x.guardAccepted&&!x.guardedApiAccepted),
  unsupportedContainersRejected:rows.filter(x=>["data-view","number-array"].includes(x.name)).every(x=>!x.guardAccepted&&!x.guardedApiAccepted),
  truncatedTypedArrayRejectedBeforeDispatch:rows.find(x=>x.name==="truncated-32-byte-uint8array")?.guardAccepted===false,
  fixtureMatrixComplete:rows.length===12
};
const result={schema:"ecc-sec1-api-input-container-audit/v1",experiment:"EXP-091",status:Object.values(checks).every(Boolean)?"complete":"review-required",implementation:"ethers v6 SigningKey.computePublicKey; secp256k1 public synthetic fixtures",scope:"public synthetic SEC1 encodings; container normalization and strict input guard only",fixtureCount:rows.length,checks,results:rows,note:"Buffer, Uint8Array and prefixed hex are normalized to the same SEC1 byte sequence. DataView, arrays, malformed hex and noncanonical lengths are rejected before API dispatch. Acceptance is input-shape validation, not proof of curve membership."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-091-sec1-api-input-container-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-091 · SEC1 API 输入容器一致性审计","","实现：ethers v6 SigningKey.computePublicKey；仅使用公开合成公钥编码。","", "| 检查 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","| 样本 | 输入类型 | 预期 | 原始 API | Guard | Guard 后 API |","|---|---|---:|---:|---:|---:|",...rows.map(x=>"| "+x.name+" | "+x.inputType+" | "+x.expected+" | "+x.rawApiAccepted+" | "+x.guardAccepted+" | "+x.guardedApiAccepted+" |"),"","结论：规范 SEC1 公钥可通过 hex、Buffer、Uint8Array 三种容器一致处理；不规范字符串、非支持容器及截断输入应在 API 分派前拒绝。Guard 只验证输入形状，不代表曲线成员资格。",""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-091-sec1-api-input-container-audit.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:rows.length,checks,results:rows}));
if(!Object.values(checks).every(Boolean)) process.exitCode=1;
