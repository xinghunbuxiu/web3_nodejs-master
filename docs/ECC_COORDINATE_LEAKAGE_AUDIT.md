# ECC coordinate leakage audit

## Purpose

Extend the earlier one-bit Pearson probe into a controlled diagnostic: test whether selected scalar bits can be predicted from coarse public-key coordinate features on held-out samples. This is a leakage probe, not a discrete-log solver.

## Method

- Curve: secp256k1, using the repository-independent BigInt point arithmetic in the audit script.
- Samples: deterministic pseudorandom nonzero scalars; the evaluator computes Q=dG.
- Public features: high and low 32-bit slices of x and y. Each slice is reduced to 16 bins.
- Labels: scalar bits 0, 1, 2, 7, 31, 42, 43, 85, 86, 127, 128, 191 and 255.
- Split: fixed 80/20 train/test split by sample index.
- Predictor: per-bin majority classifier, evaluated with held-out balanced accuracy.
- Information metric: held-out empirical mutual information in bits.
- Negative control: shuffle the scalar labels while keeping coordinates unchanged.
- Sampling PRNG: deterministic 256-bit xorshift with state masked after each operation. It is for reproducible experiments only, not cryptographic randomness.

The candidate feature extractor uses Q.x and Q.y. Scalar labels are used only by the evaluator after feature extraction; no scalar, Comb index, intermediate point, decrement count, or forward trace is passed to a recovery candidate.

## Executed exploratory run

Command:

`node - <<'NODE'
const {audit}=require('./research/ecc-coordinate-leakage-audit');
const r=audit({samples:1024,seed:'20261218'});
// summarize observed held-out metrics against shuffled-label controls
NODE`

Observed on 1,024 samples, 13 bit labels × 4 features = 52 comparisons:

- Mean held-out balanced accuracy: **0.4928** (chance baseline 0.5).
- Mean held-out mutual information: **0.0548 bits**.
- Five of 52 comparisons exceeded their own shuffled-label accuracy by more than 0.05.
- Best raw balanced accuracy: **0.5517**, for scalar bit 0 vs x high 32 bits; its shuffled-label accuracy was **0.5075**.
- For that same best-accuracy case, observed held-out MI was **0.0199 bits**, lower than the shuffled-label control's **0.0719 bits**.
- Approximate 95% interval for the best balanced-accuracy estimate: **0.4906–0.6128**, including chance.

This is not a positive leakage result. The isolated best score is compatible with sampling noise and multiple-comparison selection; it does not replicate as a stable feature in this run. The mean classifier score is below chance, and the shuffled controls show that finite-sample MI can be nonzero even without a meaningful signal.

## Reproducibility note after PRNG correction

The numeric results above were produced before the sampler's xorshift state was masked to 256 bits after each operation. The old implementation allowed its internal BigInt state to grow beyond 256 bits, so those figures are retained only as historical exploratory output and must not be treated as the current baseline. The sampler is now a fixed-width 256-bit xorshift with a regression vector. Re-run the audit on independent seeds before comparing or citing numeric results. The generator remains non-cryptographic.

## Interpretation and next gate

1. Do not infer scalar recovery from coordinate patterns, correlations, or a single favorable comparison.
2. Repeat with independent seeds and larger samples; preregister the bit/feature hypothesis before evaluating the holdout set.
3. Use a truly independent test scalar set, not only an index-based split from one deterministic stream.
4. Correct for the 52 simultaneous comparisons and report per-class counts and uncertainty.
5. Only proceed to a recovery claim if a preselected signal replicates and measurably reduces the candidate space versus shuffled-coordinate and random-point controls.

The experiment does not establish independence of coordinates and scalar bits, and it does not improve secp256k1 discrete-log recovery. The deterministic xorshift generator is not a cryptographic random-number generator.
