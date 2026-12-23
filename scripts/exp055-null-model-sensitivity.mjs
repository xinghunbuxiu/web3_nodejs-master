// EXP-055 deterministic spatial null-model sensitivity runner.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/exp-005-public-background-cloud.json"), "utf8"));
const profile = JSON.parse(fs.readFileSync(path.join(root, "research/ecc-gallery/data/renderer-profile-v1.json"), "utf8"));
if (profile.schema !== "ecc-renderer-profile/v1" || profile.profileId !== "sketch2-source-semantics-1440x900-v1") throw Error("renderer profile mismatch");

const divisor = BigInt(profile.quantization.divisorHex);
const unique = new Map();
for (const q of fixture.points) {
  const x = BigInt(q.x) / divisor, y = BigInt(q.y) / divisor;
  unique.set(x + "," + y, [Number(x) / profile.domain.xMax, Number(y) / profile.domain.yMax]);
}
const points = [...unique.values()], N = points.length;
if (N !== 2648) throw Error("unexpected public background point count: " + N);
const bounds = points.reduce((a, p) => ({
  minX: Math.min(a.minX, p[0]), maxX: Math.max(a.maxX, p[0]),
  minY: Math.min(a.minY, p[1]), maxY: Math.max(a.maxY, p[1])
}), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
const anchor = [(bounds.minX + bounds.maxX) / 2, (bounds.minY + bounds.maxY) / 2];
const maxR = Math.max(...points.map(p => Math.hypot(p[0] - anchor[0], p[1] - anchor[1])));
const xMarginal = points.map(p => p[0]), yMarginal = points.map(p => p[1]);
const targets = [{ B: 5, S: 32, priorP: 0.085 }, { B: 8, S: 8, priorP: 0.09 }];
const SIMS = 4999, seeds = [0x55ec1001, 0x55ec2002];

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
}
function inside(x, y) {
  return x >= bounds.minX && x <= bounds.maxX && y >= bounds.minY && y <= bounds.maxY &&
    Math.hypot(x - anchor[0], y - anchor[1]) <= maxR;
}
function sample(random, model, acceptance) {
  const out = new Array(N);
  let i = 0, proposals = 0;
  while (i < N) {
    proposals++;
    let x, y;
    if (model === "conditioned-uniform") {
      x = bounds.minX + random() * (bounds.maxX - bounds.minX);
      y = bounds.minY + random() * (bounds.maxY - bounds.minY);
    } else {
      x = xMarginal[Math.floor(random() * N)];
      y = yMarginal[Math.floor(random() * N)];
    }
    if (inside(x, y)) out[i++] = [x, y];
  }
  acceptance.proposals += proposals;
  acceptance.accepted += N;
  return out;
}
function countCells(samplePoints, B, S) {
  const cells = new Uint32Array(B * S);
  for (const p of samplePoints) {
    const dx = p[0] - anchor[0], dy = p[1] - anchor[1];
    const radius = Math.hypot(dx, dy) / maxR;
    let angle = Math.atan2(dy, dx);
    if (angle < 0) angle += 2 * Math.PI;
    const b = Math.min(B - 1, Math.floor(radius * B));
    const s = Math.min(S - 1, Math.floor(angle / (2 * Math.PI) * S));
    cells[b * S + s]++;
  }
  return cells;
}
function runCase(model, target, seed) {
  const salt = model === "conditioned-uniform" ? 0x10101 : 0x20202;
  const random = rng(seed ^ (target.B * 1009) ^ (target.S * 9176) ^ salt);
  const acceptance = { proposals: 0, accepted: 0 };
  const observed = countCells(points, target.B, target.S);
  const cellCount = target.B * target.S;
  const sums = new Float64Array(cellCount), sums2 = new Float64Array(cellCount);
  const replicates = new Array(SIMS);
  for (let k = 0; k < SIMS; k++) {
    const c = countCells(sample(random, model, acceptance), target.B, target.S);
    replicates[k] = c;
    for (let j = 0; j < cellCount; j++) { sums[j] += c[j]; sums2[j] += c[j] * c[j]; }
  }
  const means = Array.from(sums, v => v / SIMS);
  const sds = Array.from(sums2, (v, j) => Math.sqrt(Math.max(0, (v - sums[j] * sums[j] / SIMS) / (SIMS - 1))));
  const z = Array.from(observed, (v, j) => (v - means[j]) / (sds[j] || 1));
  const observedMax = Math.max(...z.map(Math.abs));
  let exceedances = 0;
  for (const c of replicates) {
    let m = 0;
    for (let j = 0; j < cellCount; j++) m = Math.max(m, Math.abs((c[j] - means[j]) / (sds[j] || 1)));
    if (m >= observedMax) exceedances++;
  }
  const p = (1 + exceedances) / (SIMS + 1), se = Math.sqrt(p * (1 - p) / (SIMS + 1));
  return {
    model, radialBands: target.B, angularSectors: target.S, priorEXP053P: target.priorP,
    seed: "0x" + seed.toString(16), simulations: SIMS, maxAbsStandardScore: Number(observedMax.toFixed(6)),
    exceedances, jointMonteCarloP: Number(p.toFixed(6)), monteCarloSE: Number(se.toFixed(6)),
    approx95CI: [Number(Math.max(0, p - 1.96 * se).toFixed(6)), Number(Math.min(1, p + 1.96 * se).toFixed(6))],
    observedCellTotal: observed.reduce((a, b) => a + b, 0),
    proposalAcceptanceRate: Number((acceptance.accepted / acceptance.proposals).toFixed(6))
  };
}

const results = [];
for (const target of targets) for (const model of ["conditioned-uniform", "independent-empirical-marginals"]) for (const seed of seeds) {
  results.push(runCase(model, target, seed));
}
const result = {
  schema: "ecc-null-model-sensitivity/v1", experiment: "EXP-055",
  scope: "unordered public synthetic background point cloud only; no ordered trajectory, secret scalar, or recovery analysis",
  source: { fixture: "exp-005-public-background-cloud.json", rawRecords: fixture.points.length, uniqueCoordinates: N, profileId: profile.profileId, coordinateOrderUsed: false },
  geometry: { anchorId: "bounds-center", anchor, maxObservedRadius: maxR, bounds },
  method: {
    simulationsPerSeed: SIMS, seeds: seeds.map(x => "0x" + x.toString(16)), configurations: targets,
    models: [
      { id: "conditioned-uniform", description: "Uniform proposals in the observed bounding rectangle, rejection-conditioned on the fixed maximum-radius disk." },
      { id: "independent-empirical-marginals", description: "Independently draw X and Y from their observed empirical marginal distributions, rejection-conditioned on the same fixed support. This preserves the proposal marginals, not the post-conditioning marginals exactly." }
    ],
    statistic: "Maximum absolute standardized residual across all radial-band × angular-sector cells, calibrated against replicate maxima under each null model.",
    fixedSupport: true, fixedObservedAnchor: true, fixedObservedMaxRadius: true,
    selectionEffect: "The two configurations were selected from EXP-053 after viewing its results; this is a sensitivity follow-up, not an independent confirmatory test."
  },
  results,
  conclusion: "Compare each configuration across the two null models and seeds. A change in calibrated p-values indicates sensitivity to the assumed spatial background process; neither model is asserted to be the true generating mechanism."
};
if (results.length !== 8 || results.some(x => x.observedCellTotal !== N || x.simulations !== SIMS || !Number.isFinite(x.jointMonteCarloP) || !Number.isFinite(x.maxAbsStandardScore) || x.maxAbsStandardScore > 100 || x.proposalAcceptanceRate <= 0 || x.proposalAcceptanceRate > 1)) throw Error("EXP-055 acceptance failed");

const json = JSON.stringify(result, null, 2) + "\n";
for (const file of ["research/ecc-acceptance/results/exp-055-null-model-sensitivity.json", "research/ecc-gallery/data/exp-055-null-model-sensitivity.json"]) {
  const targetPath = path.join(root, file); fs.mkdirSync(path.dirname(targetPath), { recursive: true }); fs.writeFileSync(targetPath, json);
}
const rows = results.map(x => `| ${x.model} | ${x.radialBands}×${x.angularSectors} | ${x.seed} | ${x.jointMonteCarloP.toFixed(4)} | ${x.approx95CI[0].toFixed(4)}–${x.approx95CI[1].toFixed(4)} | ${x.maxAbsStandardScore.toFixed(3)} | ${x.exceedances}/${SIMS} | ${(100*x.proposalAcceptanceRate).toFixed(1)}% |`).join("\n");
const report = `# EXP-055 · 空间零假设敏感性分析

## 范围
仅使用 EXP-005 的无序公开合成背景点云：原始记录 ${fixture.points.length}，量化去重后 ${N} 点。不读取或使用任何有序状态序列、秘密标量或秘密索引。

## 设计
固定包围盒中心锚点、观测最大半径、矩形与圆盘交集支持域，以及 EXP-053 中两个近阈值配置（5×32、8×8）。每个零假设模型、配置和种子运行 ${SIMS.toLocaleString()} 次模拟。

## 零假设模型
1. **条件均匀模型**：在观测包围矩形中均匀提议，并拒绝固定最大半径圆盘外的点。
2. **独立经验边际模型**：分别从观测 X、Y 经验边际分布独立抽样，再按同一固定支持域拒绝采样。它保留的是提议分布的经验边际；经过支持域条件化后，边际不再严格保持不变。

两种模型都不是对真实生成机制的断言，而是对空间背景假设的敏感性对照。

## 结果
| 模型 | 配置 | 种子 | 联合 p | 近似 95% 区间 | 最大 |z| | 超越次数 | 接受率 |
|---|---|---|---:|---:|---:|---:|---:|
${rows}

## 解释与限制
比较相同配置下两种模型的联合 p 值及双种子稳定性。若 p 值随零假设变化，说明统计结论依赖背景模型；不能据此判断哪种模型是真实机制。配置由 EXP-053 结果筛选，存在选择效应，因此本实验是敏感性分析，不是独立预注册确认检验。模拟 p 值只描述该点云相对于指定模型的偏离程度，不提供任何密码学秘密或恢复信息。
`;
for (const file of ["research/ecc-acceptance/reports/exp-055-null-model-sensitivity.md", "research/ecc-gallery/reports/exp-055-null-model-sensitivity.md"]) fs.writeFileSync(path.join(root, file), report);
console.log(JSON.stringify({ points: N, modelCount: 2, configurations: targets.length, seeds: seeds.length, simulationsPerCase: SIMS, results }, null, 2));
