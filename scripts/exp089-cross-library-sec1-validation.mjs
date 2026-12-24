import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";
import { SigningKey } from "ethers";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
const mod=(a,m)=>((a%m)+m)%m;
const pow=(a,n,m)=>{let x=mod(a,m),e=n,r=1n;while(e>0n){if(e&1n)r=mod(r*x,m);x=mod(x*x,m);e>>=1n;}return r;};
const rhs=x=>mod(x*x*x+7n,P);
const square=n=>n===0n||pow(n,(P-1n)/2n,P)===1n;
const hex32=n=>n.toString(16).padStart(64,"0");
const fixtures=[];
for(let n=1;n<=5;n++){
 const sk=Buffer.alloc(32);sk[31]=n;
 const c=Buffer.from(secp256k1.publicKeyCreate(sk,true));
 const u=Buffer.from(secp256k1.publicKeyCreate(sk,false));
 fixtures.push({name:"valid-compressed-"+n,bytes:c,expected:"valid"});
 fixtures.push({name:"valid-uncompressed-"+n,bytes:u,expected:"valid"});
}
let found=0;
for(let x=0n;found<4;x++){
 if(!square(rhs(x))){
  for(const prefix of [2,3])fixtures.push({name:"non-liftable-x-"+x+"-prefix-"+prefix,bytes:Buffer.concat([Buffer.from([prefix]),Buffer.from(hex32(x),"hex")]),expected:"non-liftable"});
  found++;
 }
}
fixtures.push({name:"out-of-field-x-p",bytes:Buffer.concat([Buffer.from([2]),Buffer.from(hex32(P),"hex")]),expected:"range"});
fixtures.push({name:"wrong-prefix",bytes:Buffer.concat([Buffer.from([5]),fixtures[0].bytes.subarray(1)]),expected:"format"});
fixtures.push({name:"truncated-compressed",bytes:fixtures[0].bytes.subarray(0,32),expected:"format"});

const rows=fixtures.map(f=>{
 let native=false,ellipticParsed=false,ellipticValid=false,ethersAccepted=false;
 let ellipticError=null,ethersError=null;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch{}
 try{const q=ec.keyFromPublic(f.bytes).getPublic();ellipticParsed=true;ellipticValid=q.validate();}catch(e){ellipticError=e.message;}
 try{SigningKey.computePublicKey("0x"+f.bytes.toString("hex"),true);ethersAccepted=true;}catch(e){ethersError=e.message;}
 return {name:f.name,expected:f.expected,nativeAccepted:native,ellipticParsed,ellipticCurveValidated:ellipticValid,ethersAccepted,ellipticError,ethersError};
});
const valid=rows.filter(x=>x.expected==="valid"),nonlift=rows.filter(x=>x.expected==="non-liftable"),malformed=rows.filter(x=>x.expected==="range"||x.expected==="format");
const checks={
 allValidCompressedAndUncompressedAcceptedByAllLibraries:valid.length===10&&valid.every(x=>x.nativeAccepted&&x.ellipticParsed&&x.ellipticCurveValidated&&x.ethersAccepted),
 allNonLiftableCompressedPointsRejectedByAllLibraries:nonlift.length===8&&nonlift.every(x=>!x.nativeAccepted&&!x.ellipticCurveValidated&&!x.ethersAccepted),
 allMalformedAndOutOfRangeInputsRejectedByNativeAndElliptic:malformed.length===3&&malformed.every(x=>!x.nativeAccepted&&!x.ellipticParsed),
 ethersShortInputIsRecognizedAsPrivateKeyOverload:malformed.find(x=>x.name==="truncated-compressed")?.ethersAccepted===true,
 ellipticRejectsExactFieldPrimeEncoding:malformed.find(x=>x.name==="out-of-field-x-p")?.ellipticParsed===false,
 ellipticParserConstructionNotConfusedWithCurveValidity:nonlift.every(x=>!x.ellipticCurveValidated),
 compressedAndUncompressedValidCoverage:valid.filter(x=>x.name.startsWith("valid-compressed")).length===5&&valid.filter(x=>x.name.startsWith("valid-uncompressed")).length===5,
 bothCompressedPrefixesCovered:nonlift.some(x=>x.name.endsWith("prefix-2"))&&nonlift.some(x=>x.name.endsWith("prefix-3")),
 fixtureMatrixComplete:rows.length===21
};
const result={schema:"ecc-secp256k1-cross-library-sec1-validation/v1",experiment:"EXP-089",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",implementations:["secp256k1","elliptic","ethers"],scope:"public synthetic SEC1 encodings only; cross-library parsing and curve-membership validation; no secret recovery",fixtureCount:rows.length,checks,results:rows,note:"Library parser construction is recorded separately from actual curve validation. The exact x=p fixture is rejected by elliptic. ethers accepts the 32-byte truncated input because computePublicKey interprets 32-byte input as a private-key form rather than SEC1 point bytes; this API-overload behavior is recorded separately and must not be misclassified as SEC1 acceptance. Applications should enforce SEC1 length and format before passing untrusted input to overloaded APIs."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-089-cross-library-sec1-validation.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-089 · secp256k1 跨库 SEC1 验证一致性审计","","实现：secp256k1、elliptic、ethers。仅使用公开合成公钥编码，不涉及秘密恢复。","", "| 验收项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","| Fixture | 预期 | Native | elliptic parse | elliptic curve | ethers |","|---|---|---:|---:|---:|---:|",...rows.map(x=>"| "+x.name+" | "+x.expected+" | "+x.nativeAccepted+" | "+x.ellipticParsed+" | "+x.ellipticCurveValidated+" | "+x.ethersAccepted+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。解析器构造成功与曲线成员资格验证是两个不同结果。特别记录 ethers 的 32 字节输入重载：该输入被当作私钥形式处理，而不是 SEC1 点编码；不能误判为接受了截断公钥。",""];
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-089-cross-library-sec1-validation.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,fixtureCount:rows.length,checks,malformedResults:malformed.map(x=>({name:x.name,nativeAccepted:x.nativeAccepted,ellipticParsed:x.ellipticParsed,ellipticCurveValidated:x.ellipticCurveValidated,ethersAccepted:x.ethersAccepted,ellipticError:x.ellipticError,ethersError:x.ethersError}))}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
