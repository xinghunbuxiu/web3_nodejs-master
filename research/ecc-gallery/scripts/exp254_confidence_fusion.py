#!/usr/bin/env python3
"""EXP-254: confidence fusion for synthetic raster-maze edge inference.

Synthetic maze imagery only. No ECC data, key material, or hidden sequence inference.
"""
import json
from pathlib import Path

N, PITCH, RADIUS, TRIALS = 8, 9, 2, 120
SIZE = (N - 1) * PITCH + 2 * PITCH
NOISE_LEVELS = [0.0, 0.01, 0.03, 0.05, 0.10]
DEFECT_COUNTS = [0, 1, 2, 4]
METHODS = ["majority_5x5", "hard_width_gate", "confidence_fusion"]


def rng32(seed):
    state = seed & 0xffffffff
    def draw():
        nonlocal state
        state ^= (state << 13) & 0xffffffff
        state ^= state >> 17
        state ^= (state << 5) & 0xffffffff
        state &= 0xffffffff
        return state / 4294967296
    return draw


def neighbors(v):
    r, c = divmod(v, N)
    return [x for x in (v-N if r else -1, v+1 if c < N-1 else -1,
                        v+N if r < N-1 else -1, v-1 if c else -1) if x >= 0]


def edge(a, b):
    return (min(a, b), max(a, b))


def make_maze(rand):
    seen, passages, stack = {0}, set(), [0]
    while stack:
        cur = stack[-1]
        options = [v for v in neighbors(cur) if v not in seen]
        if not options:
            stack.pop()
            continue
        nxt = options[int(rand() * len(options))]
        seen.add(nxt)
        passages.add(edge(cur, nxt))
        stack.append(nxt)
    return passages


def centers():
    return {v: (PITCH + (v % N) * PITCH, PITCH + (v // N) * PITCH) for v in range(N*N)}


def render(passages):
    im = [[255 for _ in range(SIZE)] for _ in range(SIZE)]
    cs = centers()
    for x, y in cs.values():
        for dy in range(-RADIUS, RADIUS+1):
            for dx in range(-RADIUS, RADIUS+1):
                im[y+dy][x+dx] = 0
    for a, b in passages:
        x0, y0 = cs[a]
        x1, y1 = cs[b]
        if x0 == x1:
            for y in range(min(y0, y1), max(y0, y1)+1):
                for dx in range(-RADIUS, RADIUS+1):
                    im[y][x0+dx] = 0
        else:
            for x in range(min(x0, x1), max(x0, x1)+1):
                for dy in range(-RADIUS, RADIUS+1):
                    im[y0+dy][x] = 0
    return im


def edge_mid(a, b):
    cs = centers()
    return ((cs[a][0]+cs[b][0])//2, (cs[a][1]+cs[b][1])//2)


def overwrite_probe(im, a, b, value):
    x, y = edge_mid(a, b)
    for dy in range(-1, 2):
        for dx in range(-1, 2):
            im[y+dy][x+dx] = value


def frac_dark(im, x, y, radius):
    total = (2*radius+1)**2
    dark = sum(im[y+dy][x+dx] < 128
               for dy in range(-radius, radius+1)
               for dx in range(-radius, radius+1))
    return dark / total


def features(im, a, b):
    x, y = edge_mid(a, b)
    patch = frac_dark(im, x, y, 2)
    if a % N == b % N:  # vertical edge; transverse direction is horizontal
        cross = sum(im[y][x+dx] < 128 for dx in range(-2, 3)) / 5
        # Sample the centerline just outside the 3x3 defect patch. A 3x3
        # window here would overlap the always-dark cell-center footprint.
        side = ((im[y-2][x] < 128) + (im[y+2][x] < 128)) / 2
    else:
        cross = sum(im[y+dy][x] < 128 for dy in range(-2, 3)) / 5
        side = ((im[y][x-2] < 128) + (im[y][x+2] < 128)) / 2
    # Fixed, predeclared weights. Side probes can bridge a centered occlusion,
    # while a small isolated wall gap has little longitudinal support.
    score = 0.25 * patch + 0.25 * cross + 0.50 * side
    return {"patch_dark_fraction": patch, "transverse_dark_fraction": cross,
            "longitudinal_side_support": side, "confidence": score}


def bfs(start, goal, graph):
    q, head, parent = [start], 0, {start: None}
    while head < len(q):
        cur = q[head]
        head += 1
        if cur == goal:
            break
        for nxt in neighbors(cur):
            if edge(cur, nxt) in graph and nxt not in parent:
                parent[nxt] = cur
                q.append(nxt)
    if goal not in parent:
        return None
    path, cur = [], goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path))


def classify(f, method):
    base = f["patch_dark_fraction"] >= 0.5
    if method == "majority_5x5":
        return base
    if method == "hard_width_gate":
        return base and f["transverse_dark_fraction"] >= 0.8
    return f["confidence"] >= 0.55


def evaluate(image, truth, start, goal, method):
    all_edges = [(a, b) for a in range(N*N) for b in neighbors(a) if b > a]
    observed, tp, fp, fn, tn, brier = set(), 0, 0, 0, 0, 0.0
    for e in all_edges:
        f = features(image, *e)
        pred = classify(f, method)
        actual = e in truth
        if pred:
            observed.add(e)
        if pred and actual: tp += 1
        elif pred and not actual: fp += 1
        elif not pred and actual: fn += 1
        else: tn += 1
        target = 1.0 if actual else 0.0
        brier += (f["confidence"] - target) ** 2
    route = bfs(start, goal, observed)
    reachable = int(route is not None)
    legal = int(route is not None and all(edge(route[i-1], route[i]) in truth
                                          for i in range(1, len(route))))
    true_route = bfs(start, goal, truth)
    shortest = int(bool(legal and true_route is not None and len(route) == len(true_route)))
    return {"tp": tp, "fp": fp, "fn": fn, "tn": tn, "brier_sum": brier,
            "reachable": reachable, "legal": legal, "legal_shortest": shortest}


def aggregate(rows):
    n = len(rows)
    total_edges = n * (2*N*(N-1))
    tp = sum(r["tp"] for r in rows)
    fp = sum(r["fp"] for r in rows)
    fn = sum(r["fn"] for r in rows)
    tn = sum(r["tn"] for r in rows)
    precision = tp / (tp+fp) if tp+fp else 0.0
    recall = tp / (tp+fn) if tp+fn else 0.0
    return {
        "mazes": n, "edge_precision": precision, "edge_recall": recall,
        "edge_f1": 2*precision*recall/(precision+recall) if precision+recall else 0.0,
        "edge_accuracy": (tp+tn)/total_edges,
        "mean_brier_score": sum(r["brier_sum"] for r in rows)/total_edges,
        "reach_rate": sum(r["reachable"] for r in rows)/n,
        "true_legal_route_rate": sum(r["legal"] for r in rows)/n,
        "true_legal_and_shortest_rate": sum(r["legal_shortest"] for r in rows)/n,
        "mean_false_open_edges": fp/n,
        "mean_missed_passage_edges": fn/n,
    }


def run_scenario(kind, level):
    rows = {m: [] for m in METHODS}
    for trial in range(TRIALS):
        seed = 0x254000 + trial*65537 + int(level*10000)*37 + {
            "pixel_noise": 0, "corridor_occlusion": 100000, "wall_gap": 200000
        }[kind]
        rand = rng32(seed)
        truth = make_maze(rand)
        all_edges = [(a, b) for a in range(N*N) for b in neighbors(a) if b > a]
        start, goal = int(rand()*64), int(rand()*64)
        image = render(truth)
        if kind == "pixel_noise":
            for yy in range(SIZE):
                for xx in range(SIZE):
                    if rand() < level:
                        image[yy][xx] = 255 - image[yy][xx]
        else:
            targets = list(truth) if kind == "corridor_occlusion" else [e for e in all_edges if e not in truth]
            targets.sort(key=lambda _: rand())
            for a, b in targets[:int(level)]:
                overwrite_probe(image, a, b, 255 if kind == "corridor_occlusion" else 0)
        for method in METHODS:
            rows[method].append(evaluate(image, truth, start, goal, method))
    return {m: aggregate(v) for m, v in rows.items()}


def main():
    scenarios = {}
    for noise in [0.0, 0.01, 0.03, 0.05, 0.10]:
        scenarios[f"pixel_noise_{noise:.2f}"] = run_scenario("pixel_noise", noise)
    for kind in ("corridor_occlusion", "wall_gap"):
        for count in DEFECT_COUNTS:
            scenarios[f"{kind}_{count}"] = run_scenario(kind, count)
    result = {
        "experiment": "EXP-254",
        "title": "Confidence fusion for raster-maze edge inference",
        "scope": "Synthetic 8x8 perfect mazes only; no ECC data or cryptographic sequence inference.",
        "design": {
            "trials_per_scenario": TRIALS, "scenario_count": len(scenarios),
            "methods": METHODS, "total_raster_images": TRIALS*len(scenarios),
            "features": ["5x5 dark-pixel fraction", "perpendicular 5px cross-section dark fraction",
                         "two longitudinal centerline pixels at offsets +/-2"],
            "fusion_score": "0.25*patch_fraction + 0.25*transverse_fraction + 0.50*mean_dark_fraction_of_two_centerline_samples_at_offsets_plus_minus_2",
            "fusion_threshold": 0.55,
            "hard_width_threshold": 0.80,
            "thresholds_predeclared": True,
            "paired_inputs": "All three classifiers receive the exact same raster image and start/goal per trial.",
        },
        "scenarios": scenarios,
    }
    out = Path(__file__).resolve().parents[1] / "data" / "exp-254-confidence-fusion.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"output": str(out), "scenario_count": len(scenarios),
                      "raster_images": TRIALS*len(scenarios), "methods": METHODS}))


if __name__ == "__main__":
    main()
