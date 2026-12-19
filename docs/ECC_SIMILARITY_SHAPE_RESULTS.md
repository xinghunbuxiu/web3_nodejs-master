# ECC similarity-shape audit: results

## CI and reproducibility

Focused workflow [run #4](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50446572166) completed successfully on commit `a9dd2f2034a1be6234292f9e738046d54b5ceebb`. The focused tests, full `npm test`, three preregistered seed runs and artifact upload all passed.

Raw reports are retained in artifact `ecc-similarity-shape-audit-50446564019`.

## Protocol

- Public sequence: Q, Q+G, ..., Q+7G.
- Descriptor: sum of 28 shortest-modular pairwise Euclidean distances divided by the maximum pairwise distance.
- Classifier: 16-bin majority classifier.
- Target: scalar bit 42, evaluator-only.
- Per seed: 2,048 training samples, 2,048 independent test samples, 999 label permutations.
- Controls: shuffled training labels and shuffled test descriptors.
- Confidence interval: average of class-specific Wilson intervals, avoiding degenerate zero-width Wald intervals at extreme class recalls.

## Results

| Seed | Held-out balanced accuracy | Approx. 95% interval | Permutation p | Beats both controls |
|---|---:|---:|---:|---|
| 20270120 | 50.00% | 49.81–50.19% | 1.000 | No |
| 20270121 | 51.36% | 48.30–54.40% | 0.118 | Yes |
| 20270122 | 49.16% | 46.17–52.17% | 0.786 | No |

Only one of three seeds exceeded both controls, and its permutation p-value was 0.118, above the predeclared 0.05 threshold. The effect did not replicate. The descriptor therefore does **not** provide a confirmed scalar-bit prediction signal.

All feature values were finite. The 16-bin descriptor occupied only 5–7 bins per dataset, with most samples concentrated in adjacent central bins. The classifier was intentionally low-capacity and fixed in advance.

## Interpretation

This experiment tested a geometric descriptor designed to suppress dependence on plotting origin and orientation. It found no reproducible evidence that this particular shape statistic predicts scalar bit 42. It is a result about this descriptor and classifier, not a proof that every possible public geometric feature is uninformative.

The toroidal distance metric is an auxiliary plotting-space construction, not the elliptic-curve group law. The audit did not recover any private scalar or demonstrate a reduction in the secp256k1 discrete-logarithm search space.
