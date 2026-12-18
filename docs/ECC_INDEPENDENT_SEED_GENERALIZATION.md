# Independent-seed ECC coordinate generalization audit

## Why this experiment exists

Earlier coordinate audits split one deterministic sample stream by index into training and test rows. That is useful for exploratory debugging, but it does not fully test generalization to a separately generated private-scalar population.

The new `research/ecc-independent-seed-audit.js` generates disjoint training and test scalar sets from domain-separated seeds:

- Training RNG domain: `training-private-scalar-set-v1`
- Test RNG domain: `independent-test-private-scalar-set-v1`

Each domain is derived from SHA-256 of the supplied experiment seed and its domain label, then expanded by a fixed-width 256-bit xorshift sampler. This is reproducible sampling, not a cryptographic random-number generator. The scalar is retained by the evaluator only to form selected bit labels. The predictor receives only binned public-coordinate features.

## Fixed feature and label family

The audit predeclares four single-point features and ten features from the public sequence (Q,Q+G,\ldots,Q+7G). It evaluates the 13 scalar bit positions already used in the earlier leakage audit. It does not select features after inspecting test outcomes.

Each feature is reduced to a 16-bin top-nibble classifier (with a separate 17th bin for the invalid-value marker where applicable). The classifier is fitted on the training scalar set and evaluated once on the independent test scalar set.

## Controls and statistical correction

For every feature/bit pair, the report includes:

1. Observed independent-test balanced accuracy.
2. A shuffled-training-label control.
3. A shuffled-test-coordinate control.
4. A permutation p-value obtained by shuffling test labels while keeping predictions fixed.
5. Benjamini-Hochberg adjusted q-values across all feature × bit comparisons in that seed's run.

The CI workflow runs three preregistered seeds and stores complete JSON reports as Actions artifacts. FDR correction is performed within each seed/run; replication across all three seeds remains a separate requirement.

## Interpretation

A result is interesting only if it generalizes to the independent scalar set, exceeds both controls, survives the multiple-comparison correction, and replicates across the preregistered seeds. Even such a result would be a statistical prediction signal, not a private-key recovery result. A recovery claim additionally requires a demonstrated reduction in the candidate scalar space and a public-input-only recovery procedure.

The experiment does not change secp256k1, does not expose secret material to the predictor, and does not claim that coordinate transformations add entropy to the public key.
