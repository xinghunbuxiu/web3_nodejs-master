import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const mod=(a,m=P)=>((a%m)+m)%m;
const pow=(base,exp,modulus=P)=>{
  let a=mod(base,modulus),e=exp,out=1n;
  while(e>0n){if(e&1n)out=(out*a)%modulus;a=(a*a)%modulus;e>>=1n;}
  return out;
};
const hex32=n=>n.toString(16).padStart(64,"0");
const strictGuard=bytes=>Buffer.isBuffer(bytes)&&bytes.length===33&&(bytes[0]===2||bytes[0]===3)&&BigInt("0x"+bytes.subarray(1).toString("hex"))<P;
const xValues=[0n,1n,2n,3n,4n,5n,7n,P-1n];
const results=[];
for(const x of xValues){
  const rhs=mod(x*x*x+7n);
  const legendre=rhs===0n?0n:pow(rhs,(P-1n)/2n);
  const hasRoot=legendre===0n||legendre===1n;
  const rootY=hasRoot?pow(rhs,(P+1n)/4n):null;
  const sqrtVerified=hasRoot&&rootY!==null&&(rootY*rootY)%P===rhs;
  for(const prefix of [2,3]){
    const parity=BigInt(prefix&1);
    const yCandidate=!hasRoot?null:(rootY%2n===parity?rootY:P-rootY);
    const expectedPointValid=hasRoot&&sqrtVerified&&yCandidate!==null&&yCandidate<P&&(yCandidate%2n===parity);
    const bytes=Buffer.from(prefix.toString(16).padStart(2,"0")+hex32(x),"hex");
    let nativeAccepted=false,parserConstructed=false,ellipticValidated=false,error=null;
    try{nativeAccepted=secp256k1.publicKeyVerify(bytes);}catch(e){error=String(e.message||e);}
    try{const point=ec.keyFromPublic(bytes).getPublic();parserConstructed=true;ellipticValidated=point.validate();}catch(e){error=error||String(e.message||e);}
    results.push({x:hex32(x),prefix:"0x"+prefix.toString(16).padStart(2,"0"),guardAccepted:strictGuard(bytes),rhs:hex32(rhs),legendreSymbol:legendre.toString(),independentSquareRootExists:hasRoot,independentSquareRootVerified:sqrtVerified,expectedPointValid,nativeAccepted,parserConstructed,ellipticValidated,error});
  }
}
const checks={
  allCanonicalFieldEncodingsPassGuard:results.every(x=>x.guardAccepted),
  independentSquareRootClassificationVerified:results.every(x=>x.independentSquareRootVerified===x.independentSquareRootExists),
  nativeVerifierMatchesIndependentPointValidity:results.every(x=>x.nativeAccepted===x.expectedPointValid),
  ellipticValidationMatchesIndependentPointValidity:results.every(x=>x.ellipticValidated===x.expectedPointValid),
  bothParityBranchesCoveredForResidueAndNonResidue: [true,false].every(kind=>results.some(x=>x.independentSquareRootExists===kind&&x.prefix==="0x02")&&results.some(x=>x.independentSquareRootExists===kind&&x.prefix==="0x03")),
  parserValidationIsDistinctFromGuardAcceptance:results.some(x=>x.guardAccepted&&!x.expectedPointValid)&&results.some(x=>x.guardAccepted&&x.expectedPointValid)
};
const result={schema:"ecc-sec1-canonical-vs-curve-validity-audit/v1",experiment:"EXP-083",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"public compressed SEC1 input validation; distinguish canonical field encoding from actual curve-point existence",fieldPrime:"0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f",curveEquation:"y^2 = x^3 + 7 mod p",xFixtures:xValues.map(hex32),results,checks,note:"All fixtures are public synthetic byte strings. No secret scalars, private-key recovery, or ordered point trajectories are used."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-083-canonical-vs-curve-validity-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-083 · SEC1 编码规范性与曲线点有效性区分审计","","- 目标：验证 x<p 的规范编码不等于存在曲线点。","- 方法：独立计算 rhs=x³+7 mod p 的 Legendre 符号及平方根，再与 secp256k1 原生验证器、elliptic 的点验证比较。","- 覆盖：8 个公开 x 样本 × 2 个压缩奇偶前缀。","","## 检查结果","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 样本结果","","| x | prefix | guard | sqrt exists | native | elliptic validate | expected |","|---|---|---:|---:|---:|---:|---:|",...results.map(x=>"| "+x.x.slice(-8)+" | "+x.prefix+" | "+x.guardAccepted+" | "+x.independentSquareRootExists+" | "+x.nativeAccepted+" | "+x.ellipticValidated+" | "+x.expectedPointValid+" |"),"","## 结论","前置 guard 只负责 SEC1 字节形态与 x<p 的编码规范性；曲线点有效性还需要验证 x³+7 是否为有限域平方剩余，并正确处理压缩前缀指定的 y 奇偶性。两层检查不能互相替代。","","总体状态："+result.status.toUpperCase(),""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-083-canonical-vs-curve-validity-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,fixtures:results.length,results}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
