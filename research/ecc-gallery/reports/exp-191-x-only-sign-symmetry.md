# EXP-191 — x-only local jets and the P ↔ -P symmetry

## Question

Can the local formal-group expansion be converted into a phase-independent observable using only x-coordinates, given that an x-coordinate identifies P and -P?

## Exact symmetry

Let T tend formally to the identity and define
\[
H_P(t)=x(P+T),\qquad t=-x(T)/y(T).
\]
Because x(-Q)=x(Q), and because
\[
-P+T=-(P-T),
\]
we have the exact formal identity
\[
H_{-P}(t)=x(-P+T)=x(P-T)=H_P(-t).
\]

Thus changing the representative P to -P reverses the sign of every odd Taylor coefficient and preserves every even Taylor coefficient.

For secp256k1, through degree six:
\[
H_P(t)=X+2Yt+3X^2t^2+4XYt^3
 +(5X^3+14)t^4+6X^2Yt^5
 +(7X^4+28X)t^6+O(t^7).
\]
The even coefficients depend only on X. The odd coefficients are Y times polynomials in X. Under P ↔ -P, Y ↦ -Y, exactly matching t ↦ -t.

## Consequence for x-only observables

An observable that is invariant under the unavoidable representative change P ↔ -P cannot retain the sign of an odd coefficient. At this jet order, sign-free combinations of odd coefficients reduce using
\[
Y^2=X^3+7
\]
to expressions depending only on X. The even coefficients already depend only on X.

Moreover, the adjacent x-coordinate is
\[
x(2P)=f(X)=\frac{X^4-56X}{4(X^3+7)}.
\]
So the pair (x(P), x(2P)) adds no independent local sign/orientation datum: its second coordinate is already a deterministic function of its first coordinate over F_p.

This is a structural limitation, not a numerical failure. An x-only orbit is the quotient of the signed elliptic-curve orbit by P ↔ -P. It cannot recover an absolute orientation that the quotient has discarded.

## What this does and does not establish

- Proven: local jets at P and -P are related by t ↦ -t.
- Proven: through degree six, the sign-free local coefficient data reduce to functions of X.
- Proven: the adjacent x-coordinate is f(X), so the two-coordinate orbit is a deterministic scalar recurrence over F_p.
- Not proven: that the normalized integer point cloud has a common Euclidean curve, or that no useful geometric invariant of the integer representatives exists.
- Not implied: that all higher-order sign-free invariants or all multi-step orbit statistics are useless. They may encode more complicated functions of X or the chosen integer-reduction process.

## Research consequence

The next productive target is not to recover the lost sign from x-only data. It is to separate two layers:

1. **Finite-field dynamics:** the exact rational map f and its algebraic invariants.
2. **Integer representative geometry:** the map from residues in F_p to representatives in [0,p-1], followed by normalization u=x/p.

Any apparent planar shape must survive scrutiny against the discontinuous representative-selection step. A candidate common geometric law must be stated in terms of normalized representatives and tested out of sample; formal-group identities alone do not supply it.
