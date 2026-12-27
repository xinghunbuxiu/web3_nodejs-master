#!/usr/bin/env python3
"""EXP-232: ordered local-window trajectory alignment with held-out segments.

Uses public normalized secp256k1 x/y coordinates only. This is geometric
description research, not private-scalar inference or key recovery.
"""
import json
import math
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(source["field_prime"], 16)
D = p - 1
cycles = []
for cycle in source["cycles"]:
    # EXP-144 source contains affine curve points; EXP-232 compares the
    # explicitly requested delay-coordinate path (u_i, u_{i+1}).
    u = [int(point["x"], 16) / D for point in cycle["points"]]
    cycles.append([(u[i], u[i + 1]) for i in range(len(u) - 1)])

TRAIN = 32
TOTAL = 63
assert len(cycles) == 32 and all(len(path) == TOTAL for path in cycles)


def align_error(source_path, target_path, target_order=None):
    """Fit orientation-preserving 2D similarity on first 32 pairs; test last 31."""
    order = target_order or list(range(TOTAL))
    a, b = source_path, [target_path[i] for i in order]
    ax = sum(q[0] for q in a[:TRAIN]) / TRAIN
    ay = sum(q[1] for q in a[:TRAIN]) / TRAIN
    bx = sum(q[0] for q in b[:TRAIN]) / TRAIN
    by = sum(q[1] for q in b[:TRAIN]) / TRAIN
    dot = cross = norm = 0.0
    for (x0, y0), (u0, v0) in zip(a[:TRAIN], b[:TRAIN]):
        x, y, u, v = x0 - ax, y0 - ay, u0 - bx, v0 - by
        dot += x * u + y * v
        cross += x * v - y * u
        norm += x * x + y * y
    theta = math.atan2(cross, dot)
    scale = math.hypot(dot, cross) / norm if norm else 0.0
    c, s = math.cos(theta), math.sin(theta)
    squared = 0.0
    for (x0, y0), (u0, v0) in zip(a[TRAIN:], b[TRAIN:]):
        x, y = x0 - ax, y0 - ay
        px = bx + scale * (c * x - s * y)
        py = by + scale * (s * x + c * y)
        squared += (px - u0) ** 2 + (py - v0) ** 2
    return math.sqrt(squared / (TOTAL - TRAIN)), scale


def direct_error(a, b):
    return math.sqrt(sum((a[i][0] - b[i][0]) ** 2 +
                         (a[i][1] - b[i][1]) ** 2
                         for i in range(TRAIN, TOTAL)) / (TOTAL - TRAIN))


def stats(values):
    ordered = sorted(values)
    def q(frac):
        pos = (len(ordered) - 1) * frac
        lo, hi = math.floor(pos), math.ceil(pos)
        return ordered[lo] * (hi - pos) + ordered[hi] * (pos - lo)
    return {
        "min": ordered[0], "p10": q(.10), "median": q(.50),
        "p90": q(.90), "max": ordered[-1],
        "mean": sum(ordered) / len(ordered),
    }


pairs = []
for i in range(len(cycles)):
    for j in range(i + 1, len(cycles)):
        a, b = cycles[i], cycles[j]
        forward, scale = align_error(a, b)
        reversed_error, _ = align_error(list(reversed(a)), b)
        rng = random.Random(232000 + i * 1009 + j * 9176)
        shuffled = list(range(TOTAL))
        rng.shuffle(shuffled)
        shuffled_error, _ = align_error(a, b, shuffled)
        pairs.append({
            "cycle_a": i + 1, "cycle_b": j + 1,
            "direct_holdout_rmse": direct_error(a, b),
            "similarity_forward_holdout_rmse": forward,
            "similarity_time_reversed_holdout_rmse": reversed_error,
            "similarity_shuffled_correspondence_holdout_rmse": shuffled_error,
            "fitted_scale": scale,
        })

keys = [
    "direct_holdout_rmse",
    "similarity_forward_holdout_rmse",
    "similarity_time_reversed_holdout_rmse",
    "similarity_shuffled_correspondence_holdout_rmse",
    "fitted_scale",
]
summary = {key: stats([row[key] for row in pairs]) for key in keys}
output = {
    "schema": "ecc-exp232-local-window-similarity-alignment/v1",
    "experiment": "EXP-232",
    "source_schema": source["schema"],
    "curve": source["curve"],
    "trajectory_definition": "P_i=(u_i,u_{i+1}), u_i=x_i/(p-1)",
    "scope": {
        "trajectory_count": len(cycles),
        "coordinates_per_window": 64,
        "ordered_2d_points_per_window": TOTAL,
        "pair_count": len(pairs),
        "fit_points_per_pair": TRAIN,
        "held_out_points_per_pair": TOTAL - TRAIN,
        "warning": "These are finite 64-coordinate local windows, not complete order-r cycles."
    },
    "method": {
        "transform": "2D translation + rotation + one uniform scale (orientation preserving)",
        "fit": "first 32 ordered points",
        "evaluation": "remaining 31 ordered points, never used in fit",
        "controls": [
            "untransformed corresponding-point holdout",
            "reverse source time order, then fit on first 32",
            "deterministically shuffled target point correspondence, then fit on first 32"
        ],
        "shuffle_seed": "232000 + cycle_a_zero_based*1009 + cycle_b_zero_based*9176"
    },
    "summary": summary,
    "pairs": pairs,
}
out = ROOT / "data" / "exp-232-local-window-similarity-alignment.json"
out.write_text(json.dumps(output, indent=2) + "\n")
print(json.dumps({"output": str(out), "summary": summary, "pair_count": len(pairs)}, indent=2))
