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
const inv=n=>{const v=mod(n,P);if(v===0n)throw new Error("inverse of zero");return pow(v,P-2n,P);};
const parse=h=>({x:BigInt("0x"+h.slice(2,66)),y:BigInt("0x"+h.slice(66,130))});
const eq=(a,b)=>a===null?b===null:b!==null&&a.x===b.x&&a.y===b.y;
const onCurve=a=>a===null||(a.x<P&&a.y<P&&mod(a.y*a.y-a.x*a.x*a.x-7n,P)===0n);
const add=(a,b)=>{
 if(a===null)return b;if(b===null)return a;
 if(a.x===b.x&&mod(a.y+b.y,P)===0n)return null;
 const slope=a.x===b.x?mod(3n*a.x*a.x*inv(2n*a.y),P):mod((b.y-a.y)*inv(b.x-a.x),P);
 const x=mod(slope*slope-a.x-b.x,P),y=mod(slope*(a.x-x)-a.y,P);
 return {x,y};
};
const mul=(point,k)=>{let n=k,result=null,base=point;while(n>0n){if(n&1n)result=add(result,base);base=add(base,base);n>>=1n;}return result;};
const hex=a=>a===null?null:"04"+a.x.toString(16).padStart(64,"0")+a.y.toString(16).padStart(64,"0");
const fixture=n=>{const d=Buffer.from(n.toString(16).padStart(64,"0"),"hex");return parse(Buffer.from(secp256k1.publicKeyCreate(d,false)).toString("hex"));};
const libPoint=a=>a===null?ec.curve.point(null,null):ec.keyFromPublic(hex(a),"hex").getPublic();
const libAffine=p=>p.isInfinity()?null:{x:BigInt("0x"+p.getX().toString(16)),y:BigInt("0x"+p.getY().toString(16))};
const libAdd=(a,b)=>libAffine(libPoint(a).add(libPoint(b)));
const libRepeatedMul=(point,k)=>{let out=ec.curve.point(null,null),base=libPoint(point);for(let i=0n;i<k;i++)out=out.add(base);return libAffine(out);};

const labels=[1,2,3,5,7];
const points=labels.map(n=>fixture(BigInt(n)));
const coefficients=[0n,1n,2n,3n,5n];
const repeated=[];
for(let i=0;i<points.length;i++)for(const k of coefficients){
 const expected=mul(points[i],k),library=libRepeatedMul(points[i],k);
 repeated.push({point:labels[i],coefficient:k.toString(),independentOnCurve:onCurve(expected),libraryMatchesIndependent:eq(library,expected),zeroIsInfinity:k!==0n||expected===null,oneIsOriginal:k!==1n||eq(expected,points[i])});
}
const distributive=[];
for(let i=0;i<points.length;i++)for(let j=0;j<points.length;j++)for(const k of coefficients){
 const lhs=mul(add(points[i],points[j]),k);
 const rhs=add(mul(points[i],k),mul(points[j],k));
 distributive.push({left:labels[i],right:labels[j],coefficient:k.toString(),equal:eq(lhs,rhs),lhsOnCurve:onCurve(lhs),rhsOnCurve:onCurve(rhs)});
}
const additive=[];
for(let i=0;i<points.length;i++)for(const m of coefficients)for(const n of coefficients){
 const lhs=mul(points[i],m+n),rhs=add(mul(points[i],m),mul(points[i],n));
 additive.push({point:labels[i],m:m.toString(),n:n.toString(),equal:eq(lhs,rhs),lhsOnCurve:onCurve(lhs),rhsOnCurve:onCurve(rhs)});
}
const checks={
 allRepeatedMultiplicationMatchesLibrary:repeated.every(x=>x.independentOnCurve&&x.libraryMatchesIndependent&&x.zeroIsInfinity&&x.oneIsOriginal),
 allScalarDistributivityCases:distributive.every(x=>x.equal&&x.lhsOnCurve&&x.rhsOnCurve),
 allScalarAdditionCases:additive.every(x=>x.equal&&x.lhsOnCurve&&x.rhsOnCurve),
 allLibraryPointAdditionsAgree:points.every((a,i)=>points.every((b,j)=>eq(libAdd(a,b),add(a,b))))
};
const result={schema:"ecc-secp256k1-public-scalar-algebra-audit/v1",experiment:"EXP-077",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"unordered public synthetic point fixtures and small public test coefficients; forward scalar/group algebra only",implementations:["elliptic repeated addition","independent affine double-and-add","secp256k1 public point fixtures"],fixtureCount:points.length,coefficientSet:coefficients.map(String),repeatedMultiplicationCases:repeated.length,distributivityCases:distributive.length,scalarAdditionCases:additive.length,checks,details:{repeatedMultiplication:repeated,distributivity:distributive,scalarAddition:additive},note:"Coefficients are small public test parameters, not recovered or inferred secrets. This finite fixture audit validates forward algebraic consistency only; it does not analyze ordered point trajectories or attempt secret recovery."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-077-public-scalar-algebra-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-077 · secp256k1 公开标量代数一致性审计","","- 范围：无序公开合成点与小型公开测试系数；仅验证正向标量/群代数。","- 独立路径：仿射 double-and-add；对照 elliptic 重复加法。","", "| 检查类别 | 数量 |","|---|---:|","| 点与系数组合 | "+repeated.length+" |","| 分配律检查 | "+distributive.length+" |","| 标量加法检查 | "+additive.length+" |","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。","","有限测试集通过只说明本轮覆盖的正向代数关系实现一致，不构成对所有曲线输入的形式化证明。"].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-077-public-scalar-algebra-audit.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:result.fixtureCount,repeatedMultiplicationCases:result.repeatedMultiplicationCases,distributivityCases:result.distributivityCases,scalarAdditionCases:result.scalarAdditionCases,checks}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
