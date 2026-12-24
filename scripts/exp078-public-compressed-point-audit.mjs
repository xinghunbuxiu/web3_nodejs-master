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
const bytesHex=b=>Buffer.from(b).toString("hex");
const parsePoint=h=>({x:BigInt("0x"+h.slice(2,66)),y:BigInt("0x"+h.slice(66,130))});
const encodeUncompressed=p=>"04"+hex32(p.x)+hex32(p.y);
const sqrtMod=n=>{const y=pow(n,(P+1n)/4n,P);return mod(y*y,P)===mod(n,P)?y:null;};
const fixture=n=>Buffer.from(secp256k1.publicKeyCreate(Buffer.from(hex32(n),"hex"),false));
const labels=[1n,2n,3n,5n,7n];
const cases=[];
for(const label of labels){
 const uncompressed=fixture(label);
 const compressed=Buffer.from(secp256k1.publicKeyConvert(uncompressed,true));
 const nativeRoundTrip=Buffer.from(secp256k1.publicKeyConvert(compressed,false));
 const parsed=parsePoint(bytesHex(uncompressed));
 const rhs=mod(parsed.x*parsed.x*parsed.x+7n,P);
 const rootY=sqrtMod(rhs);
 const parity=Number(parsed.y&1n);
 const selected=rootY===null?null:(Number(rootY&1n)===parity?rootY:P-rootY);
 const independentMatches=selected!==null&&selected===parsed.y;
 const prefix=compressed[0];
 const ellipticPoint=ec.keyFromPublic(compressed).getPublic();
 const ellipticMatches=ellipticPoint.getX().toString(16).padStart(64,"0")===hex32(parsed.x)&&ellipticPoint.getY().toString(16).padStart(64,"0")===hex32(parsed.y);
 cases.push({fixture:label.toString(),compressedPrefix:prefix,parity,fieldSquareRootExists:rootY!==null,independentDecompressionMatches:independentMatches,ellipticDecompressionMatches:ellipticMatches,nativeRoundTripMatches:bytesHex(nativeRoundTrip)===bytesHex(uncompressed),compressedLength:compressed.length,uncompressedLength:uncompressed.length});
}
const checks={
 allCompressedPrefixesMatchParity:cases.every(x=>x.compressedPrefix===(x.parity===0?2:3)),
 allIndependentDecompressionsMatch:cases.every(x=>x.fieldSquareRootExists&&x.independentDecompressionMatches),
 allEllipticDecompressionsMatch:cases.every(x=>x.ellipticDecompressionMatches),
 allNativeConversionRoundTripsMatch:cases.every(x=>x.nativeRoundTripMatches),
 allEncodedLengthsValid:cases.every(x=>x.compressedLength===33&&x.uncompressedLength===65)
};
const result={schema:"ecc-secp256k1-public-compressed-point-audit/v1",experiment:"EXP-078",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"unordered public synthetic finite points; compressed-key parity and decompression consistency only",implementations:["secp256k1 public-key conversion","elliptic compressed-point parser","independent finite-field square-root verification"],fixtureCount:cases.length,checks,details:cases,note:"Small public fixture labels instantiate public test points only. This audit checks forward public-key encoding and decompression consistency; it does not inspect ordered point trajectories or infer secret values."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-078-public-compressed-point-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-078 · secp256k1 压缩公钥奇偶性与解压一致性审计","","- 范围：无序公开有限点；检查压缩前缀、y 坐标奇偶性、有限域平方根与解压结果。","- 对照：secp256k1 原生转换、elliptic 解析器、独立有限域平方根计算。","", "| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"","测试点数量："+cases.length,"","总体状态：**"+result.status.toUpperCase()+"**。","","本结果仅覆盖所列公开测试点，不构成对全部编码输入的形式化证明。"].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-078-public-compressed-point-audit.md"),md);
console.log(JSON.stringify({status:result.status,fixtureCount:result.fixtureCount,checks}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
