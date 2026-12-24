import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import elliptic from "elliptic";
import secp256k1 from "secp256k1";
import { SigningKey } from "ethers";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ec = new elliptic.ec("secp256k1");
const P = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
const mod = (n, m) => ((n % m) + m) % m;
const to32 = n => n.toString(16).padStart(64, "0");
const fromHex = s => BigInt("0x" + s);
const modPow = (base, exponent, modulus) => { let b=mod(base,modulus), e=exponent, out=1n; while(e>0n){ if(e&1n) out=mod(out*b,modulus); b=mod(b*b,modulus); e>>=1n; } return out; };
const inverse = n => { const v=mod(n,P); if(v===0n) throw new Error("inverse of zero"); return modPow(v,P-2n,P); };
const parse = hex => ({ x: fromHex(hex.slice(2, 66)), y: fromHex(hex.slice(66, 130)) });
const onCurve = ({x,y}) => x < P && y < P && mod(y*y - x*x*x - 7n, P) === 0n;
const pointHex = n => Buffer.from(secp256k1.publicKeyCreate(Buffer.from(n.toString(16).padStart(64,"0"),"hex"), false)).toString("hex");
const addAffine = (a,b) => {
  if (a.x === b.x && mod(a.y + b.y,P) === 0n) return null;
  const slope = a.x === b.x
    ? mod((3n*a.x*a.x) * inverse(2n*a.y),P)
    : mod((b.y-a.y) * inverse(b.x-a.x),P);
  const x = mod(slope*slope-a.x-b.x,P);
  const y = mod(slope*(a.x-x)-a.y,P);
  return {x,y};
};
const cases = [[1,1,2],[1,2,3],[2,2,4],[1,3,4],[2,3,5]];
const rows = [];
for (const [a,b,sum] of cases) {
  const ah=pointHex(BigInt(a)), bh=pointHex(BigInt(b)), expected=pointHex(BigInt(sum));
  const ea=ec.keyFromPublic(ah,"hex").getPublic();
  const eb=ec.keyFromPublic(bh,"hex").getPublic();
  const ellipticHex=ea.add(eb).encode("hex",false).slice(2);
  const native=Buffer.from(secp256k1.publicKeyCombine([Buffer.from(ah,"hex"),Buffer.from(bh,"hex")],false)).toString("hex");
  const parsed=parse(expected);
  const independent=addAffine(parse(ah),parse(bh));
  const ethersRoundTrip=SigningKey.computePublicKey("0x"+native,false).slice(2).toLowerCase()===native;
  rows.push({
    operands:[a,b],
    expectedPublicFixture:sum,
    ellipticMatchesExpected:ellipticHex===expected,
    secp256k1MatchesExpected:native===expected,
    implementationsAgree:ellipticHex===native,
    independentAffineFormulaMatches:independent!==null&&independent.x===parsed.x&&independent.y===parsed.y,
    resultOnCurve:onCurve(parse(native)),
    ethersAcceptsResult:ethersRoundTrip
  });
}
const checks={
  ellipticMatchesAllExpected:rows.every(x=>x.ellipticMatchesExpected),
  secp256k1MatchesAllExpected:rows.every(x=>x.secp256k1MatchesExpected),
  implementationsAgree:rows.every(x=>x.implementationsAgree),
  independentAffineFormulaMatches:rows.every(x=>x.independentAffineFormulaMatches),
  allResultsOnCurve:rows.every(x=>x.resultOnCurve),
  ethersAcceptsAllResults:rows.every(x=>x.ethersAcceptsResult)
};
const result={
  schema:"ecc-secp256k1-public-group-law-audit/v1",
  experiment:"EXP-074",
  status:Object.values(checks).every(Boolean)?"complete":"review-required",
  curve:"secp256k1",
  scope:"forward public-point addition consistency using small public toy fixtures; no secret recovery or ordered trajectory analysis",
  implementations:["elliptic","secp256k1","ethers"],
  independentCheck:"standalone affine group-law formula over the secp256k1 field",
  cases:rows,
  checks,
  note:"Small integers label public test fixtures only; only public points and their forward addition results are compared."
};
fs.mkdirSync(path.join(root,"research/ecc-acceptance/results"),{recursive:true});
fs.mkdirSync(path.join(root,"research/ecc-acceptance/reports"),{recursive:true});
fs.writeFileSync(path.join(root,"research/ecc-acceptance/results/exp-074-public-group-law-audit.json"),JSON.stringify(result,null,2)+"\n");
const md=[
"# EXP-074 · secp256k1 公开点加法一致性审计",
"",
"- 范围：公开点正向加法，不涉及秘密恢复或有序轨迹分析。",
"- 交叉验证：elliptic、secp256k1、ethers 公钥解析。",
"- 独立校验：单独实现的仿射群加法公式及曲线方程。",
"",
"| 检查项 | 结果 |",
"|---|---|",
...Object.entries(checks).map(([k,v])=>"| "+k+" | "+(v?"PASS":"REVIEW")+" |"),
"",
"## 测试组合",
"",
"| 公开点组合 | 预期结果标签 | elliptic | secp256k1 | 仿射公式 | 曲线上 | ethers 可解析 |",
"|---|---:|---|---|---|---|---|",
...rows.map(x=>"| "+x.operands.join(" + ")+" | "+x.expectedPublicFixture+" | "+(x.ellipticMatchesExpected?"一致":"不一致")+" | "+(x.secp256k1MatchesExpected?"一致":"不一致")+" | "+(x.independentAffineFormulaMatches?"一致":"不一致")+" | "+(x.resultOnCurve?"是":"否")+" | "+(x.ethersAcceptsResult?"是":"否")+" |"),
"",
"总体状态：**"+result.status.toUpperCase()+"**。"
].join("\n")+"\n";
fs.writeFileSync(path.join(root,"research/ecc-acceptance/reports/exp-074-public-group-law-audit.md"),md);
console.log(JSON.stringify(result));
if(!Object.values(checks).every(Boolean))process.exitCode=1;
