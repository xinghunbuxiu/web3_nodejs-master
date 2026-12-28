#!/usr/bin/env python3
"""EXP-252: test longitudinal continuity probes against false-open wall gaps."""
import copy, json
from pathlib import Path

N, PITCH, TRIALS = 8, 9, 120
RADIUS = 2
WIDTH = HEIGHT = (N - 1) * PITCH + 2 * PITCH
NOISE_LEVELS = [0.0, 0.01, 0.03, 0.05, 0.10]
DEFECT_COUNTS = [0, 1, 2, 4]
METHODS = ["majority_5x5", "continuity_gate"]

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
    r,c=divmod(v,N)
    return [x for x in (v-N if r else -1,v+1 if c<N-1 else -1,
                        v+N if r<N-1 else -1,v-1 if c else -1) if x>=0]

def edge(a,b): return (min(a,b),max(a,b))

def make_maze(rand):
    seen, passages, stack={0},set(),[0]
    while stack:
        cur=stack[-1]
        options=[v for v in neighbors(cur) if v not in seen]
        if not options: stack.pop(); continue
        nxt=options[int(rand()*len(options))]
        seen.add(nxt); passages.add(edge(cur,nxt)); stack.append(nxt)
    return passages

def centers():
    return {v:(PITCH+(v%N)*PITCH,PITCH+(v//N)*PITCH) for v in range(N*N)}

def render(passages):
    im=[[255 for _ in range(WIDTH)] for _ in range(HEIGHT)]
    cs=centers()
    for x,y in cs.values():
        for dy in range(-RADIUS,RADIUS+1):
            for dx in range(-RADIUS,RADIUS+1): im[y+dy][x+dx]=0
    for a,b in passages:
        x0,y0=cs[a]; x1,y1=cs[b]
        if x0==x1:
            for y in range(min(y0,y1),max(y0,y1)+1):
                for dx in range(-RADIUS,RADIUS+1): im[y][x0+dx]=0
        else:
            for x in range(min(x0,x1),max(x0,x1)+1):
                for dy in range(-RADIUS,RADIUS+1): im[y0+dy][x]=0
    return im

def edge_mid(a,b):
    cs=centers()
    return ((cs[a][0]+cs[b][0])//2,(cs[a][1]+cs[b][1])//2)

def overwrite_probe(im,a,b,value):
    x,y=edge_mid(a,b)
    for dy in range(-1,2):
        for dx in range(-1,2): im[y+dy][x+dx]=value

def patch_majority(im,x,y,r):
    dark=sum(im[y+dy][x+dx]<128
             for dy in range(-r,r+1) for dx in range(-r,r+1))
    return dark*2 >= (2*r+1)**2

def classify(im,a,b,method):
    x,y=edge_mid(a,b)
    if method=="majority_5x5":
        return patch_majority(im,x,y,2)
    # Require the central 5x5 evidence AND continuity at two offset
    # cross-sections, three pixels wide, outside a 3x3 midpoint defect.
    if a % N == b % N:
        dx,dy=0,1
    else:
        dx,dy=1,0
    return (patch_majority(im,x,y,2)
            and patch_majority(im,x-3*dx,y-3*dy,1)
            and patch_majority(im,x+3*dx,y+3*dy,1))

def bfs(start,goal,graph):
    q,head,parent=[start],0,{start:None}
    while head<len(q):
        cur=q[head]; head+=1
        if cur==goal: break
        for nxt in neighbors(cur):
            if edge(cur,nxt) in graph and nxt not in parent:
                parent[nxt]=cur; q.append(nxt)
    if goal not in parent: return None
    path=[]; cur=goal
    while cur is not None: path.append(cur); cur=parent[cur]
    return list(reversed(path))

def evaluate(image,truth,start,goal,method):
    all_edges=[(a,b) for a in range(N*N) for b in neighbors(a) if b>a]
    observed={e for e in all_edges if classify(image,*e,method)}
    route=bfs(start,goal,observed)
    common={"false_open":len(observed-truth),"missed":len(truth-observed)}
    if route is None:
        return {**common,"reachable":0,"legal":0,"legal_shortest":0,"route_edges":None}
    legal=all(edge(route[i-1],route[i]) in truth for i in range(1,len(route)))
    true_route=bfs(start,goal,truth)
    shortest=legal and true_route is not None and len(route)==len(true_route)
    return {**common,"reachable":1,"legal":int(legal),"legal_shortest":int(shortest),
            "route_edges":len(route)-1}

def aggregate(rows):
    n=len(rows); reached=sum(x["reachable"] for x in rows)
    return {"mazes":n,"reach_rate":reached/n,
            "true_legal_route_rate":sum(x["legal"] for x in rows)/n,
            "true_legal_and_shortest_rate":sum(x["legal_shortest"] for x in rows)/n,
            "mean_false_open_edges":sum(x["false_open"] for x in rows)/n,
            "mean_missed_passage_edges":sum(x["missed"] for x in rows)/n}

def run_scenario(kind,level):
    rows={m:[] for m in METHODS}
    for trial in range(TRIALS):
        seed=0x252000+trial*65537+int(level*10000)*37+{"pixel_noise":0,"corridor_occlusion":100000,"wall_gap":200000}[kind]
        rand=rng32(seed); truth=make_maze(rand)
        all_edges=[(a,b) for a in range(N*N) for b in neighbors(a) if b>a]
        start,goal=int(rand()*64),int(rand()*64)
        image=render(truth)
        if kind=="pixel_noise":
            for yy in range(HEIGHT):
                for xx in range(WIDTH):
                    if rand()<level: image[yy][xx]=255-image[yy][xx]
        else:
            targets=list(truth) if kind=="corridor_occlusion" else [e for e in all_edges if e not in truth]
            targets.sort(key=lambda _:rand())
            for a,b in targets[:int(level)]:
                overwrite_probe(image,a,b,255 if kind=="corridor_occlusion" else 0)
        for method in METHODS:
            rows[method].append(evaluate(image,truth,start,goal,method))
    return {m:aggregate(v) for m,v in rows.items()}

def main():
    scenarios={}
    for noise in NOISE_LEVELS:
        scenarios[f"pixel_noise_{noise:.2f}"]=run_scenario("pixel_noise",noise)
    for kind in ("corridor_occlusion","wall_gap"):
        for count in DEFECT_COUNTS:
            scenarios[f"{kind}_{count}"]=run_scenario(kind,count)
    result={"experiment":"EXP-252","title":"Longitudinal continuity gate for raster edge classification",
            "scope":"Synthetic 8x8 perfect mazes only; no ECC data or cryptographic sequence inference.",
            "design":{"trials_per_scenario":TRIALS,"methods":METHODS,"pixel_noise_levels":NOISE_LEVELS,
                      "structured_defect_counts":DEFECT_COUNTS,
                      "continuity_rule":"5x5 midpoint majority AND 3x3 majority at both +/-3-pixel longitudinal offsets."},
            "scenarios":scenarios,
            "interpretation":"Tests whether continuity evidence outside a midpoint defect can reject a wall gap without sacrificing pixel-noise and corridor-occlusion robustness."}
    out=Path(__file__).resolve().parents[1]/"data"/"exp-252-longitudinal-continuity-gate.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"output":str(out),"scenario_count":len(scenarios),"methods":METHODS}))
if __name__=="__main__": main()
