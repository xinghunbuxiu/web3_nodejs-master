# EXP-192 — The normalized orbit is a fractional modular-phase map

## Exact setup

For a residue representative x in {0,...,p-1}, set
\[
A=x^4-56x,\qquad B=4(x^3+7),\qquad
q_0=(A p^{-1})\bmod B,\quad 0\le q_0<B.
\]
Since \(A-pq_0\) is divisible by B, define
\[
x_0=(A-pq_0)/B.
\]
The next canonical representative is either \(x_0\) or \(x_0+p\). The corresponding quotient is either \(q_0\) or \(q_0-B\). Define b=1 in the first case (q=q0, x'=x0), and b=0 in the second (q=q0-B, x'=x0+p).

Let
\[
u=x/p,\quad v=x'/p,\quad
a=A/(Bp),\quad s=q_0/B.
\]
The exact quotient identity gives
\[
s=a-v+(1-b),
\]
hence
\[
\boxed{v=\{a-s\}}.
\]
Here braces mean fractional part. This is not an approximation and not a fitted curve.

For large p, with u=x/p,
\[
a=\frac{x^4-56x}{4p(x^3+7)}
=\frac{u}{4}+O(p^{-3})
\]
uniformly away from the tiny denominator correction (the exact expression above should be used at all points). Therefore the normalized graph is approximately
\[
v\approx\left\{\frac u4-s(x)\right\},
\]
where s(x) is a deterministic arithmetic phase obtained from a modular inverse modulo B(x).

## Interpretation

This gives a precise answer to what the planar point cloud is made of:

- It is not a single ordinary low-degree Euclidean curve.
- It is an exact fractional-part graph with a hidden-looking but fully computable arithmetic phase s(x).
- The phase is not random input: it is determined by x and p through \((A p^{-1})\bmod B\).
- The discontinuous wrap from fractional part is the integer-representative branch change. This is the mechanism that can create apparent folds/bands in the normalized plot.

EXP-192 batch-checks the exact reconstruction on 32 orbit representatives × 2048 consecutive doublings, and reports how the modular phase and branch choice distribute across u-bins. Statistics are diagnostics, not a proof of uniform distribution or independence.

## What would count as a useful geometric formula next

A genuine common-shape result would need to characterize s(x), or its distribution/correlation along the doubling orbits, without simply restating the modular inverse. A low-degree smooth fit to (u,v) is not the right target. The relevant target is the arithmetic phase process
\[
s_i=\frac{(A_i p^{-1}\bmod B_i)}{B_i}
\]
and its evolution as \(x_{i+1}=f(x_i)\).
