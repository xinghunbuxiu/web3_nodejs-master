#!/usr/bin/env python3
"""EXP-231: does local curvature add cross-cycle predictive information?

Public normalized x-coordinate sequence only; no private-scalar inference.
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
    u = [int(point["x"], 16) / D for point in cycle["points"]]
    # Four consecutive coordinates: previous curvature, current state,
    # and the next increment to be predicted.
    for i in range(1, len(u) - 2):
        rows.append({
            "cycle": cycle["cycle_sample"],
            "x": u[i + 1],
            "delta": u[i + 1] - u[i],
            "curvature": u[i + 1] - 2 * u[i] + u[i - 1],
            "target": u[i + 2] - u[i + 1],
        })

def features(row, model):
    x, d, c = row["x"], row["delta"], row["curvature"]
    return {
        "coordinate_quadratic": [x, x * x],
        "coordinate_plus_curvature": [x, x * x, c],
        "coordinate_plus_curvature_squared": [x, x * x, c, c * c],
        "coordinate_direction_curvature": [x, x * x, d, c, d * c],
        "coordinate_curvature_interaction": [x, x * x, c, c * c, x * c],
    }[model]

def fit(train, model):
    raw = [features(row, model) for row in train]
    width = len(raw[0])
    means, scales = [], []
    for j in range(width):
        mean = sum(row[j] for row in raw) / len(raw)
        scale = math.sqrt(sum((row[j] - mean) ** 2 for row in raw) / len(raw)) or 1.0
        means.append(mean)
        scales.append(scale)
    matrix = [[1.0] + [(v - means[j]) / scales[j] for j, v in enumerate(row)] for row in raw]
    n = width + 1
    qcols = []
    R = [[0.0] * n for _ in range(n)]
    for j in range(n):
        v = [row[j] for row in matrix]
        for _ in range(2):
            for i, q in enumerate(qcols):
                dot = sum(a * b for a, b in zip(q, v))
                R[i][j] += dot
                v = [a - dot * b for a, b in zip(v, q)]
        norm = math.sqrt(sum(a * a for a in v))
        if norm < 1e-12:
            raise ArithmeticError("rank-deficient design matrix")
        R[j][j] = norm
        qcols.append([a / norm for a in v])
    target = [row["target"] for row in train]
    qty = [sum(a * b for a, b in zip(q, target)) for q in qcols]
    coef = [0.0] * n
    for i in range(n - 1, -1, -1):
        coef[i] = (qty[i] - sum(R[i][j] * coef[j] for j in range(i + 1, n))) / R[i][i]

    def predict(row):
        values = features(row, model)
        return coef[0] + sum(coef[j + 1] * (values[j] - means[j]) / scales[j] for j in range(width))
    return predict

models = [
    "coordinate_quadratic",
    "coordinate_plus_curvature",
    "coordinate_plus_curvature_squared",
    "coordinate_direction_curvature",
    "coordinate_curvature_interaction",
]
cycle_ids = sorted({row["cycle"] for row in rows})
sse = {model: 0.0 for model in models}
baseline_sse = 0.0
folds = []
for held_out in cycle_ids:
    train = [row for row in rows if row["cycle"] != held_out]
    test = [row for row in rows if row["cycle"] == held_out]
    mean = sum(row["target"] for row in train) / len(train)
    baseline = sum((row["target"] - mean) ** 2 for row in test)
    baseline_sse += baseline
    fold = {"held_out_cycle": held_out, "train_count": len(train), "test_count": len(test),
            "baseline_sse": baseline, "models": {}}
    for model in models:
        predict = fit(train, model)
        value = sum((row["target"] - predict(row)) ** 2 for row in test)
        sse[model] += value
        fold["models"][model] = value
    folds.append(fold)

count = len(rows)
out = {
    "schema": "ecc-exp231-curvature-cross-cycle/v1",
    "source": "EXP-144 public normalized x-coordinate windows",
    "sample_count": count,
    "cycle_count": len(cycle_ids),
    "windows_per_cycle": count // len(cycle_ids),
    "state_coordinate": "x=u_(i+1)",
    "direction": "delta=u_(i+1)-u_i",
    "local_curvature": "c=u_(i+1)-2*u_i+u_(i-1)",
    "target": "delta_next=u_(i+2)-u_(i+1)",
    "validation": "leave one complete cycle out",
    "baseline": {
        "name": "training target mean",
        "rmse": math.sqrt(baseline_sse / count),
    },
    "models": {
        model: {
            "rmse": math.sqrt(value / count),
            "relative_mse_to_training_mean": value / baseline_sse,
            "mse_improvement_over_training_mean": 1.0 - value / baseline_sse,
        }
        for model, value in sse.items()
    },
    "conclusion": "Local curvature and direction features do not improve cross-cycle prediction beyond the current-coordinate quadratic model in this finite sample. The curvature-only additions slightly worsen aggregate held-out error.",
    "limitations": "This rejects only the tested low-order feature families on the EXP-144 sample; it is not a proof that all geometric descriptors or all possible formulas are ineffective.",
    "folds": folds,
}
(ROOT / "data" / "exp-231-curvature-cross-cycle.json").write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
