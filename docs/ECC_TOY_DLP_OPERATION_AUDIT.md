# Toy ECC discrete-log operation audit

## Purpose

This experiment checks that four public-key-only discrete-log solvers use the same observable ECC operation counter on a small toy subgroup. It is an implementation and accounting check, not a security estimate for secp256k1.

## Reproducible setup

- Curve: (y^2 = x^3 + 2x + 2 pmod{17})
- Generator: (G=(5,1)), subgroup order (n=19)
- Inputs to each solver: public curve parameters, (G), and (Q=kG) only.
- Cases: all 18 nonzero scalars (k in [1,18]).
- Solvers: exhaustive enumeration, baby-step giant-step (BSGS), collision-table Pollard-rho, and six-limb meet-in-the-middle (MITM).
- Counter: affine point additions and doublings, separated into setup, search, and final verification. Identity operations that return immediately are not counted as formula evaluations.

## Result

Measured mean point operations per case (18 cases per solver):

| Solver | Setup add | Setup double | Search add | Search double | Verify add | Verify double |
|---|---:|---:|---:|---:|---:|---:|
| Exhaustive | 0.000 | 0.000 | 7.556 | 0.944 | 1.056 | 3.556 |
| BSGS | 4.000 | 4.000 | 1.444 | 0.056 | 1.056 | 3.556 |
| Pollard-rho Map | 0.944 | 3.056 | 2.111 | 3.556 | 1.056 | 3.556 |
| Six-limb MITM | 4.000 | 28.000 | 5.222 | 7.056 | 1.056 | 3.556 |

All four solvers recovered and independently verified all 18 toy scalars (18/18 each). The CI log emitted the machine-readable record `TOY_DLP_OPERATION_AUDIT`; the test is `test/ecc-toy-dlp-operation-audit.test.js`.

## Interpretation and limits

1. BSGS has the lowest measured search count in this tiny order-19 example. This is expected to be dominated by small-instance constants and is not evidence that BSGS beats Pollard-rho at cryptographic group sizes.
2. The Pollard implementation stores collision states in a JavaScript Map. It is a collision-table variant with memory proportional to the number of stored states, not Floyd's constant-point-memory variant.
3. MITM's six limbs are a toy decomposition over a six-bit scalar range. Its setup/search counts cannot be extrapolated to the 256-bit secp256k1 subgroup.
4. These are affine toy-curve add/double counts. They do not model the cost ratio of field multiplication, squaring, inversion, Jacobian coordinates, memory traffic, parallel execution, or distinguished-point communication in a production implementation.
5. No private-key recovery shortcut, coordinate leakage, geometric invariant, or reduction of the secp256k1 discrete-log work factor is demonstrated.

## Next validation needed

A meaningful algorithm comparison requires multiple larger prime-order toy subgroups and a common group-operation counter, with setup, online search, verification, memory usage, and success rate reported separately. Any comparison against secp256k1 must then use a production-relevant arithmetic cost model and must not extrapolate from order 19.
