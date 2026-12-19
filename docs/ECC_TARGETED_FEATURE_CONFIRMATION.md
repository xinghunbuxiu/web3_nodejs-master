# Targeted ECC coordinate-feature confirmation: Run #190

## Preregistered question

Can the public multi-point coordinate feature `ddx1Top32` predict scalar bit 42 on an independent held-out sample?

This is a narrow statistical follow-up to an exploratory result. The predictor receives only one binned public coordinate-sequence feature. Scalars are evaluator-only labels and are not supplied to the predictor.

## Protocol

- Three independent seed domains: `20261227`, `20261228`, `20261229`.
- 4,096 training samples and 4,096 independently generated test samples per seed.
- One 16-bin majority classifier.
- 999 label permutations per seed.
- Controls: shuffled training labels and shuffled test-coordinate rows.
- Primary metrics: balanced accuracy and permutation p-value.

## Results

| Seed | Held-out balanced accuracy | Approx. 95% interval | Permutation p | Beats both controls |
|---|---:|---:|---:|---|
| 20261227 | 51.58% | 50.25–52.90% | 0.012 | Yes |
| 20261228 | 50.14% | 48.65–51.62% | 0.459 | No |
| 20261229 | 49.71% | 48.24–51.18% | 0.661 | No |

Only one of three seeds passed both controls and the unadjusted p≤0.05 threshold. The effect did not replicate across independent seeds. The result is therefore **not confirmed**.

The first seed's p-value is an isolated exploratory signal, not evidence of a stable coordinate leak. The confidence intervals are approximate and the three-seed consistency requirement is more important than selecting the single positive run.

## CI

GitHub Actions [Run #190](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50437016745) completed successfully, including independent ECC arithmetic tests, coordinate leakage experiments, multi-point sequence experiments, independent-seed audit, targeted confirmation, multi-scale geometry, grid-pyramid geometry, and artifact uploads.

## Output-format correction

The initial artifact writer appended the two literal characters `\\n` after JSON, making the files invalid for strict JSON parsers. The CLI writer is corrected to emit a real newline, and a regression test now parses the CLI output with `JSON.parse`.

## Security interpretation

Even a reproducible ability to predict one scalar bit would not recover a 256-bit private scalar. This run does not establish a reproducible bit-prediction signal, a private-key recovery method, or a practical discrete-logarithm attack.


## CLI regression follow-up

The report generator previously appended a literal backslash-n sequence rather than a newline, which made the artifact fail strict JSON parsing. The writer now emits a real newline, and the regression test checks both `JSON.parse(output)` and the final newline. The assertion was corrected in commit `c9b87ad0fe01e43659b4b9992fccfcbdde34f959`; validation of that exact branch head is pending the subsequent CI run.
