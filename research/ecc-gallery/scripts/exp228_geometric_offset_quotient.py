#!/usr/bin/env python3
"""EXP-228: exact geometric offset / quotient-residue identity (public map only)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(src["field_prime"], 16)
D = p - 1
rows = []
checks = {"offset_identity": 0, "residue_is_wrapped_offset": 0, "lift_reconstruction": 0}
for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts) - 1):
        x = int(pts[i]["x"], 16)
        xp = int(pts[i + 1]["x"], 16)
        C = x**3 + 7
        B = 4 * C
        A = x**4 - 56 * x
        q, rem = divmod(A - B * xp, p)
        assert rem == 0

        # Exact cross-multiplied form of
        # q/B = (x/4 - x' - 63*x/(4*C))/p.
        assert 4 * p * C * q == B * (C * x - 4 * C * xp - 63 * x)
        checks["offset_identity"] += 1

        q0 = (A * pow(p, -1, B)) % B
        k, rem = divmod(q0 - q, B)
        assert rem == 0
        assert q0 == q + k * B
        checks["lift_reconstruction"] += 1

        # q0/B is the fractional-part representative of q/B.
        # Check without floating point: q0/B = frac(q/B).
        assert 0 <= q0 < B
        assert (q0 - q) % B == 0
        checks["residue_is_wrapped_offset"] += 1

        rows.append({
            "cycle": cycle["cycle_sample"],
            "step": i,
            "u": x / D,
            "v": xp / D,
            "q_over_B": q / B,
            "residue_q0_over_B": q0 / B,
            "lift_k": k,
            "offset_u_over_4_minus_v": x / (4 * D) - xp / D,
        })

assert len(rows) == 2016
assert all(v == len(rows) for v in checks.values())
out = {
    "schema": "ecc-exp228-geometric-offset-quotient/v1",
    "source": "EXP-144 public x-coordinate windows",
    "transition_count": len(rows),
    "checks": checks,
    "identity": "q/B = (x/4 - x_next - 63*x/(4*(x^3+7)))/p",
    "normalized_identity": "q/B = ((p-1)/p)*(u/4-v) - 63*x/(4*p*(x^3+7))",
    "residue_identity": "q0/B is the representative in [0,1) of q/B modulo integers",
    "interpretation": "the residue is a wrapped/scaled vertical offset, not an independent predictor of v",
    "points": rows,
}
(ROOT / "data" / "exp-228-geometric-offset-quotient.json").write_text(
    json.dumps(out, separators=(",", ":")) + "\n"
)
print(json.dumps({k: v for k, v in out.items() if k != "points"}, indent=2))
