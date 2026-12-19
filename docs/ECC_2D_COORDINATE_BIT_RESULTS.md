# ECC 2D coordinate-bit audit: results

## CI

Focused workflow [run #1](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/50442010220) completed successfully. The dedicated tests, full npm test suite, all three preregistered seeds, and artifact upload passed.

## Protocol

- Public sequence: Q, Q+G, ..., Q+7G.
- Features: ddx1Top32 and ddy1Top32.
- Classifier: 9×9 majority grid (8 bins per axis plus invalid sentinel).
- Target: scalar bit 42, evaluator-only labels.
- Per seed: 2,048 training and 2,048 independent test samples; 999 label permutations.
- Controls: shuffled training labels, shuffled test coordinate pairs, and independently shuffled y-features.
- Seeds: 20270110, 20270111, 20270112.

## Results

| Seed | Held-out balanced accuracy | Approx. 95% interval | Permutation p | Best control accuracy | Beats all controls |
|---|---:|---:|---:|---:|---|
| 20270110 | 49.86% | 47.69–52.02% | 0.583 | 50.69% | No |
| 20270111 | 49.03% | 46.91–51.15% | 0.820 | 51.28% | No |
| 20270112 | 48.59% | 46.45–50.72% | 0.913 | 51.44% | No |

No seed passed the permutation threshold or all controls. All three held-out balanced accuracies were at or below 50%, within sampling uncertainty. This specific 2D interaction model did not detect a reproducible bit-42 signal.

## Interpretation

This result rejects the preregistered 8×8 binned interaction of ddx1Top32 and ddy1Top32 as a useful predictor at this sample size and classifier capacity. It does not prove that all possible coordinate-derived features are independent of scalar bits. It also does not support the idea that the visual geometry of a downsampled point cloud provides a practical route to private-key recovery.

No private scalar was recovered, and no reduction in the secp256k1 discrete-logarithm search space was demonstrated.

## Artifact

Raw per-seed JSON reports: ecc-2d-coordinate-bit-audit-50442010220.
