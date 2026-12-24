import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import secp256k1 from "secp256k1";
import { SigningKey } from "ethers";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const scalar=Buffer.alloc(32); scalar[31]=1;
const compressed=Buffer.from(secp256k1.publicKeyCreate(scalar,true));
const uncompressed=Buffer.from(secp256k1.publicKeyCreate(scalar,false));
const fixtures=[
{name:"length-31",bytes:compressed.subarray(0,31),expected:"reject"},
{name:"length-32-truncated-sec1",bytes:compressed.subarray(0,32),expected:"reject"},
{name:"length-33-compressed",bytes:compressed,expected:"accept"},
{name:"length-64-truncated-uncompressed",bytes:uncompressed.subarray(0,64),expected:"reject"},
{name:"length-65-uncompressed",bytes:uncompressed,expected:"accept"},
{name:"length-66-extra-byte",bytes:Buffer.concat([uncompressed,Buffer.from([0])]),expected:"reject"}];
const isCanonicalSec1Shape=b=>Buffer.isBuffer(b)&&((b.length===33&&(b[0]===2||b[0]===3))||(b.length===65&&b[0]===4));
const rows=fixtures.map(f=>{let rawApiAccepted=false,guardAccepted=isCanonicalSec1Shape(f.bytes),guardedApiAccepted=false,rawError=null,guardedError=null;try{SigningKey.computePublicKey("0x"+f.bytes.toString("hex"),true);rawApiAccepted=true;}catch(e){rawError=e.message;}if(guardAccepted){try{SigningKey.computePublicKey("0x"+f.bytes.toString("hex"),true);guardedApiAccepted=true;}catch(e){guardedError=e.message;}}return{name:f.name,length:f.bytes.length,prefix:f.bytes[0],expected:f.expected,rawApiAccepted,guardAccepted,guardedApiAccepted,rawError,guardedError};});
const checks={
canonicalCompressedAndUncompressedAccepted:rows.filter(x=>x.expected==="accept").length===2&&rows.filter(x=>x.expected==="accept").every(x=>x.guardAccepted&&x.guardedApiAccepted),
allNonCanonicalLengthsRejectedByGuard:rows.filter(x=>x.expected==="reject").length===4&&rows.filter(x=>x.expected==="reject").every(x=>!x.guardAccepted&&!x.guardedApiAccepted),
truncated32ByteInputExposesOverload:rows.find(x=>x.name==="length-32-truncated-sec1")?.rawApiAccepted===true,
guardPreventsAmbiguous32ByteDispatch:rows.find(x=>x.name==="length-32-truncated-sec1")?.guardAccepted===false,
fixtureMatrixComplete:rows.length===6};
const result={schema:"ecc-sec1-api-overload-boundary-audit/v1",experiment:"EXP-090",status:Object.values(checks).every(Boolean)?"complete":"review-required",implementation:"ethers v6 SigningKey.computePublicKey with secp256k1 public fixtures",scope:"public synthetic SEC1 byte strings only; API dispatch and defensive shape guard; no private-key recovery",fixtureCount:rows.length,checks,results:rows,note:"A 32-byte input is not a valid SEC1 public-key encoding, but ethers computePublicKey accepts 32-byte BytesLike as a private-key form. The guard rejects it before dispatch. This is API overload behavior, not SEC1 parser acceptance."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-090-sec1-api-overload-boundary-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-090 · SEC1 API 重载与输入长度边界审计","","实现：ethers v6 SigningKey.computePublicKey；仅使用公开合成公钥字节，不涉及秘密恢复。","","| 检查 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","| 样本 | 长度 | 前缀 | 预期 | 原始 API | SEC1 guard | guard 后 API |","|---|---:|---:|---|---:|---:|---:|",...rows.map(x=>"| "+x.name+" | "+x.length+" | 0x"+x.prefix.toString(16).padStart(2,"0")+" | "+x.expected+" | "+x.rawApiAccepted+" | "+x.guardAccepted+" | "+x.guardedApiAccepted+" |"),"","结论：32 字节截断 SEC1 输入会被 ethers 的重载 API 当作私钥形式接受；它不是有效 SEC1 公钥。调用前执行严格的 33/65 字节与前缀 guard，可阻止这种输入语义混淆。",""];
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-090-sec1-api-overload-boundary-audit.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,fixtureCount:rows.length,checks,results:rows}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
