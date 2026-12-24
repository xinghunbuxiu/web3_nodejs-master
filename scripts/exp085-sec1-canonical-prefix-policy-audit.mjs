import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const guard=bytes=>{
  if(!(Buffer.isBuffer(bytes)||bytes instanceof Uint8Array))return {accepted:false,reason:"type"};
  const b=Buffer.from(bytes);
  if(b.length===33&&(b[0]===2||b[0]===3))return {accepted:true,reason:null,encoding:"compressed"};
  if(b.length===65&&b[0]===4)return {accepted:true,reason:null,encoding:"uncompressed"};
  return {accepted:false,reason:"non-canonical-sec1-form"};
};
const inspect=f=>{
  const g=guard(f.bytes);let native=false,parser=false,curve=false,error=null;
  try{native=secp256k1.publicKeyVerify(f.bytes);}catch(e){error=e.message;}
  try{const q=ec.keyFromPublic(f.bytes).getPublic();parser=true;curve=q.validate();}catch(e){error=error??e.message;}
  return {name:f.name,encoding:f.encoding,guardAccepted:g.accepted,guardReason:g.reason,nativeAccepted:native,parserConstructed:parser,curveValidated:curve,error};
};
const canonical=[],hybrid=[];
for(const k of [1,2,3,5]){
  const uncompressed=Buffer.from(secp256k1.publicKeyCreate(Buffer.from(k.toString(16).padStart(64,"0"),"hex"),false));
  const y=BigInt("0x"+uncompressed.subarray(33).toString("hex"));
  const parity=Number(y&1n);
  const compressed=Buffer.from(secp256k1.publicKeyConvert(uncompressed,true));
  canonical.push({name:"canonical-compressed-"+k,encoding:"compressed",bytes:compressed});
  canonical.push({name:"canonical-uncompressed-"+k,encoding:"uncompressed",bytes:uncompressed});
  const hybridPrefix=parity===0?6:7;
  const wrongHybridPrefix=parity===0?7:6;
  hybrid.push({name:"hybrid-correct-parity-"+k,encoding:"hybrid",bytes:Buffer.concat([Buffer.from([hybridPrefix]),uncompressed.subarray(1)])});
  hybrid.push({name:"hybrid-mismatched-parity-"+k,encoding:"hybrid-mismatched-parity",bytes:Buffer.concat([Buffer.from([wrongHybridPrefix]),uncompressed.subarray(1)])});
}
const special=[
 {name:"point-at-infinity",encoding:"infinity",bytes:Buffer.from([0])},
 {name:"reserved-prefix",encoding:"reserved",bytes:Buffer.concat([Buffer.from([5]),Buffer.alloc(64)])}
];
const canonicalResults=canonical.map(inspect),hybridResults=hybrid.map(inspect),specialResults=special.map(inspect);
const checks={
 allCanonicalControlsAcceptedByGuardAndBothLibraries:canonicalResults.every(x=>x.guardAccepted&&x.nativeAccepted&&x.parserConstructed&&x.curveValidated),
 allHybridFormsRejectedByStrictGuard:hybridResults.every(x=>!x.guardAccepted&&x.guardReason==="non-canonical-sec1-form"),
 allSpecialFormsRejectedByStrictGuard:specialResults.every(x=>!x.guardAccepted),
 canonicalFixtureCoverage:canonicalResults.length===8,
 hybridFixtureCoverage:hybridResults.length===8
};
const result={schema:"ecc-sec1-canonical-prefix-policy-audit/v1",experiment:"EXP-085",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive SEC1 public-key prefix policy audit using public synthetic fixtures; parser/native acceptance of non-canonical forms is observational",policy:"accept only compressed 0x02/0x03 with 33 bytes and uncompressed 0x04 with 65 bytes; reject hybrid, infinity, and reserved forms at the application boundary",checks,canonicalResults,hybridResults,specialResults,note:"Hybrid-form parser and native-verifier observations are library-specific. Strict guard rejection is an application canonicalization policy, not a claim that every historical SEC1 consumer behaves identically."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-085-sec1-canonical-prefix-policy-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-085 · SEC1 公钥前缀规范策略审计","","范围：使用公开合成点检查规范压缩/非压缩编码、hybrid 编码、无穷远点和保留前缀。","","应用层策略：只接受 33 字节 0x02/0x03 压缩格式，以及 65 字节 0x04 非压缩格式。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## Hybrid 与特殊格式观察","", "| 样本 | guard | native | parser | curve |","|---|---:|---:|---:|---:|",...([...hybridResults,...specialResults].map(x=>"| "+x.name+" | "+x.guardAccepted+" | "+x.nativeAccepted+" | "+x.parserConstructed+" | "+x.curveValidated+" |")),"","注意：hybrid 格式的解析器/原生库行为仅记录为当前依赖版本的观察；guard 的拒绝体现应用层规范化策略。","","总体状态："+result.status.toUpperCase(),""]; 
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-085-sec1-canonical-prefix-policy-audit.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,checks,hybridResults,specialResults}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
