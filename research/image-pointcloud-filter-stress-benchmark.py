#!/usr/bin/env python3
"""Stress-test cleanup filters against 1-4 px true features and nearby noise."""
from __future__ import annotations

import argparse
import importlib.util
import json
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).parent
SPEC = importlib.util.spec_from_file_location(
    "filter_benchmark", HERE / "image-pointcloud-filter-benchmark.py"
)
FILTERS = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(FILTERS)


def fixture(feature_length: int):
    image = Image.new("RGB", (96, 96), "white")
    draw = ImageDraw.Draw(image)
    draw.line((10, 48, 80, 48), fill="black", width=1)
    truth = {(x, 48) for x in range(10, 81)}
    feature = {(x, 20) for x in range(20, 20 + feature_length)}
    for x, y in feature:
        image.putpixel((x, y), (0, 0, 0))
    far_noise = {(8, 8), (18, 12), (88, 9), (77, 18),
                 (9, 88), (19, 78), (87, 86), (78, 77)}
    near_noise = {(20, 22)}
    noise = far_noise | near_noise
    for x, y in noise:
        image.putpixel((x, y), (0, 0, 0))
    return image, truth | feature, feature, noise


def evaluate():
    rows = []
    for length in (1, 2, 3, 4):
        image, truth, feature, noise = fixture(length)
        raw = FILTERS.mask_from_image(image)
        strategies = [("none", raw)]
        for minimum in (2, 3, 4, 5):
            strategies.append((
                f"component_min_{minimum}",
                FILTERS.filter_components(raw, minimum),
            ))
        for radius, neighbors in ((1.5, 1), (2.0, 1), (2.5, 1), (2.0, 2)):
            strategies.append((
                f"density_r{radius:g}_n{neighbors}",
                FILTERS.filter_local_density(raw, radius, neighbors),
            ))
        for name, mask in strategies:
            observed = {(x, y) for y, row in enumerate(mask)
                        for x, value in enumerate(row) if value}
            tp = len(observed & truth)
            fp = len(observed - truth)
            fn = len(truth - observed)
            rows.append({
                "featureLength": length,
                "strategy": name,
                "truePositive": tp,
                "falsePositive": fp,
                "falseNegative": fn,
                "precision": tp / len(observed) if observed else 1.0,
                "recall": tp / len(truth),
                "featurePixelsRetained": len(observed & feature),
                "featurePreservationRate": len(observed & feature) / length,
                "noisePixelsRetained": len(observed & noise),
                "nearFeatureNoiseRetained": len(observed & {(20, 22)}),
                "components": FILTERS.MODULE.skeleton_topology(mask)["components"],
            })
    return {
        "schema": "raster-pointcloud-cleanup-stress/v1",
        "purpose": "synthetic known-truth stress test; not real-image validation",
        "fixtureCount": 4,
        "strategyCount": 9,
        "rows": rows,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    report = evaluate()
    payload = json.dumps(report, indent=2) + "\n"
    if args.output:
        args.output.write_text(payload, encoding="utf-8")
    else:
        print(payload, end="")


if __name__ == "__main__":
    main()
