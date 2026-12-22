#!/usr/bin/env python3
"""Sweep local orientation peak sensitivity on synthetic lines and attached branches.

All fixtures have known geometry. The benchmark measures whether a second
orientation peak is exposed; it cannot decide whether an attached branch is
semantically real or an image artifact.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import math
from pathlib import Path

HERE = Path(__file__).parent
SPEC = importlib.util.spec_from_file_location(
    "pointcloud_orientation", HERE / "image-to-pointcloud.py"
)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


def line_points(x0: int, y0: int, x1: int, y1: int):
    """Integer Bresenham line, including both endpoints."""
    dx, dy = abs(x1 - x0), abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx - dy
    x, y = x0, y0
    while True:
        yield x, y
        if x == x1 and y == y1:
            break
        twice = 2 * err
        if twice > -dy:
            err -= dy
            x += sx
        if twice < dx:
            err += dx
            y += sy


def make_fixture(branch_length: int | None, angle: int | None):
    width = height = 65
    center = (32, 32)
    if branch_length is None and angle is not None:
        radians = math.radians(angle)
        dx = round(24 * math.cos(radians))
        dy = round(-24 * math.sin(radians))
        points = set(line_points(center[0] - dx, center[1] - dy, center[0] + dx, center[1] + dy))
    else:
        points = set(line_points(8, 32, 56, 32))
    if branch_length is not None and angle is not None:
        radians = math.radians(angle)
        endpoint = (
            round(center[0] + branch_length * math.cos(radians)),
            round(center[1] - branch_length * math.sin(radians)),
        )
        points.update(line_points(*center, *endpoint))
    mask = [[False] * width for _ in range(height)]
    for x, y in points:
        mask[y][x] = True
    return mask, center


def measure(mask, center, radius, ratio):
    result = MODULE.local_orientation_distribution(
        mask, radius=radius, bin_count=18,
        min_peak_ratio=ratio, min_peak_separation=25.0,
    )
    point = next(p for p in result["points"]
                 if (p["x"], p["y"]) == center)
    return point


def evaluate():
    radii = (3.0, 4.5, 6.0)
    ratios = (0.20, 0.30, 0.45, 0.60)
    lengths = (2, 3, 4, 6, 8)
    angles = (30, 45, 60, 90)
    control_angles = (0, 30, 45, 60, 90)
    rows = []
    for radius in radii:
        for ratio in ratios:
            # Oblique controls test staircase rasterization as well.
            for control_angle in control_angles:
                straight, center = make_fixture(None, control_angle)
                control = measure(straight, center, radius, ratio)
                rows.append({
                    "fixture": "straight_control", "branchLength": 0,
                    "branchAngleDegrees": control_angle, "radius": radius,
                    "minPeakRatio": ratio, "peakCount": control["peakCount"],
                    "detectedSecondDirection": control["peakCount"] >= 2,
                    "sampleCount": control["sampleCount"],
                })
            for length in lengths:
                for angle in angles:
                    mask, center = make_fixture(length, angle)
                    point = measure(mask, center, radius, ratio)
                    rows.append({
                        "fixture": "attached_branch", "branchLength": length,
                        "branchAngleDegrees": angle, "radius": radius,
                        "minPeakRatio": ratio, "peakCount": point["peakCount"],
                        "detectedSecondDirection": point["peakCount"] >= 2,
                        "sampleCount": point["sampleCount"],
                    })

    summaries = []
    for radius in radii:
        for ratio in ratios:
            subset = [r for r in rows
                      if r["radius"] == radius and r["minPeakRatio"] == ratio]
            controls = [r for r in subset if r["fixture"] == "straight_control"]
            branches = [r for r in subset if r["fixture"] == "attached_branch"]
            summaries.append({
                "radius": radius, "minPeakRatio": ratio,
                "straightFalseMultiDirectionRate": sum(
                    r["detectedSecondDirection"] for r in controls
                ) / len(controls),
                "straightControlCases": len(controls),
                "branchSecondDirectionRecall": sum(
                    r["detectedSecondDirection"] for r in branches
                ) / len(branches),
                "branchCases": len(branches),
            })
    return {
        "schema": "local-orientation-peak-sensitivity/v1",
        "purpose": (
            "synthetic known-geometry sensitivity sweep; measures second-axis "
            "detection only, not semantic branch-vs-artifact classification"
        ),
        "fixtureDesign": {
            "straightControlsPerParameter": len(control_angles),
            "straightControlAnglesDegrees": list(control_angles),
            "branchLengthsPixels": list(lengths),
            "branchAnglesDegrees": list(angles),
            "radiiPixels": list(radii),
            "minPeakRatios": list(ratios),
            "minPeakSeparationDegrees": 25.0,
        },
        "summary": summaries,
        "rows": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    payload = json.dumps(evaluate(), indent=2) + "\n"
    if args.output:
        args.output.write_text(payload, encoding="utf-8")
    else:
        print(payload, end="")


if __name__ == "__main__":
    main()
