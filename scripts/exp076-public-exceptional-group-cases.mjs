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
const fixture=n=>parse(Buffer.from(secp256k1.publicKeyCreate(Buffer.from(n.toString(16).padStart(64,"0"),"hex"),false)).toString("hex"));
const labels=[1,2,3,5,7];
const points=labels.map(n=>fixture(BigInt(n)));
const ep=a=>a===null?ec.curve.point(null,null):ec.keyFromPublic(hex(a),"hex").getPublic();
const eadd=(a,b)=>ep(a).add(ep(b));
const eInfinity=p=>p.isInfinity();
const eToAffine=p=>eInfinity(p)?null:{x:BigInt("0x"+p.getX().toString(16)),y:BigInt("0x"+p.getY().toString(16))};

const identity=points.map((a,i)=>{
 const left=eadd(null,a),right=eadd(a,null);
 return {fixture:labels[i],libraryLeftIdentity:eInfinity(left)===false&&eq(eToAffine(left),a),libraryRightIdentity:eInfinity(right)===false&&eq(eToAffine(right),a),independentLeftIdentity:eq(add(null,a),a),independentRightIdentity:eq(add(a,null),a)};
});
const inverse=points.map((a,i)=>{
 const b=neg(a),ab=eadd(a,b),ba=eadd(b,a);
 return {fixture:labels[i],sameX:a.x===b.x,oppositeY:mod(a.y+b.y,P)===0n,independentABInfinity:add(a,b)===null,independentBAInfinity:add(b,a)===null,ellipticABInfinity:eInfinity(ab),ellipticBAInfinity:eInfinity(ba),bothOnCurve:onCurve(a)&&onCurve(b)};
});
const doubling=points.map((a,i)=>{
 const expected=add(a,a),lib=eadd(a,a),libAffine=eToAffine(lib);
 return {fixture:labels[i],independentResultOnCurve:onCurve(expected),ellipticResultOnCurve:onCurve(libAffine),implementationsAgree:eq(expected,libAffine),doublingIsNotInfinity:expected!==null&&!eInfinity(lib)};
});
const infinityModel={
 ellipticConstructsInfinity:eInfinity(ep(null)),
 ellipticIdentityPlusIdentity:eInfinity(eadd(null,null)),
 ellipticInfinityIsNotAffinePoint:eToAffine(ep(null))===null,
 nativeSecp256k1InfinityEncoding:"not applicable: public-key parse/serialize APIs encode finite public keys; point-at-infinity is an internal group identity, not a valid serialized public key"
};
const checks={
 allIdentityLaws:identity.every(x=>x.libraryLeftIdentity&&x.libraryRightIdentity&&x.independentLeftIdentity&&x.independentRightIdentity),
 allInversePairsReachInfinity:inverse.every(x=>x.sameX&&x.oppositeY&&x.independentABInfinity&&x.independentBAInfinity&&x.ellipticABInfinity&&x.ellipticBAInfinity&&x.bothOnCurve),
 allDoublingMatchesIndependentFormula:doubling.every(x=>x.independentResultOnCurve&&x.ellipticResultOnCurve&&x.implementationsAgree&&x.doublingIsNotInfinity),
 infinityRepresentationConsistent:infinityModel.ellipticConstructsInfinity&&infinityModel.ellipticIdentityPlusIdentity&&infinityModel.ellipticInfinityIsNotAffinePoint
};
const result={schema:"ecc-secp256k1-public-exceptional-group-cases/v1",experiment:"EXP-076",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"unordered public synthetic point fixtures; identity, inverse cancellation, doubling and infinity representation; forward public group operations only",implementations:["elliptic","secp256k1 public point fixtures","independent affine arithmetic"],fixtureCount:points.length,identityCases:identity.length,inverseCases:inverse.length,doublingCases:doubling.length,infinityModel,checks,details:{identity,inverse,doubling},note:"Finite public fixtures test selected exceptional group-operation branches. The native secp256k1 public-key encoding API is intentionally not treated as an infinity-point serializer; infinity is the internal group identity, not a valid encoded public key."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-076-public-exceptional-group-cases.json"),JSON.stringify(result,null,2)+"\\n");
const md=["# EXP-076 · secp256k1 公开群运算边界与无穷远点审计","","- 范围：无序公开合成点；身份元、逆元抵消、同点加倍与无穷远点表示。","- 实现：elliptic 与独立仿射公式；secp256k1 库只生成公开测试点。","- API 边界：原生公钥编码 API 面向有限公钥；无穷远点是群运算内部单位元，不是有效序列化公钥。","", "| 检查类别 | 数量 |","|---|---:|","| 身份元双侧检查 | "+identity.length+" |","| 逆元抵消检查 | "+inverse.length+" |","| 同点加倍检查 | "+doubling.length+" |","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","总体状态：**"+result.status.toUpperCase()+"**。","", "有限测试集通过说明本次覆盖的边界分支符合预期，不构成对所有曲线输入的形式化证明。"].join("\\n")+"\\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-076-public-exceptional-group-cases.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:result.fixtureCount,identityCases:result.identityCases,inverseCases:result.inverseCases,doublingCases:result.doublingCases,checks}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
