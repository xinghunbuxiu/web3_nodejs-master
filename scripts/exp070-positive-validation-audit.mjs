import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const ec=new elliptic.ec("secp256k1");
const vectors=[{privateKey:"1",message:"EXP-070 test vector A"},{privateKey:"2",message:"EXP-070 test vector B"},{privateKey:"3",message:"EXP-070 test vector C"}];
const rows=[];
for(const [index,v] of vectors.entries()){
 const key=ec.keyFromPrivate(v.privateKey,"hex");
 const pub=key.getPublic(true,"hex");
 const digest=ec.hash().update(v.message).digest();
 const sig=key.sign(digest,{canonical:true});
 const verify=ec.keyFromPublic(pub,"hex");
 rows.push({vector:index+1,publicKeyBytes:pub.length/2,signatureVerified:verify.verify(digest,sig),tamperedMessageRejected:!verify.verify(ec.hash().update(v.message+" (tampered)").digest(),sig),alteredSignatureRejected:!verify.verify(digest,{r:sig.r.addn(1),s:sig.s}),lowS:sig.s.cmp(ec.n.shrn(1))<=0});
}
let invalidPointRejected=false;
try{const p="fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f";ec.keyFromPublic("02"+p,"hex");}catch{invalidPointRejected=true;}
const checks={validPublicKeyAndSignature:rows.every(x=>x.signatureVerified),alteredMessageRejected:rows.every(x=>x.tamperedMessageRejected),alteredSignatureRejected:rows.every(x=>x.alteredSignatureRejected),canonicalLowS:rows.every(x=>x.lowS),outOfFieldPointRejected:invalidPointRejected};
const allPass=Object.values(checks).every(Boolean)&&rows.length===3;
const result={schema:"ecc-positive-validation-audit/v1",experiment:"EXP-070",status:allPass?"complete":"failed",scope:"positive-path and input-validation audit only; no key recovery",curve:"secp256k1",vectors:rows,invalidPointRejected,checks,note:"Private scalars 1, 2, 3 are public toy test fixtures only; never production credentials."};
for(const file of ["research/ecc-acceptance/results/exp-070-positive-validation-audit.json","research/ecc-gallery/data/exp-070-positive-validation-audit.json"])fs.writeFileSync(path.join(root,file),JSON.stringify(result,null,2)+"\n");
const lines=["# EXP-070 · secp256k1 正向验证与输入校验审计","","- 范围：仅验证公开测试向量的公钥编码、签名/验签、篡改拒绝和无效曲线输入拒绝。","- 曲线：secp256k1；固定测试标量 1、2、3，仅为公开玩具测试夹具。","- 不执行私钥恢复、秘密标量推断或密钥搜索。","","## 验收项","","| 检查 | 结果 |","|---|---|","| 有效签名通过验签 | "+(checks.validPublicKeyAndSignature?"PASS":"FAIL")+" |","| 篡改消息被拒绝 | "+(checks.alteredMessageRejected?"PASS":"FAIL")+" |","| 篡改签名被拒绝 | "+(checks.alteredSignatureRejected?"PASS":"FAIL")+" |","| 签名满足 low-S 规范化 | "+(checks.canonicalLowS?"PASS":"FAIL")+" |","| 超出有限域的公钥点被拒绝 | "+(checks.outOfFieldPointRejected?"PASS":"FAIL")+" |","","总体状态：**"+result.status.toUpperCase()+"**。"];
for(const file of ["research/ecc-acceptance/reports/exp-070-positive-validation-audit.md","research/ecc-gallery/reports/exp-070-positive-validation-audit.md"])fs.writeFileSync(path.join(root,file),lines.join("\n")+"\n");
console.log(JSON.stringify(result));if(!allPass)process.exitCode=1;