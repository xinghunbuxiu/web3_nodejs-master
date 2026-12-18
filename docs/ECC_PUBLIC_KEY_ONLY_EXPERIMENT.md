# Public-key-only ECC experiment protocol

## Research question

Given only a secp256k1 public point Q, the public generator G, and the repository's
published precomputation tables, can a geometric or sequence-based method recover
the scalar d in Q = dG more efficiently than established discrete-log baselines?

This is deliberately a stricter question than reconstructing the internal path after
d is already known.

## Input boundary

A valid recovery experiment may receive only:

- the public curve parameters and generator G;
- the public key Q;
- the published point tables and their documented construction;
- fixed algorithm parameters declared before the test set is opened.

The recovery function must not receive:

- the private scalar d or its bytes/bits;
- comb indices, table-selection indices, or bit windows;
- forward multiplication intermediate points;
- a reverse trace generated using d;
- filenames, row order, labels, seeds, or metadata correlated with d.

The public table is allowed because it is part of the scheme's public data. It must
not be confused with the secret-dependent selection of entries from that table.

## Dataset construction

1. Generate independent private scalars uniformly from [1, n-1] using a cryptographic
   random generator. Keep the scalar-to-public-key mapping in a sealed evaluator file.
2. Publish only Q and the fixed public data to the candidate algorithm.
3. Split by scalar before any feature fitting. No scalar, public key, or derived
   intermediate trace may cross from the test partition into training.
4. Use separate scalar sets for development, validation, and final blind evaluation.
5. Repeat with independently generated sets and publish the exact generator/version
   and reproducibility metadata after the blind run.

Do not use sequential scalars as the only dataset. Include random scalars, boundary
values, and independently sampled values. Boundary cases are diagnostic, not a
substitute for uniform random testing.

## Required controls

- **Randomized-coordinate control:** preserve the number of points and coordinate
  distribution while destroying their original table/order association.
- **Random-order control:** shuffle public table order with a recorded seed.
- **Unrelated-point control:** replace the public table with points sampled from the
  same curve, where feasible, without preserving its comb construction.
- **Known-path positive control:** provide secret-derived indices only in a separate
  positive-control experiment to verify that the evaluator can recognize a
  secret-dependent signal. Results from this control must never be counted as
  public-key-only recovery.
- **Baseline:** compare against a correctly implemented generic discrete-log
  baseline appropriate to the tested group size. Small-curve exhaustive recovery
  validates the harness only; it does not establish a secp256k1 attack.

## Metrics

Report exact private-scalar recovery rate, candidate rank when exact recovery fails,
candidate-set size, runtime, peak memory, and success probability over independent
uniform samples. Report confidence intervals for success rates. Record every
algorithmic operation that uses the public key or public tables.

A geometric score, visual loop, nearest-neighbor match, or correlation is not a
recovery result unless it predicts the exact scalar on previously unseen blind
samples and beats the baseline under all relevant controls.

## Current status

No public-key-only recovery algorithm has been demonstrated in this repository.
The current reverse-trace identity starts from secret-dependent comb selections and
therefore does not satisfy this input boundary. The coordinate-resolution audit
establishes that the original 4-bit plot is highly lossy; it does not establish a
private-key weakness.

The next implementation step is to build a blind evaluator that physically separates
the candidate process from the scalar mapping, rather than merely promising not to
read secret fields.

## First isolated evaluator: tiny toy group

The repository now includes an executable process-boundary prototype:

- `research/toy-public-key-baseline.js` is a separate candidate process. It receives
  only the toy curve, generator, public point, and group order over standard input.
- `test/ecc-public-key-blind-evaluator.test.js` acts as the evaluator. It retains
  the expected scalar in the parent test process and checks the child's answer.
- The toy curve is (y^2=x^3+2x+2) over (mathbb{F}_{17}), with (G=(5,1))
  of prime order 19. The exhaustive solver is intentionally capped at tiny groups
  and explicitly rejects large field parameters.

The test covers every nonzero scalar in this 19-element group and a guard that
rejects secp256k1-sized input. This validates the data boundary and evaluator plumbing,
not a cryptanalytic shortcut: exhaustive search is trivial at this toy size and is
computationally irrelevant to secp256k1.

The evaluator's expected scalar is never serialized into the child input. This is a
useful first isolation boundary, though it is not a hardened sandbox: the candidate
still runs under the same operating-system user and machine. Stronger experiments
should use an OS/container sandbox and a one-way public-input channel.

The evaluator's 18 nonzero toy scalars are submitted in a fixed non-sequential
permutation, and each generated public point is checked against the curve equation.
A separate assertion checks (19G = mathcal{O}), consistent with the declared
generator order. The expected scalar remains in the parent process for scoring.


## Public point-table controls (toy experiment)

The toy candidate protocol accepts an optional `publicPoints` array. Every supplied
entry is checked as a point on the declared curve, but the exhaustive DLP baseline
does not use table order or table contents to derive the answer. This is intentional:
it establishes a control reference, not a proposed table-based attack.

The evaluator compares the same target public key against (a) the full public
multiple table, (b) a fixed-seed Fisher-Yates permutation of the same coordinate pairs, and (c) a separately selected subset of
valid curve points. The recovered scalar must remain identical. An invalid point
in the supplied table must be rejected. These controls verify protocol invariance
and input validation; they do not show that the table helps recover a scalar.


## BSGS reference baseline (toy experiment)

A second independent candidate, `research/toy-public-key-bsgs.js`, implements
Baby-step Giant-step using only the public curve, generator, public key, and
declared group order. It does not read the expected scalar or the repository's
Comb selection trace. Its table contains locally computed multiples of G, not
the repository's precomputed Comb points.

For group order n, the implementation uses approximately sqrt(n) baby steps and
sqrt(n) giant steps, trading memory for fewer group operations than exhaustive
search. The evaluator test checks all 18 nonzero scalars in the order-19 toy group
and verifies the reported baby/giant step bounds. The candidate explicitly refuses
large field/order inputs.

This is a generic algorithmic baseline, not a geometric method and not a practical
attack on secp256k1. In a prime-order group near 2^256, generic BSGS still requires
on the order of 2^128 operations and comparable memory; this toy test says nothing
about recovering real secp256k1 keys. The repository's public Comb point table is
not yet used to reduce that complexity.
