# ECC algebraic invariants and public-sequence analysis

## Scope

This note formalizes what can and cannot be gained from public point sequences, coordinate transformations, division polynomials, and the repository's fixed Comb table. It is a public-data analysis; it does not use private scalars, Comb indices, or secret-dependent multiplication traces.

## 1. A translated point sequence contains no additional input

Let the public key be Q=[d]G in a group of prime order n. Consider the sequence

    S(Q,G) = (Q, Q+G, Q+2G, ..., Q+(r-1)G).

Every element is a deterministic group operation on Q and G. The first element is Q itself. Therefore:

- A solver receiving (Q,G) can construct S in O(r) group additions and run any sequence-based solver.
- A solver receiving (S,G) already has Q as S[0].
- The two input formats are polynomial-time equivalent; the sequence cannot improve the asymptotic discrete-log complexity by supplying independent observations.
- Any lossy descriptor T(S) contains no more information than S. By the data-processing inequality, I(d;T(S)|G) <= I(d;S|G).

Careful distinction: because multiplication by G is one-to-one in a prime-order group, Q uniquely determines d in an information-theoretic sense. The security property is computational hardness of finding d, not uncertainty about whether a unique d exists. Adding deterministic points does not make that inversion computationally easier by itself.

The sequence is also a translated segment of the public orbit: Q+jG=[d+j]G. Matching it against a precomputed orbit is a discrete-log search or a time-memory tradeoff, not a new source of evidence.

## 2. Division-polynomial identity

For a short Weierstrass curve y^2=x^3+ax+b, the division polynomials ψ_m and the associated polynomial φ_m satisfy, whenever the denominator is nonzero:

    φ_m(x,y) = x ψ_m(x,y)^2 - ψ_(m+1)(x,y) ψ_(m-1)(x,y)
    x([m]P) = φ_m(x,y) / ψ_m(x,y)^2.

For secp256k1, a=0 and b=7. This identity is useful for expressing scalar multiplication algebraically and for validating implementations on small curves. It does not invert the map m -> [m]P when m is unknown. Evaluating the identity for a known m is another way to compute [m]P; recovering unknown d from Q=[d]G remains the discrete-log problem. The degree and recurrence cost grow with m, so expanding a polynomial for an unknown 256-bit index is not a practical shortcut.

### 2.1 The x-coordinate is a quotient by point negation

On a short Weierstrass curve, the inverse of P=(x,y) is -P=(x,-y mod p). Both points have the same x-coordinate. Consequently, for a subgroup of odd prime order n,

    x([d]G) = x([-d]G) = x([(n-d)]G).

Thus an x-only observation identifies at best the sign pair {d,n-d}; it cannot distinguish the two scalars. This is a two-element equivalence class, not a meaningful reduction of a 256-bit discrete-log search. A full compressed public key includes a y-parity bit precisely to distinguish the two possible points with that x-coordinate; an uncompressed key includes y itself.

The toy-curve regression enumerates all 18 nonzero multiples of its order-19 generator and verifies that the 18 scalars form exactly 9 x-coordinate classes, each containing {d,19-d}. It also checks the division-polynomial x-coordinate calculation for both representatives. This is a structural sanity check, not evidence of scalar leakage.

## 3. What the public Comb table does and does not expose

The repository's table entries are fixed public multiples or sums of fixed public multiples of G. They can accelerate forward multiplication by allowing a scalar's bit windows to select precomputed points. The coordinates of the table do not reveal which entries were selected for a particular secret scalar.

A reverse trace that starts from the selected indices, or removes points chosen using d, is not a public-key-only algorithm. It assumes the secret-dependent information whose recovery is being studied. A valid candidate must receive only curve parameters, G, Q, the published table, and fixed public parameters.

The existing table has only a few thousand public points. It is not a precomputed table over the 256-bit key space and does not change the generic square-root scale of a discrete-log time-memory tradeoff.

## 4. Candidate-space accounting

Any proposed geometric or algebraic method must specify a computable candidate set C(Q) and prove that the true scalar lies in C(Q). Report |C(Q)|, construction cost, memory, and exact recovery rate on blind samples. A plot that preserves shape, a coordinate correlation, or a bit classifier is not a candidate-set reduction.

An alleged reduction must be compared against:

- the trivial public-key candidate set {d in [1,n-1] : [d]G=Q}, whose mathematical size is one but whose direct construction is the discrete-log problem itself;
- generic baby-step giant-step / Pollard-rho baselines in the tested group;
- randomized point and order controls;
- an evaluator that keeps the expected scalar outside the candidate process.

Do not confuse a smaller visual cell, a smaller classifier output, or a predicted scalar bit with a smaller rigorously bounded DLP search space.

## 5. Research decision

The 4,096/4,096 similarity-shape follow-up failed to reproduce its post-hoc bit-7 signal (global BH q minimum 0.689 across 39 tests). The coordinate and targeted bit-42 audits likewise provide no replicated public-coordinate leakage evidence. The geometric-classifier line is closed unless a new mathematical invariant is derived independently of those results and preregistered before testing.

The next useful implementation is not another feature search. It is a small-curve algebraic identity harness that checks division-polynomial recurrences against ordinary point multiplication, followed by a proof-oriented review of whether any proposed identity yields a candidate-space bound better than generic DLP methods. Toy-curve success validates the algebra and harness only; it does not establish a secp256k1 attack.