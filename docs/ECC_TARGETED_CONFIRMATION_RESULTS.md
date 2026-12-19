# Targeted public-coordinate feature confirmation

## Question

A prior exploratory multi-point audit found a small, unadjusted advantage for the feature `ddx1Top32` when predicting scalar bit 42. This follow-up preregistered that single feature/bit pair and evaluated it on independently generated test samples.

## Design

- Feature: `ddx1Top32`.
- Evaluator label: scalar bit 42 (never passed to the feature extractor or predictor).
- Predictor: 16-bin majority classifier over one public coordinate-sequence feature.
- Training samples: 4,096.
- Independent test samples: 4,096.
- Permutations: 999 per seed.
- Controls: shuffled training labels and shuffled test-coordinate rows.
- Independent seeds: 20261227, 20261228, 20261229.

## Results

Focused artifacts were included in full validation run [#187](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50433301107).

| Seed | Held-out balanced accuracy | Approx. 95% interval | Permutation p | Both controls passed? |
|---:|---:|---:|---:|---|
| 20261227 | 51.58% | 50.25%–52.90% | 0.012 | Yes |
| 20261228 | 50.14% | 48.65%–51.62% | 0.459 | No |
| 20261229 | 49.71% | 48.24%–51.18% | 0.661 | No |

Only one of three seeds passed the unadjusted p<0.05 threshold and both controls. The other two did not reproduce the effect. The preregistered feature therefore **failed independent replication**.

## Interpretation

The initial exploratory advantage is not a stable, independently replicated signal. One nominally significant result among three seeds is compatible with sampling variation, especially given the earlier feature search that motivated the hypothesis. This is not evidence of a reliable scalar-bit leakage channel, and it does not recover a private scalar.

The result does not prove that every possible public-coordinate feature is information-theoretically independent of every scalar bit. It does show that this specific candidate did not survive the intended independent-seed confirmation.

## Reproduction

The experiment is implemented in `research/ecc-targeted-feature-confirmation.js` and covered by `test/ecc-targeted-feature-confirmation.test.js`. The workflow emits one JSON report per seed in the `ecc-targeted-confirmation-*` artifact.
