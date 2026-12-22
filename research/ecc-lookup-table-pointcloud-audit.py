#!/usr/bin/env python3
"""Rasterize the public ECC lookup-table scatter and audit three point-cloud representations.

The source is a set of indexed lookup-table coordinates, not a temporal route.
This audit deliberately does not connect points or infer table ordering.
"""
from __future__ import annotations

import hashlib
import importlib.util
import json
from pathlib import Path

import cairosvg
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
VIS_DIR = ROOT / "artifacts/ecc-lookup-table-visualization"
OUT_DIR = ROOT / "artifacts/ecc-lookup-table-pointcloud"
EXTRACTOR = ROOT / "research/image-to-pointcloud.py"


def load_extractor():
    spec = importlib.util.spec_from_file_location("image_to_pointcloud", EXTRACTOR)
    if spec is None or spec.loader is None:
        raise RuntimeError("cannot load image-to-pointcloud.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def main():
    summary_path = VIS_DIR / "summary.json"
    svg_path = VIS_DIR / "02-all-points-overlay.svg"
    if not summary_path.is_file() or not svg_path.is_file():
        raise FileNotFoundError("run ecc-lookup-table-visualization.js first")

    lookup = json.loads(summary_path.read_text(encoding="utf-8"))
    if lookup["tableCount"] != 43 or lookup["totalPoints"] != 2753:
        raise AssertionError("unexpected lookup-table source dimensions")
    if lookup["temporalTrajectoryClaim"] or lookup["perTableRescaling"]:
        raise AssertionError("lookup visualization metadata violates geometry constraints")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    full_png = OUT_DIR / "lookup-overlay-full.png"
    cairosvg.svg2png(url=str(svg_path), write_to=str(full_png), output_width=1600, output_height=1080)

    # Remove the SVG title only; retain every plotted coordinate and a single shared frame.
    with Image.open(full_png) as source:
        if source.size != (1600, 1080):
            raise AssertionError(f"unexpected raster size: {source.size}")
        cropped = source.crop((0, 55, 1600, 1080)).convert("RGB")
        raster_path = OUT_DIR / "lookup-overlay-raster.png"
        cropped.save(raster_path, optimize=True)

    extractor = load_extractor()
    source_hash = hashlib.sha256(svg_path.read_bytes()).hexdigest()
    results = {}
    for representation in ("pixels", "centroids", "skeleton"):
        data = extractor.extract_points(
            raster_path, threshold=200, polarity="dark",
            cell_size=3, min_pixels=1, representation=representation,
        )
        json_path = OUT_DIR / f"{representation}.json"
        svg_out = OUT_DIR / f"{representation}.svg"
        json_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        extractor.write_svg(data, svg_out)
        topology = data.get("skeletonTopology")
        links = data.get("endpointConnectionCandidates")
        results[representation] = {
            "pointCount": data["pointCount"],
            "foregroundPixels": data["foregroundPixels"],
            "components": topology["components"] if topology else None,
            "endpoints": topology["endpoints"] if topology else None,
            "junctions": topology["junctions"] if topology else None,
            "candidateLinks": links["candidateCount"] if links else None,
            "autoConnected": False,
        }

    if not all(results[name]["pointCount"] > 0 for name in results):
        raise AssertionError("one or more representations returned no points")
    if results["pixels"]["pointCount"] < results["centroids"]["pointCount"]:
        raise AssertionError("centroid bins unexpectedly outnumber source foreground pixels")

    report = {
        "schema": "ecc-lookup-table-pointcloud-audit/v1",
        "source": "Ecc/points.js -> lookup-table overlay SVG -> PNG raster",
        "sourceSvgSha256": source_hash,
        "lookupTableCount": lookup["tableCount"],
        "lookupPointCount": lookup["totalPoints"],
        "sourceIsTemporalTrajectory": False,
        "globalCoordinateTransform": True,
        "raster": {"width": 1600, "height": 1025, "threshold": 200, "polarity": "dark"},
        "representations": results,
        "interpretation": (
            "This measures raster extraction of the lookup-table scatter only. "
            "The lookup points are not connected, and no temporal order or segment boundary is inferred."
        ),
    }
    (OUT_DIR / "summary.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
