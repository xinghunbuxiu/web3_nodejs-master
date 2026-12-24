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
const rhs=x=>mod(x*x*x+7n,P);
const square=n=>n===0n||pow(n,(P-1n)/2n,P)===1n;
const hex32=n=>n.toString(16).padStart(64,"0");
const guard=b=>{
 if(!(Buffer.isBuffer(b)||b instanceof Uint8Array))return {ok:false,reason:"type"};
 if(b.length!==33)return {ok:false,reason:"length"};
 if(b[0]!==2&&b[0]!==3)return {ok:false,reason:"prefix"};
 if(BigInt("0x"+Buffer.from(b).subarray(1).toString("hex"))>=P)return {ok:false,reason:"range"};
 return {ok:true,reason:null};
};
const fixtures=[];
for(let n=1;n<=3;n++){const sk=Buffer.alloc(32);sk[31]=n;fixtures.push({name:"valid-public-control-"+n,bytes:secp256k1.publicKeyCreate(sk,true),expected:"valid"});}
for(const x of [0n,5n,7n,9n]){
 if(square(rhs(x)))throw new Error("Expected nonsquare fixture");
 for(const prefix of [2,3])fixtures.push({name:"non-liftable-x-"+x+"-prefix-"+prefix,bytes:Buffer.concat([Buffer.from([prefix]),Buffer.from(hex32(x),"hex")]),expected:"non-liftable"});
}
const base=Buffer.from(fixtures[0].bytes);
fixtures.push({name:"out-of-field-x-p",bytes:Buffer.concat([Buffer.from([2]),Buffer.from(hex32(P),"hex")]),expected:"range"});
fixtures.push({name:"wrong-prefix",bytes:Buffer.concat([Buffer.from([4]),base.subarray(1)]),expected:"prefix"});
fixtures.push({name:"short-encoding",bytes:base.subarray(0,32),expected:"length"});
const rows=fixtures.map(f=>{
 const g=guard(f.bytes);let native=false,parsed=false,curve=false,error=null;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch(e){error=e.message;}
 try{const q=ec.keyFromPublic(f.bytes).getPublic();parsed=true;curve=q.validate();}catch(e){error=error??e.message;}
 return {name:f.name,expected:f.expected,guardAccepted:g.ok,guardReason:g.reason,nativeAccepted:native,parserConstructed:parsed,curveValidated:curve};
});
const valid=rows.filter(x=>x.expected==="valid"),nonlift=rows.filter(x=>x.expected==="non-liftable"),bad=rows.filter(x=>x.expected!=="valid"&&x.expected!=="non-liftable");
const checks={
 validControlsPassGuardNativeAndCurveValidation:valid.length===3&&valid.every(x=>x.guardAccepted&&x.nativeAccepted&&x.parserConstructed&&x.curveValidated),
 nonLiftablePointsPassShapeGuardButFailPointValidation:nonlift.length===8&&nonlift.every(x=>x.guardAccepted&&!x.nativeAccepted&&!x.curveValidated),
 allMalformedEncodingsRejectedByGuard:bad.length===3&&bad.every(x=>!x.guardAccepted),
 nativeVerifierRejectsAllInvalidEncodings:nonlift.concat(bad).every(x=>!x.nativeAccepted),
 parserNeverMarksInvalidEncodingAsCurvePoint:nonlift.concat(bad).every(x=>!x.curveValidated),
 canonicalRangePrefixAndLengthAreDistinctGuardStages:rows.find(x=>x.name==="out-of-field-x-p")?.guardReason==="range"&&rows.find(x=>x.name==="wrong-prefix")?.guardReason==="prefix"&&rows.find(x=>x.name==="short-encoding")?.guardReason==="length",
 fixtureCoverageComplete:rows.length===14&&valid.length===3&&nonlift.length===8&&bad.length===3
};
const result={schema:"ecc-sec1-layered-validation-pipeline-audit/v1",experiment:"EXP-088",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"public synthetic SEC1 compressed encodings; layered input-shape, field-range, point-lift and curve-validation checks",fixtureCount:rows.length,checks,results:rows,note:"Guard acceptance is only a preliminary encoding check. A valid public key must also decompress to a curve point; no secret scalar recovery or ordered state data is used."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-088-sec1-layered-validation-pipeline-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-088 · SEC1 分层验证流水线审计","","目标：把编码类型/长度/前缀/坐标范围检查，与压缩点提升及曲线成员资格验证放入同一公开合成测试矩阵。","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","| Fixture | 预期类别 | Guard | Native | Parser | Curve |","|---|---|---:|---:|---:|---:|",...rows.map(x=>"| "+x.name+" | "+x.expected+" | "+x.guardAccepted+" | "+x.nativeAccepted+" | "+x.parserConstructed+" | "+x.curveValidated+" |"),"","结论：输入 guard 是流水线的第一层，不是公钥有效性判定。非平方剩余样本能通过结构/范围检查，但必须在点提升阶段拒绝。","", "总体状态："+result.status.toUpperCase(),""];
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-088-sec1-layered-validation-pipeline-audit.md"),md.join("\n"));
console.log(JSON.stringify({status:result.status,checks,fixtureCount:rows.length}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
