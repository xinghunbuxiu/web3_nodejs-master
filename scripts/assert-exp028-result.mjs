import fs from "node:fs";

const path = "research/ecc-acceptance/results/exp-028-multiscale-quadrat.json";
const x = JSON.parse(fs.readFileSync(path, "utf8"));

if (x.input.uniqueCoordinates !== 2648) throw new Error("EXP-028 unique point count mismatch");
if (x.method.grids.join(",") !== "4x4,8x8,16x16,32x32") throw new Error("EXP-028 grid levels mismatch");
if (x.grids.length !== 4 || x.grids.some((g) => g.counts.length !== g.cells)) {
  throw new Error("EXP-028 grid count shape mismatch");
}
if (x.summary.calibrationCount !== 999) throw new Error("EXP-028 calibration count mismatch");
if (!(x.summary.globalMonteCarloPValue > 0 && x.summary.globalMonteCarloPValue <= 1)) {
  throw new Error("EXP-028 invalid p-value");
}

console.log(JSON.stringify(x.summary));
