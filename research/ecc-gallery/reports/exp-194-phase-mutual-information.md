# EXP-194 — Nonlinear dependence in the modular phase

EXP-193 found negligible pooled linear autocorrelation for lags 1–32. That does not exclude nonlinear dependence.

EXP-194 quantizes each modular phase s_i into 16 equal bins and estimates the mutual information between the current and next phase. It compares the observed value against 100 deterministic permutations of the next-phase sequence, preserving the marginal distribution while breaking its temporal pairing. It also records the branch frequency conditioned on whether the next phase is below or above one half.

Sample: 32 orbit representatives × 4096 states each; adjacent pairs are evaluated within each orbit. The exact quotient-branch reconstruction is rechecked for every state.

Interpretation limits:
- Quantization can hide dependence below bin resolution.
- A permutation comparison is a finite-sample diagnostic, not a proof of independence.
- Even a statistically detectable mutual information would not by itself yield a closed-form recurrence.
- The goal is to decide whether phase prediction from its immediate predecessor has signal beyond the marginal distribution.

If no signal exceeds the permutation baseline, the next useful object is the pair (x_i mod B_{i+1}, B_i/B_{i+1}) or another exact congruence linking the changing moduli, rather than a real-valued phase regression.
