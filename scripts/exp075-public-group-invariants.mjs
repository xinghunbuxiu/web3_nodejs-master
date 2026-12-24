import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const P=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const mod=(n,m)=>((n%m)+m)%m;
const modPow=(base,exp,m)=>{let b=mod(base,m),e=exp,out=1n;while(e>0n){if(e&1n)out=mod(out*b,m);b=mod(b*b,m);e>>=1n;}return out;};
const inv=n=>{const v=mod(n,P);if(v===0n)throw new Error("inverse of zero");return modPow(v,P-2n,P);};
const fromHex=s=>BigInt("0x"+s);
const parse=h=>({x:fromHex(h.slice(2,66)),y:fromHex(h.slice(66,130))});
const eq=(a,b)=>a===null?b===null:b!==null&&a.x===b.x&&a.y===b.y;
const onCurve=a=>a===null||(a.x<P&&a.y<P&&mod(a.y*a.y-a.x*a.x*a.x-7n,P)===0n);
const add=(a,b)=>{
 if(a===null)return b;if(b===null)return a;
 if(a.x===b.x&&mod(a.y+b.y,P)===0n)return null;
 const slope=a.x===b.x?mod(3n*a.x*a.x*inv(2n*a.y),P):mod((b.y-a.y)*inv(b.x-a.x),P);
 const x=mod(slope*slope-a.x-b.x,P),y=mod(slope*(a.x-x)-a.y,P);
 return {x,y};
};
const neg=a=>a===null?null:{x:a.x,y:mod(-a.y,P)};
const hex=a=>a===null?null:"04"+a.x.toString(16).padStart(64,"0")+a.y.toString(16).padStart(64,"0");
const fixtureHex=n=>Buffer.from(secp256k1.publicKeyCreate(Buffer.from(n.toString(16).padStart(64,"0"),"hex"),false)).toString("hex");
const labels=[1,2,3,5,7,11];
const points=labels.map(n=>parse(fixtureHex(BigInt(n))));
const libPoint=a=>a===null?ec.curve.point(null,null):ec.keyFromPublic(hex(a),"hex").getPublic();
const ellipticAdd=(a,b)=>{const r=libPoint(a).add(libPoint(b));return r.isInfinity()?null:{x:BigInt("0x"+r.getX().toString(16)),y:BigInt("0x"+r.getY().toString(16))};};
const rows=[];
for(let i=0;i<points.length;i++)for(let j=0;j<points.length;j++){
 const a=points[i],b=points[j],sum=add(a,b),rev=add(b,a),lib=ellipticAdd(a,b);
 rows.push({left:labels[i],right:labels[j],commutative:eq(sum,rev),ellipticMatchesIndependent:eq(sum,lib),resultOnCurve:onCurve(sum)});
}
const triples=[];
for(let i=0;i<points.length;i++)for(let j=0;j<points.length;j++)for(let k=0;k<points.length;k++){
 const a=points[i],b=points[j],c=points[k];
 const left=add(add(a,b),c),right=add(a,add(b,c));
 const libLeft=ellipticAdd(ellipticAdd(a,b),c),libRight=ellipticAdd(a,ellipticAdd(b,c));
 triples.push({a:labels[i],b:labels[j],c:labels[k],associative:eq(left,right),ellipticAssociative:eq(libLeft,libRight),independentMatchesElliptic:eq(left,libLeft)&&eq(right,libRight),resultOnCurve:onCurve(left)&&onCurve(right)});
}
const inverseRows=points.map((a,i)=>({point:labels[i],inverseCancelsToInfinity:add(a,neg(a))===null,negationOnCurve:onCurve(neg(a))}));
const identityRows=points.map((a,i)=>({point:labels[i],leftIdentity:eq(add(null,a),a),rightIdentity:eq(add(a,null),a)}));
const checks={
 allPairCommutativity:rows.every(x=>x.commutative),
 allPairImplementationsAgree:rows.every(x=>x.ellipticMatchesIndependent),
 allPairResultsOnCurve:rows.every(x=>x.resultOnCurve),
 allTripleAssociativity:triples.every(x=>x.associative),
 ellipticAssociativityAgrees:triples.every(x=>x.ellipticAssociative&&x.independentMatchesElliptic),
 allTripleResultsOnCurve:triples.every(x=>x.resultOnCurve),
 allInversePairsCancel:inverseRows.every(x=>x.inverseCancelsToInfinity),
 allNegationsOnCurve:inverseRows.every(x=>x.negationOnCurve),
 bothIdentityLaws:identityRows.every(x=>x.leftIdentity&&x.rightIdentity)
};
const result={schema:"ecc-secp256k1-public-group-invariants/v1",experiment:"EXP-075",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"unordered public synthetic point fixtures; forward group-law invariants only; no secret recovery or ordered trajectory analysis",implementations:["elliptic","secp256k1 public point fixtures","independent affine arithmetic"],fixtureCount:points.length,pairCases:rows.length,tripleCases:triples.length,inverseCases:inverseRows.length,checks,details:{pairCommutativity:rows,tripleAssociativity:triples,inverses:inverseRows,identities:identityRows},note:"Small fixture labels are used only to instantiate public test points; this audit evaluates algebraic invariants on public points and does not infer any hidden scalar."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-075-public-group-invariants.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-075 · secp256k1 公开群运算不变量审计","","- 范围：无序公开合成点；只验证群运算公理，不分析有序轨迹或秘密恢复。","- 实现：独立仿射公式与 elliptic；secp256k1 库仅用于生成公开测试点。","", "| 指标 | 数量 |","|---|---:|","| 公开测试点 | "+points.length+" |","| 有序输入对检查 | "+rows.length+" |","| 三元组结合律检查 | "+triples.length+" |","| 逆元检查 | "+inverseRows.length+" |","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。","", "注意：有限测试集通过只能说明本次样本上的实现一致性与代数性质符合预期，不构成对所有输入的形式化证明。"].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-075-public-group-invariants.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:result.fixtureCount,pairCases:result.pairCases,tripleCases:result.tripleCases,checks}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
