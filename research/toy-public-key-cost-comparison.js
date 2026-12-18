'use strict';

// Parent-side benchmark harness. Candidate subprocesses receive public inputs only.
// This compares measured toy-group work; it is not a secp256k1 attack.
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const BSGS = path.join(__dirname, 'toy-public-key-bsgs.js');
const MITM = path.join(__dirname, 'toy-comb-mitm.js');

function runCandidate(script, input) {
  const child = spawnSync(process.execPath, [script], {
    input: JSON.stringify(input),
    encoding: 'utf8',
    timeout: 5000,
    maxBuffer: 1024 * 1024
  });
  if (child.error) throw child.error;
  if (child.status !== 0) throw new Error(child.stderr || 'candidate process failed');
  return JSON.parse(child.stdout);
}
function compare(publicInput) {
  const bsgs = runCandidate(BSGS, publicInput);
  const mitm = runCandidate(MITM, publicInput);
  return {
    bsgs: {
      recovered: bsgs.scalar !== null,
      babyTableEntries: bsgs.babySteps,
      giantSteps: bsgs.giantSteps,
      totalGroupOperationsUpperBound: bsgs.babySteps + bsgs.giantSteps
    },
    sixLimbMitm: {
      recovered: mitm.scalar !== null,
      tableSide: mitm.tableSide,
      tableBits: mitm.tableBits,
      searchBits: mitm.searchBits,
      tableUniqueEntries: mitm.tableUniqueEntries,
      tableEnumeratedEntries: mitm.tableEnumeratedEntries,
      searchEnumeratedEntries: mitm.searchEnumeratedEntries,
      totalEnumeratedEntries: mitm.totalEnumeratedEntries,
      verificationChecks: mitm.verificationChecks
    },
    sameRecoveredScalar: bsgs.scalar === mitm.scalar,
    interpretation: 'Toy-only measured comparison. Table entries are not directly equivalent to group-operation counts; no extrapolation to secp256k1.'
  };
}
if (require.main === module) {
  let input;
  try { input = JSON.parse(require('node:fs').readFileSync(0, 'utf8')); }
  catch { process.stderr.write('invalid JSON input\n'); process.exit(2); }
  try { process.stdout.write(JSON.stringify(compare(input), null, 2) + '\n'); }
  catch (error) { process.stderr.write(error.message + '\n'); process.exit(2); }
}
module.exports = { compare };
