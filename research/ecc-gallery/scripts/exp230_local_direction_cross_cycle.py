#!/usr/bin/env python3
"""EXP-230: cross-cycle test of local direction in the 2D delay trajectory.

Uses public normalized x-coordinate windows only. No scalar/key inference.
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
    for i in range(len(u) - 2):
        rows.append({
            "cycle": cycle["cycle_sample"],
            "x": u[i + 1],
            "delta": u[i + 1] - u[i],
            "target": u[i + 2] - u[i + 1],
        })

def features(row, model):
    x, d = row["x"], row["delta"]
    return {
        "coordinate_linear": [x],
        "coordinate_quadratic": [x, x * x],
        "direction_linear": [d],
        "direction_quadratic": [d, d * d],
        "joint_quadratic": [x, d, x * x, x * d, d * d],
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
    "coordinate_linear", "coordinate_quadratic",
    "direction_linear", "direction_quadratic", "joint_quadratic",
]
cycle_ids = sorted({row["cycle"] for row in rows})
sse = {model: 0.0 for model in models}
baseline_sse = 0.0
folds = []
for held_out in cycle_ids:
    train = [row for row in rows if row["cycle"] != held_out]
    test = [row for row in rows if row["cycle"] == held_out]
    mean = sum(row["target"] for row in train) / len(train)
    fold = {"held_out_cycle": held_out, "train_count": len(train), "test_count": len(test), "models": {}}
    baseline = sum((row["target"] - mean) ** 2 for row in test)
    baseline_sse += baseline
    fold["baseline_sse"] = baseline
    for model in models:
        predict = fit(train, model)
        value = sum((row["target"] - predict(row)) ** 2 for row in test)
        sse[model] += value
        fold["models"][model] = value
    folds.append(fold)

count = len(rows)
baseline_rmse = math.sqrt(baseline_sse / count)
metrics = {
    model: {
        "rmse": math.sqrt(value / count),
        "relative_mse_to_training_mean": value / baseline_sse,
        "mse_improvement_over_training_mean": 1.0 - value / baseline_sse,
    }
    for model, value in sse.items()
}
out = {
    "schema": "ecc-exp230-local-direction-cross-cycle/v1",
    "source": "EXP-144 public normalized x-coordinate windows",
    "sample_count": count,
    "cycle_count": len(cycle_ids),
    "transitions_per_cycle": count // len(cycle_ids),
    "state": "P_i=(u_i,u_(i+1))",
    "input_coordinate": "x=u_(i+1)",
    "local_direction": "delta=u_(i+1)-u_i",
    "target": "delta_next=u_(i+2)-u_(i+1)",
    "validation": "leave one complete cycle out; train on all other cycles",
    "baseline": {"name": "training target mean", "rmse": baseline_rmse},
    "models": metrics,
    "interpretation": "The second coordinate predicts the next increment substantially better than a constant baseline, but adding the current tangent/direction feature does not improve held-out performance in this sample. The 2D delay state therefore shows no demonstrated incremental predictive value beyond its current second coordinate for these tested models.",
    "limitations": "Finite-sample model-family result only; it does not prove that all possible local geometric descriptors are useless or that no other formula exists.",
    "folds": folds,
}
(ROOT / "data" / "exp-230-local-direction-cross-cycle.json").write_text(json.dumps(out, indent=2) + "\n")
print(json.dumps(out, indent=2))
