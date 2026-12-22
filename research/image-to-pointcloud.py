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


def zhang_suen_thinning(mask):
    """Return a one-pixel-wide approximation using Zhang-Suen thinning."""
    original_height = len(mask)
    original_width = len(mask[0]) if original_height else 0
    if original_height == 0 or original_width == 0:
        return []
    if any(len(row) != original_width for row in mask):
        raise ValueError("mask rows must have equal width")

    # Pad with background so strokes touching image edges can thin normally.
    pixels = [[False] * (original_width + 2)]
    pixels.extend([[False, *row, False] for row in mask])
    pixels.append([False] * (original_width + 2))
    height = original_height + 2
    width = original_width + 2
    while True:
        changed = False
        for phase in (0, 1):
            remove = []
            for y in range(1, height - 1):
                for x in range(1, width - 1):
                    if not pixels[y][x]:
                        continue
                    p2 = pixels[y - 1][x]
                    p3 = pixels[y - 1][x + 1]
                    p4 = pixels[y][x + 1]
                    p5 = pixels[y + 1][x + 1]
                    p6 = pixels[y + 1][x]
                    p7 = pixels[y + 1][x - 1]
                    p8 = pixels[y][x - 1]
                    p9 = pixels[y - 1][x - 1]
                    neighbors = (p2, p3, p4, p5, p6, p7, p8, p9)
                    count = sum(neighbors)
                    transitions = sum(
                        1 for i in range(8)
                        if not neighbors[i] and neighbors[(i + 1) % 8]
                    )
                    if not (2 <= count <= 6 and transitions == 1):
                        continue
                    if phase == 0:
                        condition = not (p2 and p4 and p6) and not (p4 and p6 and p8)
                    else:
                        condition = not (p2 and p4 and p8) and not (p2 and p6 and p8)
                    if condition:
                        remove.append((x, y))
            if remove:
                changed = True
                for x, y in remove:
                    pixels[y][x] = False
        if not changed:
            return [row[1:-1] for row in pixels[1:-1]]



def skeleton_topology(mask):
    """Summarize 8-connected components and local pixel degrees in a skeleton."""
    height = len(mask)
    width = len(mask[0]) if height else 0
    foreground = {(x, y) for y, row in enumerate(mask)
                  for x, value in enumerate(row) if value}
    unseen = set(foreground)
    components = 0
    while unseen:
        components += 1
        stack = [unseen.pop()]
        while stack:
            x, y = stack.pop()
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    neighbor = (x + dx, y + dy)
                    if neighbor in unseen:
                        unseen.remove(neighbor)
                        stack.append(neighbor)

    degree_counts = {"isolated": 0, "endpoints": 0, "regular": 0, "junctions": 0}
    for x, y in foreground:
        degree = sum(
            (x + dx, y + dy) in foreground
            for dy in (-1, 0, 1) for dx in (-1, 0, 1)
            if dx != 0 or dy != 0
        )
        if degree == 0:
            degree_counts["isolated"] += 1
        elif degree == 1:
            degree_counts["endpoints"] += 1
        elif degree == 2:
            degree_counts["regular"] += 1
        else:
            degree_counts["junctions"] += 1
    return {
        "connectivity": 8,
        "components": components,
        "skeletonPixels": len(foreground),
        **degree_counts,
    }



def component_audit(mask, near_distance=3.0):
    """Describe small/nearby components without modifying the source mask.

    Proximity uses component bounding boxes as a conservative diagnostic.
    Labels are review hints, never deletion or automatic-join instructions.
    """
    import math

    if near_distance < 0:
        raise ValueError("near_distance must be non-negative")
    width = len(mask[0]) if mask else 0
    if any(len(row) != width for row in mask):
        raise ValueError("mask rows must have equal width")

    foreground = {(x, y) for y, row in enumerate(mask)
                  for x, value in enumerate(row) if value}
    unseen = set(foreground)
    groups = []
    while unseen:
        seed = unseen.pop()
        stack = [seed]
        members = [seed]
        while stack:
            x, y = stack.pop()
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    point = (x + dx, y + dy)
                    if point in unseen:
                        unseen.remove(point)
                        members.append(point)
                        stack.append(point)
        xs = [point[0] for point in members]
        ys = [point[1] for point in members]
        groups.append({
            "pixels": len(members),
            "bounds": [min(xs), min(ys), max(xs), max(ys)],
            "centroid": [round(sum(xs) / len(xs), 4),
                         round(sum(ys) / len(ys), 4)],
        })

    def bbox_gap(a, b):
        ax1, ay1, ax2, ay2 = a["bounds"]
        bx1, by1, bx2, by2 = b["bounds"]
        dx = max(0, ax1 - bx2, bx1 - ax2)
        dy = max(0, ay1 - by2, by1 - ay2)
        return math.hypot(dx, dy)

    audit = []
    for index, group in enumerate(groups):
        distances = [
            (bbox_gap(group, other), other_index)
            for other_index, other in enumerate(groups)
            if other_index != index
        ]
        nearest = min(distances, default=(None, None))
        size = group["pixels"]
        reasons = []
        if size == 1:
            reasons.append("single_pixel_component")
        elif size <= 3:
            reasons.append("short_component")
        if nearest[0] is not None and nearest[0] <= near_distance:
            reasons.append("nearby_component_bbox")
        audit.append({
            "componentId": index,
            **group,
            "nearestOtherComponentId": nearest[1],
            "nearestOtherBoundsGap": (
                round(nearest[0], 4) if nearest[0] is not None else None
            ),
            "reviewReasons": reasons,
            "status": "review_candidate" if reasons else "unflagged",
        })

    return {
        "connectivity": 8,
        "nearDistancePixels": near_distance,
        "componentCount": len(audit),
        "foregroundPixels": len(foreground),
        "components": audit,
        "sourceMaskModified": False,
    }



def local_tangent_field(mask, radius=4.0, min_samples=3, isotropy_threshold=0.15):
    """Estimate an unoriented local tangent axis at each foreground pixel."""
    import math
    if radius <= 0:
        raise ValueError("radius must be positive")
    if min_samples < 2:
        raise ValueError("min_samples must be at least 2")
    if not 0 <= isotropy_threshold < 1:
        raise ValueError("isotropy_threshold must be in [0, 1)")
    width = len(mask[0]) if mask else 0
    if any(len(row) != width for row in mask):
        raise ValueError("mask rows must have equal width")
    foreground = [(x, y) for y, row in enumerate(mask)
                  for x, value in enumerate(row) if value]
    radius_sq = radius * radius
    # Spatial buckets keep neighborhood lookup local instead of O(N^2).
    buckets = {}
    for point in foreground:
        key = (int(point[0] // radius), int(point[1] // radius))
        buckets.setdefault(key, []).append(point)
    results = []
    for x, y in foreground:
        bx, by = int(x // radius), int(y // radius)
        nearby = (point
                  for cy in range(by - 1, by + 2)
                  for cx in range(bx - 1, bx + 2)
                  for point in buckets.get((cx, cy), ()))
        neighbors = [(nx, ny) for nx, ny in nearby
                     if (nx-x)**2 + (ny-y)**2 <= radius_sq]
        count = len(neighbors)
        if count < min_samples:
            results.append({"x": x, "y": y, "angleDegrees": None,
                            "neighborCount": count, "anisotropy": 0.0,
                            "status": "insufficient_support"})
            continue
        mx = sum(px for px, _ in neighbors) / count
        my = sum(py for _, py in neighbors) / count
        xx = sum((px-mx)**2 for px, _ in neighbors) / count
        yy = sum((py-my)**2 for _, py in neighbors) / count
        xy = sum((px-mx)*(py-my) for px, py in neighbors) / count
        trace = xx + yy
        if trace <= 1e-12:
            results.append({"x": x, "y": y, "angleDegrees": None,
                            "neighborCount": count, "anisotropy": 0.0,
                            "status": "isotropic"})
            continue
        disc = math.sqrt(max(0.0, (xx-yy)**2 + 4*xy**2))
        anisotropy = min(1.0, disc / trace)
        angle = (0.5 * math.degrees(math.atan2(2*xy, xx-yy))) % 180.0
        status = "isotropic" if anisotropy < isotropy_threshold else "oriented"
        results.append({"x": x, "y": y, "angleDegrees": round(angle, 4),
                        "neighborCount": count, "anisotropy": round(anisotropy, 6),
                        "status": status})
    return {
        "method": "local_pca_2d", "radiusPixels": radius,
        "minSamples": min_samples, "isotropyThreshold": isotropy_threshold,
        "coordinateConvention": "x-right_y-down",
        "angleConvention": "unoriented_axis_degrees_mod_180",
        "pointCount": len(results),
        "orientedCount": sum(p["status"] == "oriented" for p in results),
        "ambiguousCount": sum(p["status"] != "oriented" for p in results),
        "points": results, "sourceMaskModified": False,
    }



def local_orientation_distribution(mask, radius=4.0, bin_count=18,
                                   min_peak_ratio=0.25, min_peak_separation=30.0):
    """Measure local unoriented skeleton-edge directions without altering the mask.

    Diagonal 8-neighbor edges are suppressed when an orthogonal bridge pixel
    exists, preventing a cross center from manufacturing diagonal directions.
    Peak detection is a diagnostic histogram summary, not stroke tracing.
    """
    import math
    if radius <= 0:
        raise ValueError("radius must be positive")
    if bin_count < 4:
        raise ValueError("bin_count must be at least 4")
    if not 0 < min_peak_ratio <= 1:
        raise ValueError("min_peak_ratio must be in (0, 1]")
    if not 0 < min_peak_separation <= 90:
        raise ValueError("min_peak_separation must be in (0, 90]")
    width = len(mask[0]) if mask else 0
    if any(len(row) != width for row in mask):
        raise ValueError("mask rows must have equal width")
    foreground = {(x, y) for y, row in enumerate(mask)
                  for x, value in enumerate(row) if value}
    radius_sq = radius * radius
    bucket_size = radius
    edge_buckets = {}
    # Build each undirected local skeleton edge once.
    offsets = ((1, 0), (0, 1), (1, 1), (-1, 1))
    for x, y in foreground:
        for dx, dy in offsets:
            other = (x + dx, y + dy)
            if other not in foreground:
                continue
            if dx and dy and ((x + dx, y) in foreground or
                              (x, y + dy) in foreground):
                continue
            mx, my = x + dx / 2.0, y + dy / 2.0
            key = (int(mx // bucket_size), int(my // bucket_size))
            angle = math.degrees(math.atan2(dy, dx)) % 180.0
            edge_buckets.setdefault(key, []).append((mx, my, angle))

    bin_width = 180.0 / bin_count
    results = []
    for x, y in sorted(foreground, key=lambda p: (p[1], p[0])):
        bx, by = int(x // bucket_size), int(y // bucket_size)
        histogram = [0.0] * bin_count
        sample_count = 0
        for cy in range(by - 1, by + 2):
            for cx in range(bx - 1, bx + 2):
                for mx, my, angle in edge_buckets.get((cx, cy), ()):
                    if (mx-x)**2 + (my-y)**2 <= radius_sq:
                        histogram[min(bin_count - 1, int(angle / bin_width))] += 1.0
                        sample_count += 1
        total = sum(histogram)
        if total == 0:
            results.append({"x": x, "y": y, "sampleCount": 0,
                            "entropy": 0.0, "peakCount": 0,
                            "orientationPeaks": [], "status": "insufficient_edges"})
            continue
        smooth = [
            (histogram[(i-1) % bin_count] + 2*histogram[i] +
             histogram[(i+1) % bin_count]) / 4.0
            for i in range(bin_count)
        ]
        maximum = max(smooth)
        candidates = [
            i for i, value in enumerate(smooth)
            if value >= maximum * min_peak_ratio and
            value >= smooth[(i-1) % bin_count] and
            value >= smooth[(i+1) % bin_count]
        ]
        candidates.sort(key=lambda i: (-smooth[i], i))
        selected = []
        for index in candidates:
            angle = (index + 0.5) * bin_width
            if all(min(abs(angle - (other + 0.5) * bin_width),
                       180.0 - abs(angle - (other + 0.5) * bin_width))
                   >= min_peak_separation for other in selected):
                selected.append(index)
        peaks = [{
            "angleDegrees": round((i + 0.5) * bin_width, 3),
            "strength": round(smooth[i], 4),
            "relativeStrength": round(smooth[i] / maximum, 4),
        } for i in selected]
        probabilities = [value / total for value in histogram if value > 0]
        entropy = (-sum(p * math.log(p) for p in probabilities) /
                   math.log(bin_count)) if len(probabilities) > 1 else 0.0
        results.append({
            "x": x, "y": y, "sampleCount": sample_count,
            "entropy": round(entropy, 6), "peakCount": len(peaks),
            "orientationPeaks": peaks,
            "status": "multi_direction" if len(peaks) > 1 else "single_or_diffuse",
        })
    return {
        "method": "local_skeleton_edge_orientation_histogram",
        "radiusPixels": radius, "binCount": bin_count,
        "minPeakRatio": min_peak_ratio,
        "minPeakSeparationDegrees": min_peak_separation,
        "angleConvention": "unoriented_axis_degrees_mod_180",
        "pointCount": len(results), "points": results,
        "sourceMaskModified": False,
    }


def endpoint_connection_candidates(mask, max_gap_ratio=0.12, min_alignment=0.5):
    """Rank possible links between endpoints of distinct 8-connected components.

    Scores are geometric diagnostics only; candidates are not automatically joined.
    """
    import math

    if not 0 < max_gap_ratio <= 1:
        raise ValueError("max_gap_ratio must be in (0, 1]")
    if not -1 <= min_alignment <= 1:
        raise ValueError("min_alignment must be in [-1, 1]")

    height = len(mask)
    width = len(mask[0]) if height else 0
    if any(len(row) != width for row in mask):
        raise ValueError("mask rows must have equal width")
    diagonal = math.hypot(max(1, width - 1), max(1, height - 1))
    max_gap_pixels = max_gap_ratio * diagonal
    # Spatial hashing avoids comparing every endpoint against every other
    # endpoint on large, fragmented images. Each endpoint only inspects the
    # 3x3 neighborhood of buckets that can contain a valid partner.
    bucket_size = max(1.0, max_gap_pixels)
    foreground = {(x, y) for y, row in enumerate(mask)
                  for x, value in enumerate(row) if value}
    component_of = {}
    components = []
    unseen = set(foreground)
    while unseen:
        seed = unseen.pop()
        component_id = len(components)
        stack = [seed]
        members = [seed]
        component_of[seed] = component_id
        while stack:
            x, y = stack.pop()
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    neighbor = (x + dx, y + dy)
                    if neighbor in unseen:
                        unseen.remove(neighbor)
                        component_of[neighbor] = component_id
                        members.append(neighbor)
                        stack.append(neighbor)
        components.append(members)

    endpoints = []
    # Stable row-major endpoint order stabilizes ties between equal-score links.
    for x, y in sorted(foreground, key=lambda point: (point[1], point[0])):
        neighbors = [(x + dx, y + dy)
                     for dy in (-1, 0, 1) for dx in (-1, 0, 1)
                     if (dx != 0 or dy != 0) and (x + dx, y + dy) in foreground]
        if len(neighbors) == 1:
            nx, ny = neighbors[0]
            vx, vy = x - nx, y - ny
            norm = math.hypot(vx, vy)
            endpoints.append({
                "x": x, "y": y, "component": component_of[(x, y)],
                "outward": (vx / norm, vy / norm),
            })

    buckets = {}
    for index, endpoint in enumerate(endpoints):
        key = (int(endpoint["x"] // bucket_size),
               int(endpoint["y"] // bucket_size))
        buckets.setdefault(key, []).append(index)

    candidates = []
    for i, a in enumerate(endpoints):
        bx = int(a["x"] // bucket_size)
        by = int(a["y"] // bucket_size)
        nearby = (
            j
            for cy in range(by - 1, by + 2)
            for cx in range(bx - 1, bx + 2)
            for j in buckets.get((cx, cy), ())
            if j > i
        )
        for j in nearby:
            b = endpoints[j]
            if a["component"] == b["component"]:
                continue
            dx, dy = b["x"] - a["x"], b["y"] - a["y"]
            distance = math.hypot(dx, dy)
            distance_ratio = distance / diagonal
            if distance == 0 or distance > max_gap_pixels:
                continue
            ux, uy = dx / distance, dy / distance
            align_a = a["outward"][0] * ux + a["outward"][1] * uy
            align_b = -(b["outward"][0] * ux + b["outward"][1] * uy)
            alignment = min(align_a, align_b)
            if alignment < min_alignment:
                continue
            candidates.append({
                "a": [a["x"], a["y"]],
                "b": [b["x"], b["y"]],
                "componentA": a["component"],
                "componentB": b["component"],
                "distancePixels": round(distance, 4),
                "distanceRatio": round(distance_ratio, 8),
                "alignment": round(alignment, 6),
                "angleDegrees": round(math.degrees(math.acos(
                    max(-1.0, min(1.0, alignment)))), 3),
            })
    candidates.sort(key=lambda item: (
        item["distanceRatio"], -item["alignment"]
    ))
    return {
        "maxGapRatio": max_gap_ratio,
        "minAlignment": min_alignment,
        "endpointCount": len(endpoints),
        "candidateCount": len(candidates),
        "candidates": candidates[:100],
    }


def extract_points(image_path: Path, threshold: int = 128, polarity: str = "dark",
                   cell_size: int = 3, min_pixels: int = 1, representation: str = "centroids"):
    if not 0 <= threshold <= 255:
        raise ValueError("threshold must be in [0, 255]")
    if cell_size < 1 or min_pixels < 1:
        raise ValueError("cell_size and min_pixels must be positive")
    if polarity not in ("dark", "light"):
        raise ValueError("polarity must be dark or light")
    if representation not in ("pixels", "centroids", "skeleton"):
        raise ValueError("representation must be pixels, centroids, or skeleton")
    if representation != "centroids" and min_pixels != 1:
        raise ValueError("min_pixels is only applicable to centroids representation")

    with Image.open(image_path) as source:
        source = ImageOps.exif_transpose(source)
        rgba = source.convert("RGBA")
        alpha = rgba.getchannel("A")
        white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        image = Image.alpha_composite(white, rgba).convert("L")
        alpha_pixels = alpha.load()
    source_sha256 = hashlib.sha256(image_path.read_bytes()).hexdigest()
    width, height = image.size
    pixels = image.load()
    mask = []
    for y in range(height):
        row = []
        for x in range(width):
            value = pixels[x, y]
            visible = alpha_pixels[x, y] > 0
            row.append(visible and (value <= threshold if polarity == "dark" else value >= threshold))
        mask.append(row)
    foreground_count = sum(sum(row) for row in mask)
    topology = None
    endpoint_links = None
    tangent_field = None
    orientation_distribution = None
    if representation == "skeleton":
        mask = zhang_suen_thinning(mask)
        topology = skeleton_topology(mask)
        endpoint_links = endpoint_connection_candidates(mask)
        tangent_field = local_tangent_field(mask)
        orientation_distribution = local_orientation_distribution(mask)
    bin_size = 1 if representation in ("pixels", "skeleton") else cell_size
    bins: dict[tuple[int, int], list[int]] = {}

    for y in range(height):
        for x in range(width):
            if not mask[y][x]:
                continue
            key = (x // bin_size, y // bin_size)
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
        "representation": representation,
        "width": width,
        "height": height,
        "threshold": threshold,
        "polarity": polarity,
        "cellSize": bin_size,
        "minPixels": min_pixels,
        "foregroundPixels": foreground_count,
        "skeletonTopology": topology,
        "endpointConnectionCandidates": endpoint_links,
        "localTangentField": tangent_field,
        "localOrientationDistribution": orientation_distribution,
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
    parser.add_argument("--representation", choices=("pixels", "centroids", "skeleton"),
                        default="centroids", help="point representation before spatial binning")
    args = parser.parse_args()

    result = extract_points(args.image, args.threshold, args.polarity,
                            args.cell_size, args.min_pixels, args.representation)
    args.json.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n",
                         encoding="utf-8")
    write_svg(result, args.svg)
    print(json.dumps({k: result[k] for k in (
        "source", "width", "height", "foregroundPixels", "pointCount",
        "threshold", "polarity", "cellSize"
    )}, ensure_ascii=False))


if __name__ == "__main__":
    main()
