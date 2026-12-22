#!/usr/bin/env python3
"""Deterministic geometric-truth benchmark for raster line extraction.

This benchmark measures image geometry only. It does not perform ECC matching,
private-key inference, or reconstruction of unknown data.
"""
from __future__ import annotations

import argparse
import importlib.util
import itertools
import json
import math
import statistics
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

MODULE_PATH = Path(__file__).with_name("image-to-pointcloud.py")
SPEC = importlib.util.spec_from_file_location("image_to_pointcloud", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


def point_segment_distance(point, start, end):
    px, py = point
    ax, ay = start
    bx, by = end
    dx, dy = bx - ax, by - ay
    length_sq = dx * dx + dy * dy
    if length_sq == 0:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / length_sq))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def skeleton_endpoints(mask):
    height = len(mask)
    width = len(mask[0]) if height else 0
    points = []
    for y in range(height):
        for x in range(width):
            if not mask[y][x]:
                continue
            degree = sum(
                1 for dy in (-1, 0, 1) for dx in (-1, 0, 1)
                if (dx or dy) and 0 <= x + dx < width and 0 <= y + dy < height
                and mask[y + dy][x + dx]
            )
            if degree == 1:
                points.append((x, y))
    return points


def make_fixture(width, height, stroke_width, angle_degrees):
    image = Image.new("RGB", (width, height), "white")
    draw = ImageDraw.Draw(image)
    length = min(width, height) * 0.72
    angle = math.radians(angle_degrees)
    cx, cy = (width - 1) / 2, (height - 1) / 2
    dx, dy = math.cos(angle) * length / 2, math.sin(angle) * length / 2
    start = (cx - dx, cy - dy)
    end = (cx + dx, cy + dy)
    draw.line((start, end), fill="black", width=stroke_width)
    return image, start, end


def evaluate_fixture(size, stroke_width, angle_degrees):
    width = height = size
    image, start, end = make_fixture(width, height, stroke_width, angle_degrees)
    with tempfile.TemporaryDirectory() as temp_dir:
        path = Path(temp_dir) / "known-line.png"
        image.save(path)
        result = MODULE.extract_points(
            path, threshold=128, polarity="dark", representation="skeleton"
        )

    points = [(p["x"], p["y"]) for p in result["points"]]
    diagonal = math.hypot(width - 1, height - 1)
    distances = [point_segment_distance(p, start, end) / diagonal for p in points]
    endpoints = skeleton_endpoints(MODULE.zhang_suen_thinning([
        [image.convert("L").getpixel((x, y)) <= 128 for x in range(width)]
        for y in range(height)
    ]))
    endpoint_error = None
    if len(endpoints) == 2:
        direct = math.hypot(endpoints[0][0] - start[0], endpoints[0][1] - start[1]) + math.hypot(
            endpoints[1][0] - end[0], endpoints[1][1] - end[1]
        )
        reverse = math.hypot(endpoints[0][0] - end[0], endpoints[0][1] - end[1]) + math.hypot(
            endpoints[1][0] - start[0], endpoints[1][1] - start[1]
        )
        endpoint_error = min(direct, reverse) / (2 * diagonal)

    topology = result["skeletonTopology"]
    return {
        "size": size,
        "strokeWidth": stroke_width,
        "angleDegrees": angle_degrees,
        "skeletonPointCount": len(points),
        "meanCenterlineErrorDiagonal": statistics.mean(distances) if distances else None,
        "medianCenterlineErrorDiagonal": statistics.median(distances) if distances else None,
        "p95CenterlineErrorDiagonal": sorted(distances)[min(len(distances) - 1, math.ceil(0.95 * len(distances)) - 1)] if distances else None,
        "endpointCount": len(endpoints),
        "meanEndpointErrorDiagonal": endpoint_error,
        "components": topology["components"],
        "junctionPixels": topology["junctions"],
        "expectedComponents": 1,
    }


def run_benchmark(sizes=(128, 256), widths=(1, 3, 5), angles=(0, 30, 45, 60, 90)):
    rows = [
        evaluate_fixture(size, stroke_width, angle)
        for size in sizes
        for stroke_width in widths
        for angle in angles
    ]
    valid_centerline = [row["meanCenterlineErrorDiagonal"] for row in rows
                        if row["meanCenterlineErrorDiagonal"] is not None]
    valid_endpoint = [row["meanEndpointErrorDiagonal"] for row in rows
                      if row["meanEndpointErrorDiagonal"] is not None]
    summary = {
        "fixtureCount": len(rows),
        "componentCountExactRate": sum(
            row["components"] == row["expectedComponents"] for row in rows
        ) / len(rows),
        "twoEndpointRate": sum(row["endpointCount"] == 2 for row in rows) / len(rows),
        "meanOfFixtureMeanCenterlineErrorDiagonal": (
            statistics.mean(valid_centerline) if valid_centerline else None
        ),
        "meanEndpointErrorDiagonal": statistics.mean(valid_endpoint) if valid_endpoint else None,
        "fixturesWithJunctionPixels": sum(row["junctionPixels"] > 0 for row in rows),
    }
    return {
        "schema": "raster-line-geometric-benchmark/v1",
        "purpose": "known synthetic line geometry; not real-image validation",
        "coordinateConvention": "pixel origin top-left; errors normalized by image diagonal",
        "dimensions": {"sizes": list(sizes), "strokeWidths": list(widths), "anglesDegrees": list(angles)},
        "summary": summary,
        "fixtures": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=None,
                        help="optional JSON output path; defaults to stdout")
    args = parser.parse_args()
    report = run_benchmark()
    encoded = json.dumps(report, indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.write_text(encoded, encoding="utf-8")
    else:
        print(encoded, end="")


if __name__ == "__main__":
    main()
