# EXP-193 — Serial dependence of the modular phase

EXP-192 established the exact identity
\[
v_i=\{a_i-s_i\},\quad
s_i=\frac{(A_i p^{-1}\bmod B_i)}{B_i},
\quad A_i=x_i^4-56x_i,\quad B_i=4(x_i^3+7).
\]
Its 65,536-point sample had a near-zero pooled linear correlation between u and s. That marginal result says nothing about dependence between successive phases.

EXP-193 therefore samples 32 distinct orbit representatives, 4096 consecutive states per orbit (131,072 states total), verifies the exact quotient branch reconstruction again, and measures:
- 32-bin phase histogram;
- per-orbit phase mean and autocorrelations at lags 1,2,4,8,16,32;
- pooled within-orbit autocorrelation for lags 1 through 32;
- correlation between u_i and s_i;
- lag-one phase correlation.

These are finite-sample diagnostics only. A flat histogram does not imply serial independence; a small linear autocorrelation does not exclude nonlinear or long-range dependence. The next mathematical target is a recurrence or congruence connecting s_{i+1} to s_i and x_i, rather than fitting a smooth curve to the point cloud.
