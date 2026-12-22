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

from PIL import Image, ImageDraw, ImageFilter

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


def crossing_number(mask, x, y):
    """Return the 8-neighbour crossing number at one skeleton pixel."""
    neighbors = (
        mask[y - 1][x], mask[y - 1][x + 1], mask[y][x + 1],
        mask[y + 1][x + 1], mask[y + 1][x], mask[y + 1][x - 1],
        mask[y][x - 1], mask[y - 1][x - 1],
    )
    transitions = sum(
        1 for index in range(8)
        if not neighbors[index] and neighbors[(index + 1) % 8]
    )
    return transitions


def crossing_number_junction_count(mask):
    """Count pixels whose ordered 8-neighbour ring has >=3 transitions."""
    height = len(mask)
    width = len(mask[0]) if height else 0
    count = 0
    for y in range(1, height - 1):
        for x in range(1, width - 1):
            if mask[y][x] and crossing_number(mask, x, y) >= 3:
                count += 1
    return count


def sample_segment(start, end):
    """Sample a known line segment at no more than one-pixel intervals."""
    length = math.hypot(end[0] - start[0], end[1] - start[1])
    steps = max(1, math.ceil(length))
    return [
        (start[0] + (end[0] - start[0]) * index / steps,
         start[1] + (end[1] - start[1]) * index / steps)
        for index in range(steps + 1)
    ]


def point_cloud_distance(point, cloud):
    return min(math.hypot(point[0] - other[0], point[1] - other[1])
               for other in cloud)


def symmetric_geometry_metrics(skeleton_points, start, end, diagonal,
                               coverage_tolerance_pixels=1.5):
    """Measure extracted-to-truth precision and truth-to-extracted coverage."""
    truth_samples = sample_segment(start, end)
    if not skeleton_points or not truth_samples:
        return {
            "meanSkeletonToTruthDiagonal": None,
            "meanTruthToSkeletonDiagonal": None,
            "symmetricMeanDistanceDiagonal": None,
            "skeletonPrecisionRateAt1_5px": 0.0 if skeleton_points else None,
            "truthCoverageRateAt1_5px": 0.0,
        }
    skeleton_distances = [
        point_segment_distance(point, start, end) for point in skeleton_points
    ]
    truth_distances = [
        point_cloud_distance(point, skeleton_points) for point in truth_samples
    ]
    skeleton_mean = statistics.mean(skeleton_distances)
    truth_mean = statistics.mean(truth_distances)
    return {
        "meanSkeletonToTruthDiagonal": skeleton_mean / diagonal,
        "meanTruthToSkeletonDiagonal": truth_mean / diagonal,
        "symmetricMeanDistanceDiagonal": (skeleton_mean + truth_mean) / (2 * diagonal),
        "skeletonPrecisionRateAt1_5px": sum(
            distance <= coverage_tolerance_pixels for distance in skeleton_distances
        ) / len(skeleton_distances),
        "truthCoverageRateAt1_5px": sum(
            distance <= coverage_tolerance_pixels for distance in truth_distances
        ) / len(truth_distances),
    }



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
    thinned = MODULE.zhang_suen_thinning([
        [image.convert("L").getpixel((x, y)) <= 128 for x in range(width)]
        for y in range(height)
    ])
    endpoints = skeleton_endpoints(thinned)
    symmetric_metrics = symmetric_geometry_metrics(points, start, end, diagonal)
    crossing_junctions = crossing_number_junction_count(thinned)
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
        **symmetric_metrics,
        "endpointCount": len(endpoints),
        "meanEndpointErrorDiagonal": endpoint_error,
        "components": topology["components"],
        "junctionPixels": topology["junctions"],
        "crossingNumberJunctionPixels": crossing_junctions,
        "expectedComponents": 1,
    }



def make_topology_fixture(kind, size=96, stroke_width=3):
    """Render deterministic shapes with known component/endpoint topology."""
    image = Image.new("RGB", (size, size), "white")
    draw = ImageDraw.Draw(image)
    center = (size - 1) // 2
    extent = size // 3
    if kind == "cross":
        draw.line((center - extent, center, center + extent, center),
                  fill="black", width=stroke_width)
        draw.line((center, center - extent, center, center + extent),
                  fill="black", width=stroke_width)
        expected = {"components": 1, "endpoints": 4, "hasJunction": True}
    elif kind == "tee":
        draw.line((center - extent, center, center + extent, center),
                  fill="black", width=stroke_width)
        draw.line((center, center - extent, center, center),
                  fill="black", width=stroke_width)
        expected = {"components": 1, "endpoints": 3, "hasJunction": True}
    elif kind == "broken":
        gap = 8
        draw.line((center - extent, center, center - gap // 2, center),
                  fill="black", width=stroke_width)
        draw.line((center + gap // 2, center, center + extent, center),
                  fill="black", width=stroke_width)
        expected = {"components": 2, "endpoints": 4, "hasJunction": False}
    elif kind == "isolated_noise":
        draw.line((center - extent, center, center + extent, center),
                  fill="black", width=stroke_width)
        # Three isolated foreground pixels, deliberately far from the line.
        for point in ((5, 5), (size - 6, 7), (7, size - 7)):
            draw.point(point, fill="black")
        expected = {"components": 4, "endpoints": 2, "hasJunction": False}
    else:
        raise ValueError(f"unknown topology fixture: {kind}")
    return image, expected


def evaluate_topology_fixture(kind, size=96, stroke_width=3):
    image, expected = make_topology_fixture(kind, size, stroke_width)
    gray = processed_image.convert("L")
    mask = [[gray.getpixel((x, y)) <= 128 for x in range(size)]
            for y in range(size)]
    skeleton = MODULE.zhang_suen_thinning(mask)
    topology = MODULE.skeleton_topology(skeleton)
    endpoints = skeleton_endpoints(skeleton)
    crossing_junctions = crossing_number_junction_count(skeleton)
    return {
        "kind": kind,
        "size": size,
        "strokeWidth": stroke_width,
        "expected": expected,
        "observed": {
            "components": topology["components"],
            "endpoints": len(endpoints),
            "degreeJunctionPixels": topology["junctions"],
            "crossingNumberJunctionPixels": crossing_junctions,
            "isolatedPixels": topology["isolated"],
        },
        "componentCountExact": topology["components"] == expected["components"],
        "endpointCountExact": len(endpoints) == expected["endpoints"],
        "junctionPresenceExact": (crossing_junctions > 0) == expected["hasJunction"],
    }



def evaluate_degradation_fixture(kind, size=96, stroke_width=3):
    """Evaluate deterministic image degradations against the original line."""
    image = Image.new("RGB", (size, size), "white")
    draw = ImageDraw.Draw(image)
    start, end = (16.0, size / 2), (size - 16.0, size / 2)
    draw.line((start, end), fill="black", width=stroke_width)

    if kind == "gap":
        draw.rectangle((size // 2 - 3, size // 2 - 3,
                        size // 2 + 3, size // 2 + 3), fill="white")
    elif kind == "salt_noise":
        for point in ((8, 8), (18, 14), (size - 9, 9), (size - 15, 20),
                      (9, size - 10), (20, size - 18), (size - 10, size - 12),
                      (size - 20, size - 8)):
            image.putpixel(point, (0, 0, 0))
    elif kind == "pepper_noise":
        for x in (28, 42, 56, 70):
            draw.rectangle((x, size // 2 - 2, x + 1, size // 2 + 2),
                           fill="white")
    elif kind == "blur":
        image = image.filter(ImageFilter.GaussianBlur(radius=1.0))
    elif kind == "jpeg":
        pass
    else:
        raise ValueError(f"unknown degradation fixture: {kind}")

    with tempfile.TemporaryDirectory() as temp_dir:
        path = Path(temp_dir) / ("degraded.jpg" if kind == "jpeg" else "degraded.png")
        if kind == "jpeg":
            image.save(path, quality=35, subsampling=2)
        else:
            image.save(path)
        processed_image = Image.open(path).convert("RGB")
        result = MODULE.extract_points(
            path, threshold=128, polarity="dark", representation="skeleton"
        )

    gray = Image.open(path).convert("L") if False else image.convert("L")
    mask = [[gray.getpixel((x, y)) <= 128 for x in range(size)]
            for y in range(size)]
    skeleton = MODULE.zhang_suen_thinning(mask)
    endpoints = skeleton_endpoints(skeleton)
    points = [(point["x"], point["y"]) for point in result["points"]]
    diagonal = math.hypot(size - 1, size - 1)
    metrics = symmetric_geometry_metrics(points, start, end, diagonal)
    topology = result["skeletonTopology"]
    return {
        "kind": kind,
        "size": size,
        "strokeWidth": stroke_width,
        "degradation": {
            "gap": "7x7 white interruption",
            "salt_noise": "8 isolated black pixels",
            "pepper_noise": "four short white interruptions",
            "blur": "Gaussian blur radius 1.0",
            "jpeg": "JPEG quality 35, 4:2:0 subsampling",
        }[kind],
        "skeletonPointCount": len(points),
        "components": topology["components"],
        "endpoints": len(endpoints),
        "isolatedPixels": topology["isolated"],
        **metrics,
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
        "fixturesWithCrossingNumberJunctionPixels": sum(
            row["crossingNumberJunctionPixels"] > 0 for row in rows
        ),
        "meanSymmetricDistanceDiagonal": statistics.mean(
            row["symmetricMeanDistanceDiagonal"] for row in rows
            if row["symmetricMeanDistanceDiagonal"] is not None
        ),
        "meanTruthCoverageRateAt1_5px": statistics.mean(
            row["truthCoverageRateAt1_5px"] for row in rows
        ),
    }
    topology_rows = [
        evaluate_topology_fixture(kind)
        for kind in ("cross", "tee", "broken", "isolated_noise")
    ]
    degradation_rows = [
        evaluate_degradation_fixture(kind)
        for kind in ("gap", "salt_noise", "pepper_noise", "blur", "jpeg")
    ]
    return {
        "schema": "raster-line-geometric-benchmark/v1",
        "purpose": "known synthetic line geometry; not real-image validation",
        "coordinateConvention": "pixel origin top-left; errors normalized by image diagonal",
        "dimensions": {"sizes": list(sizes), "strokeWidths": list(widths), "anglesDegrees": list(angles)},
        "summary": summary,
        "fixtures": rows,
        "topologyFixtures": topology_rows,
        "degradationFixtures": degradation_rows,
        "degradationSummary": {
            "fixtureCount": len(degradation_rows),
            "meanTruthCoverageRateAt1_5px": statistics.mean(
                row["truthCoverageRateAt1_5px"] for row in degradation_rows
            ),
            "meanSymmetricDistanceDiagonal": statistics.mean(
                row["symmetricMeanDistanceDiagonal"]
                for row in degradation_rows
                if row["symmetricMeanDistanceDiagonal"] is not None
            ),
        },
        "topologySummary": {
            "fixtureCount": len(topology_rows),
            "componentCountExactRate": sum(
                row["componentCountExact"] for row in topology_rows
            ) / len(topology_rows),
            "endpointCountExactRate": sum(
                row["endpointCountExact"] for row in topology_rows
            ) / len(topology_rows),
            "junctionPresenceExactRate": sum(
                row["junctionPresenceExact"] for row in topology_rows
            ) / len(topology_rows),
        },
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
