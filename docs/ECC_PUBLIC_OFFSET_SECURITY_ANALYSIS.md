# ECC public-offset and coordinate-difference analysis

## Why ECC is considered secure

For secp256k1, public-key generation is the forward map d -> Q=dG.
The elliptic-curve discrete logarithm problem asks for the inverse d from
Q,G. The forward map is efficient; no classical algorithm is known that
recovers a uniformly random 256-bit secp256k1 scalar at practical cost.
This is a computational hardness claim, not a proof that inversion is
mathematically impossible.

The security claim assumes sound key generation and implementation. Weak
randomness, nonce reuse in signature schemes, side channels, memory disclosure,
faults, or compromised devices can expose keys without solving ECDLP.
A sufficiently capable fault-tolerant quantum computer running Shor's
algorithm would also invalidate the classical ECDLP security assumption.

## Decrement and skipped-point calculation

For any public integer offset m:
Q + mG = dG + mG = (d+m)G.

Translation by mG is a bijection on the group. Its inverse is subtraction
of mG. Therefore, for uniformly distributed d, Q and Q+mG have the same
marginal distribution. More importantly, once Q is known, every shifted point
Q+mG is a deterministic function of Q and the public offset. The shifted
sequence cannot add independent information about d.

The same applies to a sequence of offsets:
(Q+aG)+bG = Q+(a+b)G.

A known decrement is not a cryptanalytic clue by itself: it merely changes
the unknown scalar by a known amount. It becomes useful only if an additional
leakage source, restricted candidate range, biased key distribution, or
implementation defect is present.

## Coordinate observations

Affine x/y coordinates are nonlinear under group addition because the slope
uses a modular inverse. This makes coordinate-difference experiments
reasonable as leakage diagnostics, but coordinate plots or apparent loops do
not establish a shortcut to the discrete logarithm.

The companion test verifies the translation and composition identities for
secp256k1 points. These are algebraic correctness checks, not a private-key
recovery test. The coordinate audit's 512-sample correlation results are
exploratory and must not be treated as proof of independence.

## Required standard for a claimed breakthrough

A candidate must receive only public curve parameters, G, Q, and documented
public precomputation. It must recover held-out random private scalars without
seeing scalar labels, decrement counts, lookup indices, or forward traces.
Compare against generic BSGS baselines and randomized controls; report success
rate, operation count, memory, and confidence intervals. A visual pattern or
a correlation alone does not meet this standard.
