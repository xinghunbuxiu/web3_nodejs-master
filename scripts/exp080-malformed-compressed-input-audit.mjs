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
let nonResidueX=0n;while(pow(rhs(nonResidueX),(P-1n)/2n,P)!==P-1n)nonResidueX++;
const fixtures=[
{name:"wrong-prefix-04",x:1n,bytes:"04"+hex32(1n)},
{name:"wrong-prefix-05",x:1n,bytes:"05"+hex32(1n)},
{name:"x-equals-field-prime",x:P,bytes:"02"+hex32(P)},
{name:"x-above-field-prime",x:P+1n,bytes:"03"+hex32(P+1n)},
{name:"x-with-nonresidue-rhs",x:nonResidueX,bytes:"02"+hex32(nonResidueX)},
{name:"short-32-byte-input",x:null,bytes:"02"+hex32(1n).slice(0,62)},
{name:"long-34-byte-input",x:null,bytes:"02"+hex32(1n)+"00"}
];
const outcomes=fixtures.map(f=>{
const bytes=Buffer.from(f.bytes,"hex");let nativeAccepted=false,parserConstructed=false,curveValidated=false,parsedX=null,parsedY=null,parserError=null,validationError=null;
try{nativeAccepted=secp256k1.publicKeyVerify(bytes);}catch{}
try{const point=ec.keyFromPublic(bytes).getPublic();parserConstructed=true;parsedX=BigInt("0x"+point.getX().toString(16));parsedY=point.getY().toString(16);try{curveValidated=point.validate();}catch(e){validationError=e.message;}}catch(e){parserError=e.message;}
const canonicalX=f.x!==null&&f.x<P;
return {name:f.name,inputLength:bytes.length,inputX:f.x===null?null:hex32(f.x),nativeAccepted,parserConstructed,curveValidated,parsedX:parsedX===null?null:hex32(parsedX),parsedY,xWasCanonical:canonicalX,parserError,validationError};
});
const reduced=outcomes.find(x=>x.name==="x-above-field-prime"),equalP=outcomes.find(x=>x.name==="x-equals-field-prime");
const checks={
nativeVerifierRejectsAllFixtures:outcomes.every(x=>!x.nativeAccepted),
ellipticRejectsXEqualFieldPrime:!equalP.parserConstructed,
ellipticAcceptsAndReducesXAboveFieldPrime:reduced.parserConstructed&&reduced.curveValidated&&reduced.parsedX===hex32(1n),
reducedPointMatchesCanonicalXOne:reduced.parsedX===hex32(1n),
nonResidueRejected:!outcomes.find(x=>x.name==="x-with-nonresidue-rhs").parserConstructed,
wrongPrefixesAndLengthsRejected:outcomes.filter(x=>x.name.startsWith("wrong-prefix")||x.name.includes("byte-input")).every(x=>!x.parserConstructed)
};
const result={schema:"ecc-secp256k1-malformed-compressed-input-audit/v3",experiment:"EXP-080",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive public SEC1 compressed-key canonical-encoding and parser behavior audit",implementations:["secp256k1 publicKeyVerify","elliptic public point parser and point.validate"],fixtureCount:outcomes.length,nonResidueX:hex32(nonResidueX),checks,findings:[{id:"noncanonical-x-reduction",severity:"compatibility-and-validation-risk",description:"elliptic accepts encoded x=p+1, reduces it to x=1, and materializes a curve-valid point; native verifier rejects the original encoding.",implication:"Applications requiring canonical SEC1 input should validate original encoded x < p before relying on parser success or point.validate().",scopeLimit:"This fixture demonstrates parser normalization only; it does not establish an exploitable application vulnerability."}],cases:outcomes,note:"A valid normalized curve point does not imply the original byte encoding was canonical. Public malformed inputs only."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-080-malformed-compressed-input-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-080 · 压缩公钥非规范输入审计","","- 范围：SEC1 压缩公钥原始编码规范性与解析器行为。","- 对照：secp256k1 publicKeyVerify、elliptic parser 与 point.validate。","","## 验证结果","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 关键发现","","elliptic 接受 x=p+1 的输入，将其约化为 x=1，并生成通过曲线验证的点；原生 secp256k1.publicKeyVerify 拒绝原始编码。","","工程含义：若调用方要求规范 SEC1 编码，应在解析前验证原始 x 坐标严格小于 p。不能仅凭解析器成功或 point.validate() 判断原始字节编码规范。","","## 样本明细","",...outcomes.map(x=>"- "+x.name+": native="+x.nativeAccepted+", parser="+x.parserConstructed+", validated="+x.curveValidated+", parsedX="+(x.parsedX??"n/a")),"","总体状态："+result.status.toUpperCase()+"。本实验说明特定版本/接口组合的行为，不单独构成可利用漏洞结论。",""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-080-malformed-compressed-input-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,findings:result.findings,cases:outcomes}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
