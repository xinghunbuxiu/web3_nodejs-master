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

const summary = {
  result: "PASS",
  directConsumerFields: consumerResults.length,
  consumerMatches: consumerResults.filter(x => x.pass).length,
  invalidMutationsRejected: mutationResults.filter(x => x.rejected).length,
  versionChecks: 4,
  originalFilesMutated: 0
};
process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
