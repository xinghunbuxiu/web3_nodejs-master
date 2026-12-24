import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
const mod=(a,m)=>((a%m)+m)%m;
const pow=(a,n,m)=>{let x=mod(a,m),e=n,r=1n;while(e>0n){if(e&1n)r=mod(r*x,m);x=mod(x*x,m);e>>=1n;}return r;};
const hex32=n=>n.toString(16).padStart(64,"0");
const rhs=x=>mod(x*x*x+7n,P);
const isSquare=n=>n===0n||pow(n,(P-1n)/2n,P)===1n;
const nonsquares=[];
for(let x=0n;nonsquares.length<4&&x<10000n;x++)if(!isSquare(rhs(x)))nonsquares.push(x);
if(nonsquares.length!==4)throw new Error("Unable to find four non-residue fixtures");
const guard=bytes=>{
 if(!(Buffer.isBuffer(bytes)||bytes instanceof Uint8Array))return {accepted:false,reason:"type"};
 const b=Buffer.from(bytes);
 if(b.length!==33)return {accepted:false,reason:"length"};
 if(b[0]!==2&&b[0]!==3)return {accepted:false,reason:"prefix"};
 const x=BigInt("0x"+b.subarray(1).toString("hex"));
 if(x>=P)return {accepted:false,reason:"x-out-of-field"};
 return {accepted:true,reason:null};
};
const cases=[];
for(const x of nonsquares){
 for(const prefix of [2,3]){
  const bytes=Buffer.concat([Buffer.from([prefix]),Buffer.from(hex32(x),"hex")]);
  const g=guard(bytes);
  let native=false,parser=false,curve=false,error=null;
  try{native=secp256k1.publicKeyVerify(bytes);}catch(e){error=e.message;}
  try{const q=ec.keyFromPublic(bytes).getPublic();parser=true;curve=q.validate();}catch(e){error=error??e.message;}
  cases.push({x:"0x"+hex32(x),prefix,guardAccepted:g.accepted,guardReason:g.reason,nativeAccepted:native,parserConstructed:parser,curveValidated:curve,independentSquareRootExists:isSquare(rhs(x)),error});
 }
}
const checks={
 allFixturesHaveCoordinatesInField:cases.every(c=>BigInt(c.x)<P),
 guardAcceptsAllWellFormedInFieldEncodings:cases.every(c=>c.guardAccepted),
 independentEquationConfirmsNoSquareRoots:cases.every(c=>!c.independentSquareRootExists),
 nativeVerifierRejectsAllNonLiftablePoints:cases.every(c=>!c.nativeAccepted),
 parserDoesNotYieldValidatedCurvePoints:cases.every(c=>!c.curveValidated),
 bothPrefixesCoveredForEveryFixture:nonsquares.every(x=>[2,3].every(p=>cases.some(c=>c.x==="0x"+hex32(x)&&c.prefix===p)))
};
const result={schema:"ecc-sec1-compressed-point-lift-audit/v1",experiment:"EXP-087",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"public synthetic compressed SEC1 encodings whose in-field x coordinates produce non-square curve right-hand sides",fixtureCount:cases.length,checks,results:cases,note:"The guard checks encoding shape and coordinate range only. Point decompression requires a square root of x^3+7 in the field; this audit uses public synthetic x fixtures only."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-087-sec1-compressed-point-lift-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-087 · SEC1 压缩点曲线提升审计","","目标：区分压缩编码结构/坐标范围检查与 x 坐标是否能提升为曲线点。对每个非平方剩余样本测试 0x02、0x03 两种前缀。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","| x | prefix | guard | native | parser | curve | RHS 是否为平方剩余 |","|---|---:|---:|---:|---:|---:|---:|",...cases.map(c=>"| "+c.x+" | "+c.prefix+" | "+c.guardAccepted+" | "+c.nativeAccepted+" | "+c.parserConstructed+" | "+c.curveValidated+" | "+c.independentSquareRootExists+" |"),"","结论：坐标处于有限域且编码形状合法，仍不足以保证存在对应曲线点；压缩点解析必须完成平方根/点提升检查。","","总体状态："+result.status.toUpperCase(),""]; 
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-087-sec1-compressed-point-lift-audit.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,checks,results:cases}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
