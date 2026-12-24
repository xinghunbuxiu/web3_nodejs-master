import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const xP=Buffer.from(P.toString(16).padStart(64,"0"),"hex");
const cases=[
 {id:"short-32-byte",data:Buffer.alloc(32,1)},
 {id:"long-34-byte",data:Buffer.alloc(34,1)},
 {id:"wrong-prefix-04",data:Buffer.concat([Buffer.from([4]),Buffer.alloc(32,1)])},
 {id:"wrong-prefix-00",data:Buffer.concat([Buffer.from([0]),Buffer.alloc(32,1)])},
 {id:"x-equals-field-prime-prefix-02",data:Buffer.concat([Buffer.from([2]),xP])},
 {id:"x-equals-field-prime-prefix-03",data:Buffer.concat([Buffer.from([3]),xP])}
];
const results=cases.map(c=>{
 let nativeAccepted=false,ellipticAccepted=false;
 try{nativeAccepted=secp256k1.publicKeyVerify(c.data);}catch{}
 try{ec.keyFromPublic(c.data).getPublic();ellipticAccepted=true;}catch{}
 return {id:c.id,length:c.data.length,prefix:c.data[0],nativeAccepted,ellipticAccepted,rejectedByBoth:!nativeAccepted&&!ellipticAccepted,behaviorAgreement:nativeAccepted===ellipticAccepted};
});
const checks={
 allMalformedInputsRejectedByBoth:results.every(x=>x.rejectedByBoth),
 allImplementationsAgree:results.every(x=>x.behaviorAgreement),
 allCasesAreMalformed:cases.every(x=>x.data.length!==33||![2,3].includes(x.data[0])||BigInt("0x"+x.data.subarray(1).toString("hex"))>=P)
};
const result={schema:"ecc-secp256k1-compressed-input-boundary-audit/v1",experiment:"EXP-080",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"malformed public SEC1 compressed-key encodings; parser rejection behavior only",caseCount:results.length,checks,details:results,note:"This is a defensive input-validation audit using malformed public encodings. It does not inspect ordered point trajectories or infer secret values."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-080-compressed-input-boundary-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-080 · SEC1 压缩公钥异常输入边界审计","","- 范围：畸形公开压缩公钥编码的解析器拒绝行为。","- 对照：secp256k1 原生验证接口与 elliptic 公钥解析器。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"",...results.map(x=>"- "+x.id+": native="+x.nativeAccepted+", elliptic="+x.ellipticAccepted),"","总体状态：**"+result.status.toUpperCase()+"**。",""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-080-compressed-input-boundary-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,details:results}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
