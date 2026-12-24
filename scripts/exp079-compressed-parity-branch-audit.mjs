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
const sqrtMod=n=>{const y=pow(n,(P+1n)/4n,P);return mod(y*y,P)===mod(n,P)?y:null;};
const labels=[1,2,3,5,7];
const cases=[];
for(const label of labels){
  const base=ec.g.mul(label);
  for(const [variant,point] of [["positive",base],["negated",base.neg()]]){
    const uncompressed=Buffer.from(point.encode("hex",false),"hex");
    const compressed=Buffer.from(secp256k1.publicKeyConvert(uncompressed,true));
    const roundTrip=Buffer.from(secp256k1.publicKeyConvert(compressed,false));
    const x=BigInt("0x"+uncompressed.toString("hex").slice(2,66));
    const y=BigInt("0x"+uncompressed.toString("hex").slice(66,130));
    const rootY=sqrtMod(mod(x*x*x+7n,P));
    const parity=Number(y&1n);
    const selected=rootY===null?null:(Number(rootY&1n)===parity?rootY:P-rootY);
    const parsed=ec.keyFromPublic(compressed).getPublic();
    const ellipticMatches=parsed.getX().toString(16).padStart(64,"0")===hex32(x)&&parsed.getY().toString(16).padStart(64,"0")===hex32(y);
    cases.push({fixture:String(label),variant,compressedPrefix:compressed[0],yParity:parity,independentDecompressionMatches:selected===y,ellipticDecompressionMatches:ellipticMatches,nativeRoundTripMatches:roundTrip.equals(uncompressed),compressedLength:compressed.length,uncompressedLength:uncompressed.length});
  }
}
const positive=cases.filter(x=>x.yParity===0).length;
const negative=cases.filter(x=>x.yParity===1).length;
const checks={
  bothYParitiesCovered:positive>0&&negative>0,
  evenParityUsesPrefix02:cases.filter(x=>x.yParity===0).every(x=>x.compressedPrefix===2),
  oddParityUsesPrefix03:cases.filter(x=>x.yParity===1).every(x=>x.compressedPrefix===3),
  allIndependentDecompressionsMatch:cases.every(x=>x.independentDecompressionMatches),
  allEllipticDecompressionsMatch:cases.every(x=>x.ellipticDecompressionMatches),
  allNativeRoundTripsMatch:cases.every(x=>x.nativeRoundTripMatches),
  allEncodedLengthsValid:cases.every(x=>x.compressedLength===33&&x.uncompressedLength===65)
};
const result={schema:"ecc-secp256k1-compressed-parity-branch-audit/v1",experiment:"EXP-079",status:Object.values(checks).every(Boolean)?"complete":"review-required",curve:"secp256k1",scope:"unordered public synthetic finite points and their public negations; SEC1 compressed parity branch coverage only",fixtureCount:cases.length,parityCoverage:{even:positive,odd:negative},checks,details:cases,note:"Public synthetic fixtures exercise both SEC1 y-parity branches. This is a forward encoding/decompression test only; it does not inspect ordered point trajectories or infer secret values."};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-079-compressed-parity-branch-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=["# EXP-079 · SEC1 压缩公钥奇偶分支覆盖审计","","- 范围：无序公开合成有限点及其公开负点；覆盖 y 偶数与奇数两种压缩前缀分支。","- 对照：secp256k1 原生压缩转换、elliptic 解压解析器、独立有限域平方根验证。","","| 检查项 | 结果 |","|---|---|",...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),"",`测试点数量：${cases.length}；偶数 y：${positive}；奇数 y：${negative}`,"","总体状态：**"+result.status.toUpperCase()+"**。","","本结果仅覆盖所列公开测试点，不构成对全部编码输入的形式化证明。"].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-079-compressed-parity-branch-audit.md"),md);
console.log(JSON.stringify({status:result.status,parityCoverage:result.parityCoverage,checks}));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
