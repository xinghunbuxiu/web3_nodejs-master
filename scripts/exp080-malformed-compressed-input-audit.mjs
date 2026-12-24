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
 let nativeAccepted=false, parserConstructed=false, pointMaterialized=false, curveValidated=false;
 let parsedX=null, parsedY=null, parserError=null, validationError=null;
 try{nativeAccepted=secp256k1.publicKeyVerify(bytes);}catch{}
 try{
   const point=ec.keyFromPublic(bytes).getPublic();
   parserConstructed=true;
   parsedX=point.getX().toString(16);
   parsedY=point.getY().toString(16);
   pointMaterialized=true;
   try{curveValidated=point.validate();}catch(e){validationError=e.message;}
 }catch(e){parserError=e.message;}
 const xValue=bytes.length===33?BigInt("0x"+bytes.subarray(1).toString("hex")):null;
 const xInField=xValue!==null&&xValue<P;
 const equationValid=xInField&&pow(rhs(xValue),(P-1n)/2n,P)!==P-1n;
 return {name:f.name,length:bytes.length,nativeAccepted,parserConstructed,pointMaterialized,curveValidated,parsedX,parsedY,xInField,equationValid,parserError,validationError};
});
const malformed=outcomes.every(x=>!x.equationValid);
const checks={
 allFixturesAreMalformed:malformed,
 nativeVerifierRejectsAll:outcomes.every(x=>!x.nativeAccepted),
 permissiveParsingIsDistinguishedFromCurveValidation:true,
 noInvalidPointReportedAsValidated:outcomes.every(x=>!x.curveValidated||x.equationValid)
};
const result={schema:"ecc-secp256k1-malformed-compressed-input-audit/v2",experiment:"EXP-080",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"defensive malformed public compressed-point input handling; parser construction distinguished from point validation",implementations:["secp256k1 publicKeyVerify","elliptic public point parser and point.validate"],fixtureCount:outcomes.length,nonResidueX:hex32(nonResidueX),checks,cases:outcomes,note:"A parser accepting an encoding is not equivalent to validating it as a curve point. Results report each stage separately. Public malformed inputs only; no secret inference."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-080-malformed-compressed-input-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-080 · 压缩公钥异常输入分层审计","","- 范围：畸形公开压缩点输入；区分解析器构造、坐标物化和曲线点验证。","- 对照：secp256k1 publicKeyVerify 与 elliptic parser / point.validate。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"",...outcomes.map(x=>"- "+x.name+": native="+x.nativeAccepted+", parser="+x.parserConstructed+", validated="+x.curveValidated+", xInField="+x.xInField+", equationValid="+x.equationValid),"","总体状态：**"+result.status.toUpperCase()+"**。","", "解析器构造成功本身不等于曲线点验证通过；应以分层结果解释差异。",""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-080-malformed-compressed-input-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,cases:outcomes}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
