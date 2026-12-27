#!/usr/bin/env python3
"""EXP-227: quotient as a residue modulo the denominator (public map only)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(src["field_prime"], 16)
D = p - 1
rows = []
k_counts = {"0": 0, "1": 0, "other": 0}
checks = {
    "finite_field_map": 0,
    "integer_divisibility": 0,
    "residue_congruence": 0,
    "canonical_lift": 0,
    "fundamental_interval": 0,
    "two_branch_bound": 0,
}
for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts) - 1):
        x = int(pts[i]["x"], 16)
        xp = int(pts[i + 1]["x"], 16)
        A = x**4 - 56*x
        B = 4*(x**3 + 7)
        assert A + B > 0  # gives -B < q < B/4 for this sample
        checks["two_branch_bound"] += 1
        assert B % p != 0
        assert (A * pow(B, -1, p)) % p == xp
        checks["finite_field_map"] += 1

        q, rem = divmod(A - B*xp, p)
        assert rem == 0
        checks["integer_divisibility"] += 1

        # From A - B*x' = p*q, necessarily p*q == A (mod B).
        # gcd(p,B)=1 for valid nonzero denominators.
        q0 = (A * pow(p, -1, B)) % B
        assert (q - q0) % B == 0
        checks["residue_congruence"] += 1
        k, rem = divmod(q0 - q, B)
        assert rem == 0
        k_counts[str(k) if k in (0, 1) else "other"] += 1

        # x' in [0,p-1] selects the unique representative q=q0-kB.
        assert 0 <= xp < p
        assert q == q0 - k*B
        checks["canonical_lift"] += 1

        # Exact interval for q induced by the canonical range of x'.
        lower_num = A - B*(p-1)
        # ceil(lower_num/p), with Python's // rounding down.
        lower = -((-lower_num) // p)
        upper = A // p
        assert lower <= q <= upper
        assert upper - lower < B
        checks["fundamental_interval"] += 1

        rows.append({
            "cycle": cycle["cycle_sample"],
            "step": i,
            "u": x / D,
            "v": xp / D,
            "q_residue_over_B": q0 / B,
            "lift_k": k,
            "q_sign": 1 if q > 0 else -1 if q < 0 else 0,
        })

assert len(rows) == 2016
assert k_counts == {"0": 230, "1": 1786, "other": 0}
assert all(v == 2016 for v in checks.values())

out = {
    "schema": "ecc-exp227-quotient-residue-lift/v1",
    "source": "EXP-144 public x-coordinate windows",
    "transition_count": len(rows),
    "checks": checks,
    "lift_k_counts": k_counts,
    "identity": "q = q0 - k*B; q0 = (A * inverse(p mod B)) mod B",
    "definitions": {
        "A": "x^4 - 56*x",
        "B": "4*(x^3 + 7)",
        "q": "(A - B*x_next)/p",
        "k": "the unique integer selected by 0 <= x_next < p",
    },
    "fundamental_interval": "(A-B*(p-1))/p <= q <= A/p",
    "observed_lift_values": [0, 1],
    "points": rows,
}
(ROOT / "data" / "exp-227-quotient-residue-lift.json").write_text(
    json.dumps(out, separators=(",", ":")) + "\n"
)
print(json.dumps({k: v for k, v in out.items() if k != "points"}, indent=2))
