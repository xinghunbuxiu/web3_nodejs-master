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
const fromHex = (s) => BigInt("0x" + s);
const to32 = (n) => n.toString(16).padStart(64, "0");
const onCurve = (x, y) => mod(y * y - x * x * x - 7n, P) === 0n;
const parsePoint = (hex) => ({ x: fromHex(hex.slice(2, 66)), y: fromHex(hex.slice(66, 130)) });

function checkNative(hex) {
  try { return secp256k1.publicKeyVerify(Buffer.from(hex, "hex")); }
  catch { return false; }
}
function checkElliptic(hex) {
  try { return ec.keyFromPublic(hex, "hex").validate().result === true; }
  catch { return false; }
}
function checkEthers(hex) {
  try {
    const encoded = SigningKey.computePublicKey("0x" + hex, false).slice(2).toLowerCase();
    return encoded === hex.toLowerCase();
  } catch { return false; }
}
function inspect(name, hex, expectedValid) {
  const point = parsePoint(hex);
  const equationValid = point.x < P && point.y < P && onCurve(point.x, point.y);
  const accepted = {
    secp256k1: checkNative(hex),
    elliptic: checkElliptic(hex),
    ethers: checkEthers(hex)
  };
  return {
    name,
    expectedValid,
    xInField: point.x < P,
    yInField: point.y < P,
    curveEquationValid: equationValid,
    accepted,
    acceptedByAll: Object.values(accepted).every(Boolean),
    rejectedByAll: Object.values(accepted).every(v => !v),
    behaviorAgreement: new Set(Object.values(accepted)).size === 1
  };
}

const fixtures = ["1", "2", "3"].map(v => v.padStart(64, "0"));
const valid = [];
for (let i = 0; i < fixtures.length; i++) {
  const compressed = Buffer.from(secp256k1.publicKeyCreate(Buffer.from(fixtures[i], "hex"), true));
  const uncompressed = Buffer.from(secp256k1.publicKeyCreate(Buffer.from(fixtures[i], "hex"), false));
  const hex = uncompressed.toString("hex");
  const { x, y } = parsePoint(hex);
  valid.push(inspect("generator-multiple-" + (i + 1), hex, true));
  const negated = "04" + to32(x) + to32(mod(-y, P));
  valid.push(inspect("public-point-negation-" + (i + 1), negated, true));
  if (!checkNative(compressed.toString("hex"))) throw new Error("Compressed fixture rejected");
}

const base = Buffer.from(secp256k1.publicKeyCreate(Buffer.from(fixtures[0], "hex"), false)).toString("hex");
const { x, y } = parsePoint(base);
const invalidHex = [
  ["x-equals-field-prime", "04" + to32(P) + to32(y)],
  ["y-equals-field-prime", "04" + to32(x) + to32(P)],
  ["off-curve-zero-zero", "04" + to32(0n) + to32(0n)],
  ["off-curve-y-incremented", "04" + to32(x) + to32(mod(y + 1n, P))],
  ["off-curve-near-boundary", "04" + to32(P - 1n) + to32(P - 1n)]
];
const invalid = invalidHex.map(([name, hex]) => inspect(name, hex, false));
const checks = {
  validPointsSatisfyCurveEquation: valid.every(v => v.curveEquationValid),
  validPointsAcceptedByAll: valid.every(v => v.acceptedByAll),
  invalidPointsFailCurveEquation: invalid.every(v => !v.curveEquationValid),
  invalidPointsRejectedByAll: invalid.every(v => v.rejectedByAll),
  implementationAgreement: [...valid, ...invalid].every(v => v.behaviorAgreement)
};
const pass = Object.values(checks).every(Boolean);
const result = {
  schema: "ecc-secp256k1-coordinate-boundary-audit/v1",
  experiment: "EXP-073",
  status: pass ? "complete" : "review-required",
  curve: "secp256k1",
  scope: "public affine-point coordinate bounds and curve-membership validation only",
  fieldPrime: "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f",
  implementations: ["secp256k1", "elliptic", "ethers"],
  validPoints: valid,
  invalidPoints: invalid,
  checks,
  note: "Scalars 1, 2, 3 are used only as public toy fixtures to derive public curve points; no secret recovery or ordered trajectory analysis."
};
fs.mkdirSync(path.join(root, "research/ecc-acceptance/results"), { recursive: true });
fs.mkdirSync(path.join(root, "research/ecc-acceptance/reports"), { recursive: true });
fs.writeFileSync(path.join(root, "research/ecc-acceptance/results/exp-073-coordinate-boundary-audit.json"), JSON.stringify(result, null, 2) + "\n");
const rows = [...valid, ...invalid].map(v => "| " + v.name + " | " + (v.curveEquationValid ? "是" : "否") + " | " + (v.accepted.secp256k1 ? "接受" : "拒绝") + " | " + (v.accepted.elliptic ? "接受" : "拒绝") + " | " + (v.accepted.ethers ? "接受" : "拒绝") + " |");
const md = [
  "# EXP-073 · secp256k1 坐标边界与曲线成员校验",
  "",
  "- 范围：公开仿射点坐标边界、曲线方程成员关系及三实现输入校验一致性。",
  "- 正向样本：3 个公开玩具点及其群取负点。",
  "- 负向样本：x/y 等于字段素数、明显不在曲线上的坐标组合。",
  "- 不涉及秘密恢复或有序轨迹分析。",
  "",
  "| 检查项 | 结果 |",
  "|---|---|",
  ...Object.entries(checks).map(([k, v]) => "| " + k + " | " + (v ? "PASS" : "REVIEW") + " |"),
  "",
  "## 逐点结果",
  "",
  "| 样本 | 曲线方程 | libsecp256k1 | elliptic | ethers |",
  "|---|---|---|---|---|",
  ...rows,
  "",
  "总体状态：**" + result.status.toUpperCase() + "**。"
].join("\n") + "\n";
fs.writeFileSync(path.join(root, "research/ecc-acceptance/reports/exp-073-coordinate-boundary-audit.md"), md);
console.log(JSON.stringify(result));
if (!pass) process.exitCode = 1;
