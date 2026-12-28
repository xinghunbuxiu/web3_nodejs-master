import json, math
from pathlib import Path
N=64
PITCHES=[.005,.01,.015,.02,.025,.03,.04,.055]
def dist(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
def nearest_path(points):
    best=None
    for start in range(N):
        used=[False]*N; used[start]=True; route=[start]; length=0.0
        while len(route)<N:
            cur=route[-1]; candidate=-1; best_d=float("inf")
            for j in range(N):
                if not used[j]:
                    d=dist(points[cur],points[j])
                    if d<best_d:
                        best_d=d; candidate=j
            used[candidate]=True; route.append(candidate); length+=best_d
        if best is None or length<best["length"]:
            best={"route":route,"length":length}
    return best
def score(points):
    result=nearest_path(points)
    truth={tuple(sorted((i,i+1))) for i in range(N-1)}
    recovered=sum(tuple(sorted((result["route"][i],result["route"][i+1]))) in truth for i in range(N-1))
    return {"recovered_edges":recovered,"total_edges":N-1,"edge_recovery":recovered/(N-1),"path_length":result["length"]}
def spiral(pitch):
    pts=[]
    for i in range(N):
        t=6*math.pi*i/(N-1); r=.3+pitch*t
        pts.append((r*math.cos(t),r*math.sin(t)))
    return pts
def xorshift(seed):
    x=seed & 0xffffffff
    while True:
        x ^= (x << 13) & 0xffffffff
        x ^= x >> 17
        x ^= (x << 5) & 0xffffffff
        x &= 0xffffffff
        yield x/4294967296.0
def random_cloud(seed):
    g=xorshift(seed); pts=[]
    for _ in range(N):
        pts.append((next(g)*1.7-.85,next(g)*1.7-.85))
    return pts
spiral_results=[]
for pitch in PITCHES:
    spiral_results.append({"pitch":pitch,**score(spiral(pitch))})
controls=[score(random_cloud(i*7919)) for i in range(1,31)]
control={
 "distribution":"30 deterministic 64-point uniform clouds in [-0.85,0.85]^2",
 "runs":len(controls),
 "mean_recovered_edges":sum(x["recovered_edges"] for x in controls)/len(controls),
 "mean_edge_recovery":sum(x["edge_recovery"] for x in controls)/len(controls),
 "min_edge_recovery":min(x["edge_recovery"] for x in controls),
 "max_edge_recovery":max(x["edge_recovery"] for x in controls),
 "mean_path_length":sum(x["path_length"] for x in controls)/len(controls)
}
result={
 "schema":"ecc-exp246-synthetic-geometric-pathfinding/v1",
 "scope":"synthetic geometry only; no ECC orbit coordinates or cryptographic sequence data",
 "node_count":N,
 "algorithm":"For each of 64 possible start nodes, repeatedly append the nearest unvisited point; retain the shortest resulting Hamiltonian path. Original order is used only after search to score recovered undirected adjacent edges.",
 "synthetic_curve":"64 samples on a 3-turn Archimedean spiral r=0.3+pitch*t, t in [0,6π], varying pitch to control inter-turn spacing.",
 "spiral_results":spiral_results,
 "random_control":control,
 "limitations":["Nearest-neighbor Hamiltonian heuristic, not globally optimal path solver.","Synthetic curves are deliberately smooth and have no missing or duplicated points.","Random cloud control does not reproduce structured branching mazes.","This experiment does not test or infer any cryptographic point order."]
}
out=Path(__file__).resolve().parents[1]/"data"/"exp-246-synthetic-geometric-pathfinding.json"
out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\\n")
print("EXP-246 synthetic pathfinding reproduced")
for x in spiral_results: print("pitch={pitch:.3f} recovery={recovered_edges}/{total_edges} ({edge_recovery:.3f})".format(**x))
print("random mean edge recovery={:.4f}".format(control["mean_edge_recovery"]))
