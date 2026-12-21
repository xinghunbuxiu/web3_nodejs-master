#!/usr/bin/env python3
"""Extract a reproducible 2-D point cloud from a raster image.

This is an image-measurement utility, not an ECC key-recovery tool. It converts
foreground pixels into spatial-bin centroids so thick strokes do not dominate
the point cloud merely because they contain more pixels.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageOps


def extract_points(image_path: Path, threshold: int = 128, polarity: str = "dark",
                   cell_size: int = 3, min_pixels: int = 1):
    if not 0 <= threshold <= 255:
        raise ValueError("threshold must be in [0, 255]")
    if cell_size < 1 or min_pixels < 1:
        raise ValueError("cell_size and min_pixels must be positive")

    with Image.open(image_path) as source:
        source = ImageOps.exif_transpose(source)
        rgba = source.convert("RGBA")
        white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        image = Image.alpha_composite(white, rgba).convert("L")
    source_sha256 = hashlib.sha256(image_path.read_bytes()).hexdigest()
    width, height = image.size
    pixels = image.load()
    bins: dict[tuple[int, int], list[int]] = {}
    foreground_count = 0

    for y in range(height):
        for x in range(width):
            value = pixels[x, y]
            selected = value <= threshold if polarity == "dark" else value >= threshold
            if not selected:
                continue
            foreground_count += 1
            key = (x // cell_size, y // cell_size)
            acc = bins.setdefault(key, [0, 0, 0])
            acc[0] += x
            acc[1] += y
            acc[2] += 1

    points = []
    for (gx, gy), (sum_x, sum_y, count) in sorted(bins.items(), key=lambda item: (item[0][1], item[0][0])):
        if count < min_pixels:
            continue
        x = sum_x / count
        y = sum_y / count
        points.append({
            "x": round(x, 4),
            "y": round(y, 4),
            "u": round(x / max(1, width - 1), 8),
            "v": round(y / max(1, height - 1), 8),
            "pixels": count,
            "grid": [gx, gy],
        })

    return {
        "schema": "ecc-image-pointcloud/v1",
        "source": image_path.name,
        "sourceSha256": source_sha256,
        "alphaComposite": "white",
        "width": width,
        "height": height,
        "threshold": threshold,
        "polarity": polarity,
        "cellSize": cell_size,
        "minPixels": min_pixels,
        "foregroundPixels": foreground_count,
        "pointCount": len(points),
        "points": points,
    }


def write_svg(data: dict, output: Path):
    width, height = data["width"], data["height"]
    radius = max(1.1, min(3.0, data["cellSize"] / 2))
    circles = "\n".join(
        f'<circle cx="{p["x"]}" cy="{p["y"]}" r="{radius}" />'
        for p in data["points"]
    )
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
        f'viewBox="0 0 {width} {height}">\n'
        '<rect width="100%" height="100%" fill="#fff"/>\n'
        '<g fill="#1463d6" opacity="0.82">\n'
        f'{circles}\n'
        '</g>\n</svg>\n'
    )
    output.write_text(svg, encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image", type=Path, help="input PNG/JPEG/TIFF/BMP")
    parser.add_argument("--json", type=Path, default=Path("pointcloud.json"))
    parser.add_argument("--svg", type=Path, default=Path("pointcloud.svg"))
    parser.add_argument("--threshold", type=int, default=128)
    parser.add_argument("--polarity", choices=("dark", "light"), default="dark")
    parser.add_argument("--cell-size", type=int, default=3,
                        help="pixel bin width; 1 keeps every foreground pixel")
    parser.add_argument("--min-pixels", type=int, default=1,
                        help="discard bins containing fewer foreground pixels")
    args = parser.parse_args()

    result = extract_points(args.image, args.threshold, args.polarity,
                            args.cell_size, args.min_pixels)
    args.json.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n",
                         encoding="utf-8")
    write_svg(result, args.svg)
    print(json.dumps({k: result[k] for k in (
        "source", "width", "height", "foregroundPixels", "pointCount",
        "threshold", "polarity", "cellSize"
    )}, ensure_ascii=False))


if __name__ == "__main__":
    main()
