import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const mod=(n,m)=>((n%m)+m)%m;
const pow=(base,exp,m)=>{let b=mod(base,m),e=exp,out=1n;while(e>0n){if(e&1n)out=mod(out*b,m);b=mod(b*b,m);e>>=1n;}return out;};
const hex32=n=>n.toString(16).padStart(64,"0");
const rhs=x=>mod(x*x*x+7n,P);
let nonResidueX=0n;
while(pow(rhs(nonResidueX),(P-1n)/2n,P)!==P-1n)nonResidueX++;
const fixtures=[
  {name:"wrong-prefix-04",bytes:"04"+hex32(1n)},
  {name:"wrong-prefix-05",bytes:"05"+hex32(1n)},
  {name:"x-equals-field-prime",bytes:"02"+hex32(P)},
  {name:"x-above-field-prime",bytes:"03"+hex32(P+1n)},
  {name:"x-with-nonresidue-rhs",bytes:"02"+hex32(nonResidueX)},
  {name:"short-32-byte-input",bytes:"02"+hex32(1n).slice(0,62)},
  {name:"long-34-byte-input",bytes:"02"+hex32(1n)+"00"}
];
const outcomes=fixtures.map(f=>{
  const bytes=Buffer.from(f.bytes,"hex");
  let nativeAccepted=false,ellipticAccepted=false;
  try{nativeAccepted=secp256k1.publicKeyVerify(bytes);}catch{}
  try{ec.keyFromPublic(bytes);ellipticAccepted=true;}catch{}
  return {name:f.name,length:bytes.length,nativeAccepted,ellipticAccepted,rejectedByBoth:!nativeAccepted&&!ellipticAccepted};
});
const checks={
  allMalformedInputsRejectedByNative:outcomes.every(x=>!x.nativeAccepted),
  allMalformedInputsRejectedByElliptic:outcomes.every(x=>!x.ellipticAccepted),
  allMalformedInputsRejectedByBoth:outcomes.every(x=>x.rejectedByBoth),
  nonResidueFixtureConfirmed:pow(rhs(nonResidueX),(P-1n)/2n,P)===P-1n
};
const result={schema:"ecc-secp256k1-malformed-compressed-input-audit/v1",experiment:"EXP-080",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive malformed public compressed-point input rejection; no private-key operations",implementations:["secp256k1 publicKeyVerify","elliptic public point parser"],fixtureCount:outcomes.length,nonResidueX:hex32(nonResidueX),checks,cases:outcomes,note:"Only malformed public encodings are tested. No scalar multiplication, key recovery, or ordered point data is involved."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-080-malformed-compressed-input-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-080 · 压缩公钥异常输入拒绝审计","","- 范围：仅检查畸形公开压缩点编码是否被拒绝，不涉及私钥运算。","- 对照：secp256k1 publicKeyVerify 与 elliptic 公钥解析器。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"",`异常输入数量：${outcomes.length}`,"","总体状态：**"+result.status.toUpperCase()+"**。","","本结果仅覆盖列出的异常编码样本，不构成对所有输入的形式化证明。"].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-080-malformed-compressed-input-audit.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:result.fixtureCount,checks,cases:outcomes}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
