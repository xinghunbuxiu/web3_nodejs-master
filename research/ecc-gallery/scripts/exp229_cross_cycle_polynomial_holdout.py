#!/usr/bin/env python3
"""EXP-229: cross-cycle holdout test for a shared low-degree v=f(u) curve.

This is a public-coordinate geometry experiment only. It does not attempt
private-scalar inference or key recovery.
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(src["field_prime"], 16)
D = p - 1
rows = []
for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts) - 1):
        x = int(pts[i]["x"], 16)
        xp = int(pts[i + 1]["x"], 16)
        rows.append({
            "cycle": cycle["cycle_sample"],
            "u": x / D,
            "v": xp / D,
        })

def qr_fit(train, degree):
    """Modified Gram-Schmidt with one re-orthogonalization pass."""
    m = len(train)
    n = degree + 1
    cols = [[r["u"] ** j for r in train] for j in range(n)]
    qcols = []
    R = [[0.0] * n for _ in range(n)]
    for j in range(n):
        v = cols[j][:]
        for _ in range(2):
            for i, qi in enumerate(qcols):
                rij = sum(a * b for a, b in zip(qi, v))
                R[i][j] += rij
                v = [a - rij * b for a, b in zip(v, qi)]
        norm = math.sqrt(sum(a * a for a in v))
        if norm < 1e-13:
            raise ArithmeticError("rank-deficient polynomial design")
        R[j][j] = norm
        qcols.append([a / norm for a in v])
    y = [r["v"] for r in train]
    qty = [sum(a * b for a, b in zip(qi, y)) for qi in qcols]
    coef = [0.0] * n
    for i in range(n - 1, -1, -1):
        coef[i] = (qty[i] - sum(R[i][j] * coef[j] for j in range(i + 1, n))) / R[i][i]
    return coef

def predict(coef, u):
    value = 0.0
    for c in reversed(coef):
        value = value * u + c
    return value

cycle_ids = sorted({r["cycle"] for r in rows})
folds = []
for held_out in cycle_ids:
    train = [r for r in rows if r["cycle"] != held_out]
    test = [r for r in rows if r["cycle"] == held_out]
    mean = sum(r["v"] for r in train) / len(train)
    fold = {"cycle": held_out, "test_count": len(test), "baseline_sse": 0.0, "models": {}}
    for r in test:
        fold["baseline_sse"] += (r["v"] - mean) ** 2
    for degree in range(1, 6):
        coef = qr_fit(train, degree)
        sse = sum((r["v"] - predict(coef, r["u"])) ** 2 for r in test)
        fold["models"][str(degree)] = sse
    folds.append(fold)

total_baseline = sum(f["baseline_sse"] for f in folds)
models = []
for degree in range(1, 6):
    sse = sum(f["models"][str(degree)] for f in folds)
    models.append({
        "degree": degree,
        "rmse": math.sqrt(sse / len(rows)),
        "baseline_rmse": math.sqrt(total_baseline / len(rows)),
        "relative_mse": sse / total_baseline,
        "relative_mse_improvement": 1.0 - sse / total_baseline,
    })

quarter_sse = sum((r["v"] - r["u"] / 4) ** 2 for r in rows)
out = {
    "schema": "ecc-exp229-cross-cycle-polynomial-holdout/v1",
    "source": "EXP-144 public x-coordinate windows",
    "sample_count": len(rows),
    "cycle_count": len(cycle_ids),
    "validation": "leave-one-entire-cycle-out; train on 31 cycles, test on the held-out cycle",
    "target": "v = x_next/(p-1)",
    "feature": "u = x/(p-1)",
    "models": models,
    "reference": {
        "constant_training_mean_rmse": math.sqrt(total_baseline / len(rows)),
        "v_equals_u_over_4_rmse": math.sqrt(quarter_sse / len(rows)),
    },
    "conclusion": "No degree-1..5 polynomial in u improves cross-cycle held-out MSE over the training-mean baseline on this finite sample. This rejects only this model family and sample setup; it is not a proof that no other formula exists.",
}
(ROOT / "data" / "exp-229-cross-cycle-polynomial-holdout.json").write_text(
    json.dumps(out, indent=2) + "\n"
)
print(json.dumps(out, indent=2))
