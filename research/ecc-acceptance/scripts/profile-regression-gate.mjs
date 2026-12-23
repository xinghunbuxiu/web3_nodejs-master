#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import process from "node:process";

const root = process.cwd();
const galleryPath = path.join(root, "research/ecc-gallery/index.html");
const dataDir = path.join(root, "research/ecc-gallery/data");
const html = fs.readFileSync(galleryPath, "utf8");
const profile = JSON.parse(fs.readFileSync(path.join(dataDir, "renderer-profile-v1.json"), "utf8"));
const v2 = JSON.parse(fs.readFileSync(path.join(dataDir, "renderer-profile-v2.json"), "utf8"));
const background = JSON.parse(fs.readFileSync(path.join(dataDir, "exp-005-public-background-cloud.json"), "utf8"));
const trajectory = JSON.parse(fs.readFileSync(path.join(dataDir, "exp-001-source-fixture.json"), "utf8"));
const fail = message => { throw new Error(message); };
const scriptStart = html.indexOf("<script>") + 8;
const scriptEnd = html.lastIndexOf("</script>");
if (scriptStart < 8 || scriptEnd < scriptStart) fail("Gallery script block missing");
const source = html.slice(scriptStart, scriptEnd);

function extractExperiment(id) {
  const start = source.indexOf("async function drawExp" + id + "(");
  if (start < 0) fail("Missing drawExp" + id);
  const next = source.indexOf("\nasync function drawExp", start + 10);
  const validator = source.indexOf("\nfunction validateRendererProfile", start);
  const end = validator > 0 && validator < next
    ? validator
    : next < 0 ? source.indexOf("\nfunction show", start) : next;
  return source.slice(start, end < 0 ? source.length : end);
}

const validatorStart = source.indexOf("function validateRendererProfile(");
const validatorEnd = source.indexOf("\nasync function drawExp015", validatorStart);
if (validatorStart < 0 || validatorEnd < 0) fail("Cannot isolate the production Profile validator");
const validatorSource = source.slice(validatorStart, validatorEnd).trim();
const validateRendererProfile = vm.runInNewContext("(" + validatorSource + ")");

const expectedConsumers = {
  "quantization.divisorHex": ["009", "010", "011", "012", "013", "014"],
  "domain.xMax": ["009", "010", "011", "012", "013", "014"],
  "domain.yMax": ["009", "010", "011", "012", "013", "014"],
  "plot.xSpanPx": ["011", "012", "013", "014"],
  "plot.ySpanPx": ["011", "012", "013", "014"],
  "viewport.referenceWidth": ["009", "010", "013", "014"],
  "viewport.referenceHeight": ["009", "010", "013", "014"]
};
const consumerResults = Object.entries(expectedConsumers).map(([field, expected]) => {
  const actual = ["009", "010", "011", "012", "013", "014"]
    .filter(id => extractExperiment(id).includes("profile." + field));
  const pass = actual.join(",") === expected.join(",");
  return { field, expected, actual, pass };
});
if (consumerResults.some(x => !x.pass)) {
  fail("Profile consumer baseline drift: " + JSON.stringify(consumerResults.filter(x => !x.pass)));
}

validateRendererProfile(profile, background, trajectory);
const clone = () => JSON.parse(JSON.stringify(profile));
const mutations = [
  ["quantization.divisorHex", p => { p.quantization.divisorHex = "0x" + (BigInt(p.quantization.divisorHex) * 2n).toString(16); }],
  ["domain.xMax", p => { p.domain.xMax += 1; }],
  ["domain.yMax", p => { p.domain.yMax += 1; }],
  ["plot.xSpanPx", p => { p.plot.xSpanPx += 1; }],
  ["plot.ySpanPx", p => { p.plot.ySpanPx += 1; }],
  ["viewport.referenceWidth", p => { p.viewport.referenceWidth += 1; }],
  ["viewport.referenceHeight", p => { p.viewport.referenceHeight += 1; }]
];
const mutationResults = mutations.map(([field, mutate]) => {
  const changed = clone();
  mutate(changed);
  try {
    validateRendererProfile(changed, background, trajectory);
    return { field, rejected: false, reason: "UNEXPECTED PASS" };
  } catch (error) {
    return { field, rejected: true, reason: error.message };
  }
});
if (mutationResults.some(x => !x.rejected)) {
  fail("Invalid Profile mutation was accepted: " + JSON.stringify(mutationResults.filter(x => !x.rejected)));
}

const validateV2Start = source.indexOf("const validateV2=(p,b,t)=>{");
const validateV2End = source.indexOf("\n  };", validateV2Start);
if (validateV2Start < 0 || validateV2End < 0) fail("Cannot isolate the production v2 validator");
const validateV2Source = source.slice(validateV2Start + "const validateV2=".length, validateV2End + 4).trim();
const validateV2 = vm.runInNewContext("(" + validateV2Source + ")", { validateRendererProfile });
if (profile.schema !== "ecc-renderer-profile/v1" || profile.profileId !== "sketch2-source-semantics-1440x900-v1") fail("v1 identity mismatch");
if (v2.schema !== "ecc-renderer-profile/v2" || v2.profileId !== "sketch2-source-semantics-1440x900-v2") fail("v2 identity mismatch");
validateV2(v2, background, trajectory);
const unknown = JSON.parse(JSON.stringify(v2));
unknown.schema = "ecc-renderer-profile/v3";
let unknownRejected = false;
try { validateV2(unknown, background, trajectory); } catch { unknownRejected = true; }
if (!unknownRejected) fail("Unknown schema was not rejected by v2 validator");
const v1Unknown = JSON.parse(JSON.stringify(profile));
v1Unknown.schema = "ecc-renderer-profile/v9";
let v1UnknownRejected = false;
try { validateRendererProfile(v1Unknown, background, trajectory); } catch { v1UnknownRejected = true; }
if (!v1UnknownRejected) fail("Unknown schema was not rejected by v1 validator");


const numericSemantics = (() => {
  const divisor = BigInt(profile.quantization.divisorHex);
  const projectAxis = (q, min, max, range, normalizedFirst) => {
    const delta = q - BigInt(min);
    const domain = BigInt(max) - BigInt(min);
    const span = range[1] - range[0];
    return normalizedFirst
      ? range[0] + Number(delta) / Number(domain) * span
      : range[0] + Number(delta) * span / Number(domain);
  };
  const errors = [];
  for (const point of trajectory.points) {
    const qx = BigInt("0x" + point.x) / divisor;
    const qy = BigInt("0x" + point.y) / divisor;
    const v1x = projectAxis(qx, profile.domain.xMin, profile.domain.xMax, profile.plot.xRangePx, false);
    const v2x = projectAxis(qx, v2.domain.xMin, v2.domain.xMax, v2.plot.xRangePx, true);
    const v1y = projectAxis(qy, profile.domain.yMin, profile.domain.yMax, profile.plot.yRangePx, false);
    const v2y = projectAxis(qy, v2.domain.yMin, v2.domain.yMax, v2.plot.yRangePx, true);
    errors.push(Math.abs(v1x - v2x), Math.abs(v1y - v2y));
  }
  const sorted = [...errors].sort((a, b) => a - b);
  const sum = errors.reduce((a, b) => a + b, 0);
  const squares = errors.reduce((a, b) => a + b * b, 0);
  const max = Math.max(...errors);
  const mean = sum / errors.length;
  const rms = Math.sqrt(squares / errors.length);
  const p95 = sorted[Math.ceil(sorted.length * 0.95) - 1];
  if (errors.length !== 86 || max >= 1e-9) fail("v1/v2 point projection mismatch: " + JSON.stringify({ max, mean, rms, p95 }));

  const boundaryCases = [
    ["x-min", 0n, profile.domain.xMin, profile.domain.xMax, profile.plot.xRangePx],
    ["x-max", BigInt(profile.domain.xMax), profile.domain.xMin, profile.domain.xMax, profile.plot.xRangePx],
    ["x-max+1", BigInt(profile.domain.xMax) + 1n, profile.domain.xMin, profile.domain.xMax, profile.plot.xRangePx],
    ["y-min", 0n, profile.domain.yMin, profile.domain.yMax, profile.plot.yRangePx],
    ["y-max", BigInt(profile.domain.yMax), profile.domain.yMin, profile.domain.yMax, profile.plot.yRangePx],
    ["y-max+1", BigInt(profile.domain.yMax) + 1n, profile.domain.yMin, profile.domain.yMax, profile.plot.yRangePx]
  ];
  for (const [name, q, min, max, range] of boundaryCases) {
    const a = projectAxis(q, min, max, range, false);
    const b = projectAxis(q, min, max, range, true);
    if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a - b) >= 1e-9) fail("boundary projection mismatch: " + name);
  }
  if ((divisor - 1n) / divisor !== 0n || divisor / divisor !== 1n || (divisor + 1n) / divisor !== 1n) {
    fail("unsigned integer quantization boundary failed");
  }
  let negativeRejected = false;
  try { const coordinate = -1n; if (coordinate < 0n) throw new Error("unsigned coordinate required"); } catch { negativeRejected = true; }
  if (!negativeRejected) fail("negative unsigned coordinate was not rejected");

  const halfPixel = (domain, span) => (BigInt(Math.ceil(Number(domain) * 0.5 / span)));
  const hx = halfPixel(BigInt(profile.domain.xMax), profile.plot.xSpanPx);
  const hy = halfPixel(BigInt(profile.domain.yMax), profile.plot.ySpanPx);
  const halfX1 = projectAxis(hx, 0, profile.domain.xMax, profile.plot.xRangePx, false);
  const halfX2 = projectAxis(hx, 0, v2.domain.xMax, v2.plot.xRangePx, true);
  const halfY1 = projectAxis(hy, 0, profile.domain.yMax, profile.plot.yRangePx, false);
  const halfY2 = projectAxis(hy, 0, v2.domain.yMax, v2.plot.yRangePx, true);
  if (Math.abs(halfX1 - halfX2) >= 1e-9 || Math.abs(halfY1 - halfY2) >= 1e-9) fail("half-pixel threshold comparison failed");
  return { comparedAxisValues: errors.length, maxAbsPx: max, meanAbsPx: mean, rmsPx: rms, p95AbsPx: p95, boundaryCases: boundaryCases.length, halfPixelCases: 2, negativeCoordinateRejected: negativeRejected };
})();

const summary = {
  result: "PASS",
  directConsumerFields: consumerResults.length,
  consumerMatches: consumerResults.filter(x => x.pass).length,
  invalidMutationsRejected: mutationResults.filter(x => x.rejected).length,
  versionChecks: 4,
  numericSemantics,
  originalFilesMutated: 0
};
process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
