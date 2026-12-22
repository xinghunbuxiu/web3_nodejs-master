#!/usr/bin/env python3
"""Evaluate conservative point-cloud cleanup against known synthetic truth.

No cleanup is applied by the production extractor. This script compares
unfiltered skeletons with connected-component and local-density filters.
"""
from __future__ import annotations

import argparse
import importlib.util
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


def components(mask):
    points = {(x, y) for y, row in enumerate(mask)
              for x, value in enumerate(row) if value}
    result = []
    unseen = set(points)
    while unseen:
        seed = unseen.pop()
        stack = [seed]
        group = {seed}
        while stack:
            x, y = stack.pop()
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    neighbor = (x + dx, y + dy)
                    if (dx or dy) and neighbor in unseen:
                        unseen.remove(neighbor)
                        group.add(neighbor)
                        stack.append(neighbor)
        result.append(group)
    return result


def filter_components(mask, min_size):
    if min_size < 1:
        raise ValueError("min_size must be >= 1")
    kept = set().union(*(group for group in components(mask)
                         if len(group) >= min_size)) if any(
        len(group) >= min_size for group in components(mask)
    ) else set()
    return [[(x, y) in kept for x in range(len(mask[0]))]
            for y in range(len(mask))]


def filter_local_density(mask, radius=2.0, min_neighbors=1):
    if radius <= 0 or min_neighbors < 1:
        raise ValueError("radius and min_neighbors must be positive")
    points = {(x, y) for y, row in enumerate(mask)
              for x, value in enumerate(row) if value}
    radius_sq = radius * radius
    kept = set()
    for x, y in points:
        neighbors = sum(
            1 for nx, ny in points
            if (nx != x or ny != y)
            and (nx - x) ** 2 + (ny - y) ** 2 <= radius_sq
        )
        if neighbors >= min_neighbors:
            kept.add((x, y))
    return [[(x, y) in kept for x in range(len(mask[0]))]
            for y in range(len(mask))]


def make_scene(kind, size=96):
    image = Image.new("RGB", (size, size), "white")
    draw = ImageDraw.Draw(image)
    truth = set()
    # Main stroke: 71 pixels, plus a separate 3-pixel legitimate feature.
    draw.line((10, 48, 80, 48), fill="black", width=1)
    truth.update((x, 48) for x in range(10, 81))
    if kind == "short_feature_and_specks":
        draw.line((20, 20, 22, 20), fill="black", width=1)
        truth.update((x, 20) for x in range(20, 23))
        noise = ((8, 8), (18, 12), (88, 9), (77, 18),
                 (9, 88), (19, 78), (87, 86), (78, 77))
    elif kind == "isolated_specks":
        noise = ((8, 8), (18, 12), (88, 9), (77, 18),
                 (9, 88), (19, 78), (87, 86), (78, 77))
    else:
        raise ValueError(kind)
    for point in noise:
        image.putpixel(point, (0, 0, 0))
    return image, truth, set(noise)


def mask_from_image(image):
    gray = image.convert("L")
    raw = [[gray.getpixel((x, y)) <= 128 for x in range(image.width)]
           for y in range(image.height)]
    return MODULE.zhang_suen_thinning(raw)


def score(mask, truth, noise):
    observed = {(x, y) for y, row in enumerate(mask)
                for x, value in enumerate(row) if value}
    true_positive = len(observed & truth)
    false_positive = len(observed - truth)
    false_negative = len(truth - observed)
    precision = true_positive / len(observed) if observed else 1.0
    recall = true_positive / len(truth) if truth else 1.0
    noise_retained = len(observed & noise)
    short_truth = {(x, 20) for x in range(20, 23)}
    short_retained = len(observed & short_truth)
    topology = MODULE.skeleton_topology(mask)
    return {
        "observedPixels": len(observed),
        "truePositive": true_positive,
        "falsePositive": false_positive,
        "falseNegative": false_negative,
        "precision": precision,
        "recall": recall,
        "noisePixelsRetained": noise_retained,
        "shortFeaturePixelsRetained": short_retained,
        "shortFeaturePreservationRate": short_retained / 3,
        "components": topology["components"],
        "endpoints": topology["endpoints"],
    }


def run_benchmark():
    rows = []
    for kind in ("isolated_specks", "short_feature_and_specks"):
        image, truth, noise = make_scene(kind)
        raw = mask_from_image(image)
        strategies = [("none", raw)]
        for minimum in (2, 3, 4, 5):
            strategies.append((f"component_min_{minimum}",
                               filter_components(raw, minimum)))
        for radius, neighbors in ((1.5, 1), (2.0, 1), (2.5, 1), (2.0, 2)):
            strategies.append((f"density_r{radius:g}_n{neighbors}",
                               filter_local_density(raw, radius, neighbors)))
        for name, mask in strategies:
            rows.append({"fixture": kind, "strategy": name,
                         **score(mask, truth, noise)})
    return {
        "schema": "raster-pointcloud-cleanup-benchmark/v1",
        "purpose": "synthetic known-truth filter comparison; not real-image validation",
        "fixtureCount": 2,
        "strategyCount": 9,
        "rows": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    report = run_benchmark()
    encoded = json.dumps(report, indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.write_text(encoded, encoding="utf-8")
    else:
        print(encoded, end="")


if __name__ == "__main__":
    main()
