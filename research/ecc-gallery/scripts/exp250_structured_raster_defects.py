#!/usr/bin/env python3
"""EXP-250: structured raster defects in synthetic maze images (stdlib only)."""
import json
from pathlib import Path

N, PITCH, RADIUS, TRIALS = 8, 9, 1, 120
DEFECT_COUNTS = [0, 1, 2, 4, 8]
WIDTH = HEIGHT = (N - 1) * PITCH + 2 * PITCH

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
    return [x for x in (v-N if r else -1, v+1 if c<N-1 else -1,
                        v+N if r<N-1 else -1, v-1 if c else -1) if x >= 0]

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
        seen.add(nxt); passages.add(edge(cur, nxt)); stack.append(nxt)
    return passages

def centers():
    return {v: (PITCH + (v % N) * PITCH, PITCH + (v // N) * PITCH)
            for v in range(N*N)}

def draw_line(image, x0, y0, x1, y1):
    if x0 == x1:
        for y in range(min(y0,y1), max(y0,y1)+1):
            for dx in range(-RADIUS, RADIUS+1):
                image[y][x0+dx] = 0
    else:
        for x in range(min(x0,x1), max(x0,x1)+1):
            for dy in range(-RADIUS, RADIUS+1):
                image[y0+dy][x] = 0

def render(passages):
    image = [[255 for _ in range(WIDTH)] for _ in range(HEIGHT)]
    cs = centers()
    for x, y in cs.values():
        for dy in range(-RADIUS,RADIUS+1):
            for dx in range(-RADIUS,RADIUS+1):
                image[y+dy][x+dx] = 0
    for a,b in passages:
        draw_line(image, *cs[a], *cs[b])
    return image

def patch(image, a, b, value):
    cs = centers()
    x = (cs[a][0] + cs[b][0]) // 2
    y = (cs[a][1] + cs[b][1]) // 2
    for dy in range(-RADIUS,RADIUS+1):
        for dx in range(-RADIUS,RADIUS+1):
            image[y+dy][x+dx] = value

def classify(image, a, b):
    cs = centers()
    x = (cs[a][0] + cs[b][0]) // 2
    y = (cs[a][1] + cs[b][1]) // 2
    dark = sum(image[y+dy][x+dx] < 128
               for dy in range(-RADIUS,RADIUS+1)
               for dx in range(-RADIUS,RADIUS+1))
    return dark >= 5

def bfs(start, goal, graph):
    queue, head, parent, expanded = [start], 0, {start: None}, 0
    while head < len(queue):
        cur = queue[head]; head += 1; expanded += 1
        if cur == goal:
            break
        for nxt in neighbors(cur):
            if edge(cur,nxt) in graph and nxt not in parent:
                parent[nxt] = cur; queue.append(nxt)
    if goal not in parent:
        return None, expanded
    path, cur = [], goal
    while cur is not None:
        path.append(cur); cur = parent[cur]
    return list(reversed(path)), expanded

def run_condition(kind, count):
    fp = fn = reached = valid = shortest = expanded = length = 0
    for trial in range(TRIALS):
        rand = rng32(0x250000 + trial*104729 + count*997 + (0 if kind=="corridor_occlusion" else 500000))
        truth = make_maze(rand)
        all_edges = [(a,b) for a in range(N*N) for b in neighbors(a) if b>a]
        start, goal = int(rand()*64), int(rand()*64)
        image = render(truth)
        if kind == "corridor_occlusion":
            targets = list(truth)
            rand_order = sorted(targets, key=lambda _: rand())
            for a,b in rand_order[:count]:
                patch(image,a,b,255)
        elif kind == "wall_gap":
            targets = [e for e in all_edges if e not in truth]
            rand_order = sorted(targets, key=lambda _: rand())
            for a,b in rand_order[:count]:
                patch(image,a,b,0)
        observed = {e for e in all_edges if classify(image,*e)}
        fp += len(observed-truth); fn += len(truth-observed)
        route, ex = bfs(start,goal,observed); expanded += ex
        if route is None:
            continue
        reached += 1; length += len(route)-1
        legal = all(edge(route[i-1],route[i]) in truth for i in range(1,len(route)))
        if legal:
            valid += 1
            true_route,_ = bfs(start,goal,truth)
            if true_route is not None and len(route)==len(true_route):
                shortest += 1
    return {
        "defect_count":count,"mazes":TRIALS,"false_open_edges":fp,
        "missed_passage_edges":fn,"mean_false_open_edges_per_maze":fp/TRIALS,
        "mean_missed_passages_per_maze":fn/TRIALS,"reachable":reached,
        "reach_rate":reached/TRIALS,"true_legal_routes":valid,
        "true_legal_route_rate":valid/TRIALS,"true_legal_and_shortest":shortest,
        "legal_shortest_rate":shortest/TRIALS,
        "mean_route_edges_when_reached":length/reached if reached else None,
        "mean_expanded_nodes":expanded/TRIALS
    }

def main():
    results = {kind:[run_condition(kind,n) for n in DEFECT_COUNTS]
               for kind in ("corridor_occlusion","wall_gap")}
    data = {
        "experiment":"EXP-250",
        "title":"Structured raster defects and synthetic maze topology",
        "scope":"Procedurally generated 8x8 perfect mazes only; no ECC coordinates, cryptographic sequence data, or real-world image claims.",
        "raster":{"width":WIDTH,"height":HEIGHT,"corridor_width_pixels":3,
                  "probe":"3x3 midpoint patch; at least 5 dark pixels means open"},
        "generator":{"nodes":64,"true_passages":63,"trials_per_condition":TRIALS,
                     "defect_counts":DEFECT_COUNTS,
                     "seed_scheme":"xorshift32 with deterministic condition-specific seeds"},
        "defects":{
            "corridor_occlusion":"Overwrite selected true passage midpoint probes with white 3x3 patches; creates missed passages.",
            "wall_gap":"Overwrite selected true wall midpoint probes with black 3x3 patches; creates false-open passages.",
            "count":"Number of distinct edge probes structurally overwritten per raster; no independent pixel noise."
        },
        "pipeline":["Generate perfect maze","Render grayscale raster","Inject structured edge-level raster defects",
                    "Classify every adjacent-cell edge from its 3x3 midpoint patch","Run BFS on inferred graph",
                    "Validate route edges against original maze"],
        "results":results,
        "interpretation":"These controlled defects isolate local corridor occlusion and wall-gap effects. They are not a model of arbitrary camera occlusion, perspective, lighting, or correlated natural-image noise. Reachability and true route legality are distinct outcomes."
    }
    out=Path(__file__).resolve().parents[1]/"data"/"exp-250-structured-raster-defects.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"output":str(out),"results":results},ensure_ascii=False,indent=2))

if __name__=="__main__":
    main()
