# ECC Sparse Checkpoint Gap-6 Memory Baseline

Date: 2026-12-20  
Branch: `research/ecc-math-validation`  
Workflow: [ECC sparse checkpoint memory benchmark #50638625405](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50638625405)  
Artifact: `ecc-sparse-checkpoint-gap6-memory-50638625405`

## Scope

Measure the existing exact six-round bounded meet-in-the-middle decoder before considering a seven-round extension. The benchmark uses a deterministic synthetic secp256k1 internal trace, constructs both half tables, decodes the first six transitions, and checks the recovered digit sequence against the exact endpoint.

This is an implementation capacity measurement. It is not an endpoint-only private-key recovery experiment.

## Result

| Metric | Observed |
|---|---:|
| Gap length | 6 |
| Entries per half-table | 262,144 |
| First cold build + decode | 17,483.97 ms |
| Second warm decode | 4,635.18 ms |
| RSS before | 54.01 MiB |
| RSS after cold decode | 264.99 MiB |
| Peak RSS | 265.86 MiB |
| V8 heap before | 6.72 MiB |
| V8 heap after cold decode | 199.77 MiB |
| Cold RSS increase | 210.98 MiB |
| Cold V8 heap increase | 193.05 MiB |
| Exact endpoint verification | Passed |
| Recovered digit sequence | Passed |

The post-warm heap reading was 191.64 MiB, slightly lower than the post-cold reading. This is consistent with normal garbage collection and does not indicate that the cached tables were released; the warm decode completed successfully.

## Interpretation

1. The current gap-6 implementation is feasible on the GitHub-hosted Ubuntu runner, with a measured process peak below 266 MiB for this one run.
2. The cold path includes two 262,144-entry tables and the exact endpoint search. The warm path still scans the retained left table and performs point subtraction / key construction for candidate lookups.
3. The left table retains a point object alongside its packed Gray-code value. Both tables use stringified affine coordinates as Map keys. These are likely major memory contributors, but this run does not isolate their individual costs.
4. A seven-round split has 2,097,152 entries per half, eight times the gap-6 cardinality. A strictly linear first-order projection from this single run is approximately:
   - 1.51 GiB additional V8 heap (8 × 193.05 MiB);
   - 1.65 GiB additional RSS (8 × 210.98 MiB);
   - roughly 1.70 GiB total peak RSS after adding the measured starting process footprint.
   
   These are planning estimates only. V8 Map/string allocation, garbage collection, allocator fragmentation, and runner conditions can make actual growth nonlinear. No gap-7 run has been performed.

## Decision

Do not increase the supported maximum gap yet.

The next experiment should isolate representation costs at gap 6 before changing the algorithm:
- measure the left and right table build phases separately;
- compare current string-key Map storage with a compact coordinate-key/index representation;
- preserve exact point equality and final endpoint replay verification;
- repeat the baseline in fresh processes before making a performance claim.

Only after a compact representation is validated and its memory profile is measured should a seven-round capacity experiment be considered.

## Reproducibility

Run:

```bash
npm ci --no-audit --no-fund
node research/ecc-sparse-checkpoint-memory-benchmark.js
```

The benchmark emits JSON including cold/warm elapsed time, process RSS, V8 heap, external memory, and OS-reported peak RSS.
