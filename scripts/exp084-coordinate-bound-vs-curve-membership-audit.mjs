import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const hex32=n=>n.toString(16).padStart(64,"0");
const encode=(x,y)=>Buffer.from("04"+hex32(x)+hex32(y),"hex");
const guard=b=>{
 if(!(Buffer.isBuffer(b)||b instanceof Uint8Array))return {accepted:false,reason:"type"};
 if(b.length!==65)return {accepted:false,reason:"length"};
 const a=Buffer.from(b);if(a[0]!==4)return {accepted:false,reason:"prefix"};
 const x=BigInt("0x"+a.subarray(1,33).toString("hex")),y=BigInt("0x"+a.subarray(33,65).toString("hex"));
 if(x>=P)return {accepted:false,reason:"x-out-of-field"};
 if(y>=P)return {accepted:false,reason:"y-out-of-field"};
 return {accepted:true,reason:null};
};
const cases=[
 {name:"valid-public-1",bytes:secp256k1.publicKeyCreate(Buffer.from(hex32(1n),"hex"),false),expectedCurve:true},
 {name:"valid-public-2",bytes:secp256k1.publicKeyCreate(Buffer.from(hex32(2n),"hex"),false),expectedCurve:true},
 {name:"in-field-off-curve-1-1",bytes:encode(1n,1n),expectedCurve:false},
 {name:"in-field-off-curve-2-3",bytes:encode(2n,3n),expectedCurve:false},
 {name:"in-field-off-curve-0-0",bytes:encode(0n,0n),expectedCurve:false},
 {name:"in-field-off-curve-1-2",bytes:encode(1n,2n),expectedCurve:false}
];
const results=cases.map(f=>{
 const g=guard(f.bytes);let native=false,parser=false,curve=false,eq=null;
 try{native=secp256k1.publicKeyVerify(f.bytes);}catch{}
 try{const q=ec.keyFromPublic(f.bytes).getPublic();parser=true;curve=q.validate();eq=q.getY().mul(q.getY()).umod(ec.curve.p).sub(q.getX().mul(q.getX()).mul(q.getX()).add(ec.curve.a.mul(q.getX())).add(ec.curve.b)).umod(ec.curve.p).isZero();}catch{}
 return {name:f.name,guardAccepted:g.accepted,guardReason:g.reason,nativeAccepted:native,parserConstructed:parser,curveValidated:curve,independentCurveEquation:eq,expectedCurve:f.expectedCurve};
});
const off=results.filter(x=>!x.expectedCurve),valid=results.filter(x=>x.expectedCurve);
const checks={
 allCoordinateBoundsAcceptedByGuard:results.every(x=>x.guardAccepted),
 validControlsAcceptedAndCurveValidated:valid.every(x=>x.nativeAccepted&&x.parserConstructed&&x.curveValidated&&x.independentCurveEquation===true),
 offCurveInputsRejectedByNative:off.every(x=>!x.nativeAccepted),
 offCurveInputsFailCurveValidation:off.every(x=>x.parserConstructed&&!x.curveValidated&&x.independentCurveEquation===false),
 guardAcceptanceDoesNotImplyCurveMembership:off.length===4&&off.every(x=>x.guardAccepted&&!x.curveValidated)
};
const result={schema:"ecc-sec1-coordinate-bound-vs-curve-membership-audit/v1",experiment:"EXP-084",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"separate SEC1 coordinate range validation from elliptic-curve membership validation using public test fixtures only",checks,results,note:"This experiment establishes a validation-layer distinction only. It does not analyze secret scalars or infer hidden values."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-084-coordinate-bound-vs-curve-membership-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-084 · 坐标范围与曲线成员资格分层审计","","目标：验证 SEC1 坐标范围 guard 与曲线成员资格检查是两个不同阶段。","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","## 样本结果","", "| 样本 | guard | 原生 verifier | parser | 曲线验证 | 独立方程 |","|---|---|---|---|---|---|",...results.map(x=>"| "+x.name+" | "+x.guardAccepted+" | "+x.nativeAccepted+" | "+x.parserConstructed+" | "+x.curveValidated+" | "+x.independentCurveEquation+" |"),"","结论：坐标都在有限域范围内，只能说明满足坐标范围条件；仍必须执行曲线方程/成员资格验证。","", "总体状态："+result.status.toUpperCase(),""].join("\n");
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-084-coordinate-bound-vs-curve-membership-audit.md"),md);
console.log(JSON.stringify({status:result.status,checks,results}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
