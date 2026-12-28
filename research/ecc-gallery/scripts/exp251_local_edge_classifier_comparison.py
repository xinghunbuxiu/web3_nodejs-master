#!/usr/bin/env python3
"""EXP-251: compare local raster edge classifiers on identical synthetic mazes."""
import copy, json
from pathlib import Path

N, PITCH, TRIALS = 8, 9, 120
RADIUS = 2
WIDTH = HEIGHT = (N - 1) * PITCH + 2 * PITCH
NOISE_LEVELS = [0.0, 0.01, 0.03, 0.05, 0.10]
DEFECT_COUNTS = [0, 1, 2, 4]
METHODS = ["center_pixel", "majority_3x3", "majority_5x5", "three_probe_consensus"]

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
    total=(2*r+1)**2
    return dark*2>=total

def classify(im,a,b,method):
    x,y=edge_mid(a,b)
    if method=="center_pixel": return im[y][x]<128
    if method=="majority_3x3": return patch_majority(im,x,y,1)
    if method=="majority_5x5": return patch_majority(im,x,y,2)
    dx=0 if a%N==b%N else (1 if b>a else -1)
    dy=(1 if b>a else -1) if dx==0 else 0
    votes=[patch_majority(im,x+dx*k,y+dy*k,1) for k in (-2,0,2)]
    return sum(votes)>=2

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
    if route is None: return {"reachable":0,"legal":0,"legal_shortest":0,"route_edges":None,
                              "false_open":len(observed-truth),"missed":len(truth-observed)}
    legal=all(edge(route[i-1],route[i]) in truth for i in range(1,len(route)))
    true_route=bfs(start,goal,truth)
    shortest=legal and true_route is not None and len(route)==len(true_route)
    return {"reachable":1,"legal":int(legal),"legal_shortest":int(shortest),
            "route_edges":len(route)-1,"false_open":len(observed-truth),
            "missed":len(truth-observed)}

def aggregate(samples):
    n=len(samples)
    reached=sum(x["reachable"] for x in samples)
    return {
        "mazes":n,"reach_rate":reached/n,
        "true_legal_route_rate":sum(x["legal"] for x in samples)/n,
        "true_legal_and_shortest_rate":sum(x["legal_shortest"] for x in samples)/n,
        "mean_false_open_edges":sum(x["false_open"] for x in samples)/n,
        "mean_missed_passage_edges":sum(x["missed"] for x in samples)/n,
        "mean_route_edges_when_reached":(sum(x["route_edges"] or 0 for x in samples)/reached) if reached else None
    }

def run_scenario(kind,level):
    records={m:[] for m in METHODS}
    for trial in range(TRIALS):
        seed=0x251000+trial*65537+int(level*10000)*31+({"pixel_noise":0,"corridor_occlusion":100000,"wall_gap":200000}[kind])
        rand=rng32(seed)
        truth=make_maze(rand)
        all_edges=[(a,b) for a in range(N*N) for b in neighbors(a) if b>a]
        start,goal=int(rand()*64),int(rand()*64)
        base=render(truth)
        if kind=="pixel_noise":
            image=copy.deepcopy(base)
            for y in range(HEIGHT):
                for x in range(WIDTH):
                    if rand()<level: image[y][x]=255-image[y][x]
        else:
            image=copy.deepcopy(base)
            targets=list(truth) if kind=="corridor_occlusion" else [e for e in all_edges if e not in truth]
            targets.sort(key=lambda _:rand())
            for a,b in targets[:int(level)]:
                overwrite_probe(image,a,b,255 if kind=="corridor_occlusion" else 0)
        for method in METHODS:
            records[method].append(evaluate(image,truth,start,goal,method))
    return {m:aggregate(v) for m,v in records.items()}

def main():
    scenarios={}
    for noise in NOISE_LEVELS:
        scenarios[f"pixel_noise_{noise:.2f}"]=run_scenario("pixel_noise",noise)
    for kind in ("corridor_occlusion","wall_gap"):
        for count in DEFECT_COUNTS:
            scenarios[f"{kind}_{count}"]=run_scenario(kind,count)
    data={
        "experiment":"EXP-251","title":"Local raster edge-classifier comparison",
        "scope":"Synthetic 8x8 perfect mazes only; no ECC data or cryptographic sequence inference.",
        "raster":{"size":[WIDTH,HEIGHT],"pitch":PITCH,"corridor_width_pixels":5,
                  "edge_probe_center":"midpoint between adjacent cell centers",
                  "structural_defect_patch":"3x3 pixels at edge midpoint"},
        "methods":{
            "center_pixel":"Single midpoint pixel threshold.",
            "majority_3x3":"At least half of a centered 3x3 patch is dark.",
            "majority_5x5":"At least half of a centered 5x5 patch is dark.",
            "three_probe_consensus":"Majority vote across three 3x3 patches centered at offsets -2, 0, +2 pixels along the candidate edge."
        },
        "design":{"trials_per_scenario":TRIALS,"pixel_noise_levels":NOISE_LEVELS,
                  "structured_defect_counts":DEFECT_COUNTS,
                  "scenarios":"Same generated maze, corrupted raster, start and goal are evaluated by all four methods; method comparison is paired."},
        "scenarios":scenarios,
        "interpretation":"A classifier can improve edge-level accuracy without guaranteeing a legal route. Compare false-open and missed-passage counts alongside reachability and true route legality. The three-probe method uses local spatial redundancy, not a global maze prior."
    }
    out=Path(__file__).resolve().parents[1]/"data"/"exp-251-local-edge-classifier-comparison.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"output":str(out),"scenario_count":len(scenarios)},ensure_ascii=False))

if __name__=="__main__": main()
