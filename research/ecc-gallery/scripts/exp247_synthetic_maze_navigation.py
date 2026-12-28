#!/usr/bin/env python3
"""EXP-247: reproducible synthetic maze navigation audit (stdlib only)."""
import json
from pathlib import Path

N, TRIALS = 8, 120
NOISE_LEVELS = [0.0, 0.01, 0.03, 0.05, 0.10]

def make_rng(seed):
    state = seed & 0xffffffff
    def draw():
        nonlocal state
        state ^= (state << 13) & 0xffffffff
        state ^= state >> 17
        state ^= (state << 5) & 0xffffffff
        state &= 0xffffffff
        return state / 4294967296
    return draw

def neighbors(node):
    r, c = divmod(node, N)
    return sorted(x for x in (node-N if r else -1, node+1 if c<N-1 else -1,
                              node+N if r<N-1 else -1, node-1 if c else -1) if x >= 0)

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

def search(start, goal, passages, astar=False):
    frontier, previous, distance, closed = [start], {start: None}, {start: 0}, set()
    expanded = 0
    while frontier:
        if astar:
            def priority(v):
                h = abs(v % N - goal % N) + abs(v // N - goal // N)
                return (distance[v] + h, h, v)
            current = min(frontier, key=priority)
            frontier.remove(current)
        else:
            current = frontier.pop(0)
        if current in closed:
            continue
        closed.add(current)
        expanded += 1
        if current == goal:
            break
        for nxt in neighbors(current):
            if edge(current, nxt) not in passages or nxt in closed:
                continue
            candidate = distance[current] + 1
            if nxt not in distance or candidate < distance[nxt]:
                distance[nxt] = candidate
                previous[nxt] = current
                if nxt not in frontier:
                    frontier.append(nxt)
    if goal not in previous:
        return None, expanded
    path, current = [], goal
    while current is not None:
        path.append(current)
        current = previous[current]
    return list(reversed(path)), expanded

def main():
    all_edges = [(a, b) for a in range(64) for b in neighbors(a) if b > a]
    rows = []
    for noise in NOISE_LEVELS:
        reached = valid = optimal = total_len = total_excess = expanded_b = 0
        astar_reached = astar_valid = astar_len = expanded_a = 0
        for trial in range(TRIALS):
            rand = make_rng(0x247000 + trial * 7919)
            truth = make_maze(rand)
            start, goal = int(rand()*64), int(rand()*64)
            observed = set(truth)
            for a, b in all_edges:
                if rand() < noise:
                    key = edge(a, b)
                    if key in observed:
                        observed.remove(key)
                    else:
                        observed.add(key)
            true_path, _ = search(start, goal, truth)
            bfs_path, bfs_expanded = search(start, goal, observed)
            astar_path, astar_expanded = search(start, goal, observed, True)
            expanded_b += bfs_expanded
            expanded_a += astar_expanded
            if bfs_path is not None:
                reached += 1
                length = len(bfs_path)-1
                total_len += length
                is_valid = all(edge(bfs_path[i-1], bfs_path[i]) in truth for i in range(1, len(bfs_path)))
                if is_valid:
                    valid += 1
                    if length == len(true_path)-1:
                        optimal += 1
                total_excess += length - (len(true_path)-1)
            if astar_path is not None:
                astar_reached += 1
                astar_len += len(astar_path)-1
                if all(edge(astar_path[i-1], astar_path[i]) in truth for i in range(1, len(astar_path))):
                    astar_valid += 1
        rows.append({
            "edge_observation_error_rate": noise, "mazes": TRIALS,
            "bfs_reachable": reached, "bfs_reach_rate": reached/TRIALS,
            "bfs_true_passage_valid": valid, "bfs_valid_rate": valid/TRIALS,
            "bfs_valid_and_true_optimal": optimal, "bfs_valid_optimal_rate": optimal/TRIALS,
            "bfs_mean_length_when_reached": total_len/reached if reached else None,
            "bfs_mean_excess_vs_true_shortest_when_reached": total_excess/reached if reached else None,
            "bfs_mean_expanded_nodes": expanded_b/TRIALS,
            "astar_reachable": astar_reached, "astar_true_passage_valid": astar_valid,
            "astar_mean_length_when_reached": astar_len/astar_reached if astar_reached else None,
            "astar_mean_expanded_nodes": expanded_a/TRIALS
        })
    result = {
        "experiment": "EXP-247",
        "title": "Synthetic maze navigation under edge-observation noise",
        "scope": "Synthetic 8x8 perfect mazes only; no ECC coordinates or cryptographic sequence data.",
        "generator": {"grid": "8x8", "nodes": 64, "passages": 63, "mazesPerNoiseLevel": TRIALS,
                      "noiseLevels": NOISE_LEVELS, "seedScheme": "xorshift32(seed=0x247000 + trial*7919)"},
        "methods": {"bfs": "Breadth-first search over observed open edges",
                    "astar": "A* with Manhattan heuristic, best-g relaxation and closed-set handling, over the same observed edges",
                    "evaluation": "Route edges are checked against the original maze; reachability and legality are reported separately."},
        "results": rows,
        "conclusion": "With exact passage observations, BFS and A* navigate the maze. Edge-observation errors can create false corridors or erase true passages; a route found in the observed graph is not necessarily legal in the true maze. Geometry alone is not a substitute for reliable wall/topology evidence."
    }
    out = Path(__file__).resolve().parents[1] / "data" / "exp-247-synthetic-maze-navigation.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"output": str(out), "results": rows}, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
