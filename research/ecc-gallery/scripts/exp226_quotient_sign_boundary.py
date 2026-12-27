#!/usr/bin/env python3
"""EXP-226: exact sign boundary of the quotient in the normalized x-doubling plane."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(src["field_prime"], 16)
D = p - 1
rows = []
counts = {"positive_q": 0, "negative_q": 0, "zero_q": 0,
          "line_positive": 0, "line_negative_or_equal": 0,
          "line_sign_mismatches": 0}
min_abs_qp = None

for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts) - 1):
        x = int(pts[i]["x"], 16)
        xp = int(pts[i + 1]["x"], 16)
        A = x**4 - 56*x
        B = 4*(x**3 + 7)
        numerator = A - B*xp
        q, rem = divmod(numerator, p)
        assert rem == 0
        assert (A * pow(B % p, -1, p)) % p == xp

        exact_positive = q > 0
        line_positive = x > 4*xp
        counts["positive_q" if q > 0 else "negative_q" if q < 0 else "zero_q"] += 1
        counts["line_positive" if line_positive else "line_negative_or_equal"] += 1
        if exact_positive != line_positive:
            counts["line_sign_mismatches"] += 1
        abs_num = abs(numerator)
        min_abs_qp = abs_num if min_abs_qp is None else min(min_abs_qp, abs_num)
        rows.append({
            "cycle": cycle["cycle_sample"], "step": i,
            "u": x / D, "v": xp / D,
            "q_sign": 1 if q > 0 else -1 if q < 0 else 0,
            "line_side": 1 if line_positive else -1 if x < 4*xp else 0,
        })

assert len(rows) == 32 * 63
assert counts["line_sign_mismatches"] == 0
out = {
    "schema": "ecc-exp226-quotient-sign-boundary/v1",
    "source": "EXP-144 public x-coordinate windows",
    "transition_count": len(rows), "counts": counts,
    "minimum_absolute_integer_numerator": str(min_abs_qp),
    "exact_boundary": "q>0 iff v < g_D(u), g_D(u)=(D^3*u^4-56*u)/(4*(D^3*u^3+7))",
    "leading_boundary": "v=u/4",
    "boundary_relation": "g_D(u)=u/4-63*x/(4*D*(x^3+7))",
    "points": rows,
}
(ROOT / "data" / "exp-226-quotient-sign-boundary.json").write_text(
    json.dumps(out, separators=(",", ":")) + "\n"
)
print(json.dumps({k: v for k, v in out.items() if k != "points"}, indent=2))
