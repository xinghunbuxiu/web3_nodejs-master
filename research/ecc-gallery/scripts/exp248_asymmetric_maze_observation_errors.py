#!/usr/bin/env python3
"""EXP-248: asymmetric maze edge-observation error audit (stdlib only)."""
import json
from pathlib import Path

N, TRIALS = 8, 120
RATES = [0.0, 0.01, 0.03, 0.05, 0.10]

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

def adjacent(v):
    r, c = divmod(v, N)
    return [x for x in (v-N if r else -1, v+1 if c < N-1 else -1,
                        v+N if r < N-1 else -1, v-1 if c else -1) if x >= 0]

def key(a, b):
    return (min(a, b), max(a, b))

ALL_EDGES = [(a, b) for a in range(N*N) for b in adjacent(a) if b > a]

def make_maze(rand):
    visited, passages, stack = {0}, set(), [0]
    while stack:
        cur = stack[-1]
        options = [v for v in adjacent(cur) if v not in visited]
        if not options:
            stack.pop()
            continue
        nxt = options[int(rand()*len(options))]
        visited.add(nxt)
        passages.add(key(cur, nxt))
        stack.append(nxt)
    return passages

def bfs(start, goal, passages):
    queue, head = [start], 0
    parent = {start: None}
    expanded = 0
    while head < len(queue):
        cur = queue[head]
        head += 1
        expanded += 1
        if cur == goal:
            break
        for nxt in adjacent(cur):
            e = key(cur, nxt)
            if e in passages and nxt not in parent:
                parent[nxt] = cur
                queue.append(nxt)
    if goal not in parent:
        return None, expanded
    path, cur = [], goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path)), expanded

def main():
    rows = []
    for fp in RATES:
        for fn in RATES:
            reached = legal = optimal = 0
            false_open = missed = 0
            expanded = path_edges = 0
            for trial in range(TRIALS):
                rand = rng32(0x248000 + trial*7919)
                truth = make_maze(rand)
                start, goal = int(rand()*64), int(rand()*64)
                observed = set()
                for e in ALL_EDGES:
                    if e in truth:
                        if rand() >= fn:
                            observed.add(e)
                        else:
                            missed += 1
                    elif rand() < fp:
                        observed.add(e)
                        false_open += 1
                true_path, _ = bfs(start, goal, truth)
                found, count = bfs(start, goal, observed)
                expanded += count
                if found is None:
                    continue
                reached += 1
                length = len(found)-1
                path_edges += length
                is_legal = all(key(found[i-1], found[i]) in truth for i in range(1, len(found)))
                if is_legal:
                    legal += 1
                    if true_path is not None and length == len(true_path)-1:
                        optimal += 1
            rows.append({
                "false_open_rate": fp, "missed_passage_rate": fn,
                "mazes": TRIALS, "reachable": reached, "reach_rate": reached/TRIALS,
                "true_legal_routes": legal, "true_legal_route_rate": legal/TRIALS,
                "true_legal_and_shortest": optimal, "legal_shortest_rate": optimal/TRIALS,
                "false_open_edges_total": false_open, "missed_passages_total": missed,
                "mean_path_edges_when_reached": path_edges/reached if reached else None,
                "mean_expanded_nodes": expanded/TRIALS
            })
    result = {
        "experiment": "EXP-248",
        "title": "Synthetic maze navigation: false-open vs missed-passage errors",
        "scope": "Synthetic 8x8 perfect mazes only; no ECC coordinates or cryptographic sequence data.",
        "generator": {"grid": "8x8", "nodes": 64, "true_passages": 63, "mazes_per_rate_pair": TRIALS,
                      "false_open_rates": RATES, "missed_passage_rates": RATES,
                      "seed_scheme": "xorshift32(seed=0x248000 + trial*7919); same maze seed per rate pair"},
        "definitions": {
            "false_open": "A true wall edge is observed as a traversable passage (false positive).",
            "missed_passage": "A true passage edge is observed as a wall (false negative).",
            "route_validity": "Every edge in the BFS route is checked against the original true maze."
        },
        "method": "For each of 25 asymmetric error-rate pairs, generate 120 mazes, independently corrupt true and wall edges, and run BFS on the observed graph. Report reachability separately from route legality.",
        "results": rows,
        "interpretation": "False-open edges can create illegal shortcuts; missed passages can disconnect the observed graph or force detours. These error types must be measured separately because symmetric aggregate accuracy hides their different navigation consequences."
    }
    out = Path(__file__).resolve().parents[1] / "data" / "exp-248-asymmetric-maze-observation-errors.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"output": str(out), "pairs": len(rows), "results": rows}, ensure_ascii=False))

if __name__ == "__main__":
    main()
