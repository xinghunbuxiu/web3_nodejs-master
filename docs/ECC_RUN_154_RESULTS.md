# ECC Run 154: reproducibility and coordinate-feature results

- Workflow run: [50329911629](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50329911629)
- Branch: `research/ecc-math-validation`
- Tested commit: `4dc50fea62588c802335f65437caef1704d2d346`
- Result: workflow job completed successfully; dependency installation, all 62 Node.js tests, coordinate experiments, multi-point experiments, independent-seed audits, aggregation, and artifact uploads completed.

## 1. Regression baseline

The independent ECC arithmetic test step passed, including the corrected projection-divisor regression and the asymmetric MITM table-side test. This is a software-validation result, not evidence of a private-key recovery method.

## 2. Independent-seed coordinate generalization

The workflow ran three preregistered seeds: `20261224`, `20261225`, and `20261226`.

Each seed evaluated 182 predeclared feature/bit comparisons (14 public-coordinate features × 13 scalar bit positions), using separately generated training and independent-test scalar populations. Each comparison used 999 permutations, with Benjamini–Hochberg correction across 182 comparisons within each seed.

| Seed | Comparisons | Smallest BH q-value | Comparisons passing q ≤ 0.05 |
|---|---:|---:|---:|
| 20261224 | 182 | 0.9100 | 0 |
| 20261225 | 182 | 1.0000 | 0 |
| 20261226 | 182 | 0.9646 | 0 |

The cross-seed aggregator compared the same 182 feature/bit pairs across all three seeds. It reported:

- Reports: 3
- Feature/bit comparisons: 182
- Replicated signals: **0**
- FDR threshold: 0.05

Some individual held-out balanced-accuracy values exceeded both controls in one or more seeds. None survived the per-seed multiple-comparison correction in all seeds, so they are not replicated statistical evidence.

## 3. Multi-point coordinate sequence audit

Three separate 512-sample runs used seeds `20261221`, `20261222`, and `20261223`. The sequence was `Q, Q+G, ..., Q+7G`; the predictor used public coordinate features only.

An exploratory comparison of observed held-out balanced accuracy against the larger of the two controls found four feature/bit pairs whose margin was positive in all three runs. The largest consistent margin was:

| Feature | Scalar bit | Seed margins over the stronger control |
|---|---:|---|
| `ddx1Top32` | 42 | +7.73, +6.87, +6.93 percentage points |

This is a post-hoc exploratory observation from a 182-comparison family. The multi-point audit did not apply a permutation/FDR test to this result family. It must not be described as a confirmed leakage signal. It is only a candidate for a separately preregistered, larger-sample confirmation experiment.

The best individual result changed across seeds, another indication that selecting the top row after observing the data would be unreliable.

## 4. Coordinate-feature audit

The earlier coordinate audit artifacts were also uploaded successfully. They are exploratory diagnostics; they do not demonstrate a recoverable scalar relation. The independent-seed result above is the stronger generalization test and found no FDR-significant replicated signal.

## 5. Interpretation and next experiment

Current evidence does **not** establish that public secp256k1 coordinates or the public Comb table expose scalar bits in a way that reduces the discrete-logarithm search space.

The next defensible experiment is a preregistered confirmation of the `ddx1Top32` / bit-42 hypothesis, with:
1. a new independent seed domain not used in the exploratory runs;
2. substantially larger, disjoint training and test populations;
3. the feature and bit fixed before running;
4. a permutation test and confidence interval;
5. shuffled-label and shuffled-coordinate controls;
6. an explicit distinction between statistical bit prediction and full scalar recovery.

Even a successful bit-prediction result would not by itself constitute a private-key recovery method. A recovery claim requires a public-input-only algorithm that materially reduces the candidate scalar space and validates the recovered scalar with `dG = Q`.

## 6. Artifacts

Run 154 uploaded three artifact bundles:
- `ecc-independent-seed-audit-50329911629`
- `ecc-multipoint-audit-50329911629`
- `ecc-coordinate-audit-50329911629`

The raw JSON reports are retained in GitHub Actions artifacts for reproducibility.
