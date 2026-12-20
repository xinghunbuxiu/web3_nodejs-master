# ECC Research Run 50626988586

- Branch: `research/ecc-math-validation`
- Commit under test: `44ee04d8ca588f6d4e4c453b9591ea100c29cd96`
- Workflow: [ECC math validation and experiments](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50626988586)
- Result: both jobs succeeded.

## Sparse Comb checkpoint decoder

The Gray-code enumeration now builds weighted basis points by repeated doubling:
\[
B,2B,4B,\ldots,2^{m-1}B.
\]
This preserves the coefficient bit weights while avoiding repeated generic scalar multiplication during basis preparation.

The full Node test suite passed: 149 tests, 149 passed, 0 failed. The focused trajectory/reverse-residual job also passed.

Comparison with the immediately preceding successful run:

| Test | Before (ms) | After (ms) | Change |
|---|---:|---:|---:|
| Bounded MITM exact Comb gaps | 19,578.09 | 14,764.53 | -24.6% |
| Sparse checkpoint reconstruction | 1,855.14 | 1,472.68 | -20.6% |

This is a single-run CI comparison, not a controlled benchmark distribution. It supports keeping the simpler doubling precomputation, but a repeated benchmark is needed before treating the percentage as stable.

## Scalar-bit and stride experiments

The preregistered `ddx1Top32 -> scalar bit 42` experiment used 4,096 training and 4,096 independent test samples per seed:

| Seed | Held-out balanced accuracy | Permutation p | Both controls passed |
|---|---:|---:|---|
| 20261227 | 51.58% | 0.012 | Yes |
| 20261228 | 50.14% | 0.459 | No |
| 20261229 | 49.71% | 0.661 | No |

Only one of three independent seeds passed. The effect did not replicate and is not evidence of a reliable scalar-bit predictor.

The preregistered stride sweep also failed its familywise max-statistic test on all three seeds:

| Seed | Best stride | Held-out balanced accuracy | Familywise p |
|---|---:|---:|---:|
| 20270105 | 34 | 50.98% | 0.720 |
| 20270106 | 34 | 51.44% | 0.531 |
| 20270107 | 3 | 52.50% | 0.074 |

The best stride changed between seeds; none passed the familywise threshold.

The independent-seed coordinate feature replication aggregate evaluated 182 feature/bit comparisons and found **0 replicated signals** at FDR 0.05.

## Multi-scale geometry interpretation

The grid-pyramid audit compared the 2,752-point Comb public table with independent random public points at progressively coarser grids. As resolution decreases, coordinate collisions increase and nearest-neighbour identities are lost; pairwise-distance correlations remain high because the quantization error is small relative to the full coordinate span. This is ordinary finite-resolution geometry, not an ECC-specific invariant.

Keeping each division remainder permits exact reconstruction of the original integer coordinate. The remainder is the discarded information; the coarse quotient alone is lossy. This does not provide a scalar or discrete-logarithm shortcut.

## Conclusions and next experiment

1. Keep the repeated-doubling precomputation; it passed all tests and improved the two focused timings in this CI run.
2. Do not increase the MITM gap limit from six yet. Larger gaps increase each half-table exponentially and need measured peak memory and repeated timing first.
3. Treat the isolated bit-42 result as a failed replication, not a discovery.
4. Continue investigating whether any proposed scale/shape feature survives independent seeds, shuffled controls, and matched random-point baselines.

These experiments validate bounded decoding under known endpoint checkpoints and public-point geometry statistics. They do not recover a secp256k1 private scalar from a single public key.
