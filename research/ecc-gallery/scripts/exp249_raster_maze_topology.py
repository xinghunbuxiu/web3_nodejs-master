#!/usr/bin/env python3
"""EXP-249: recover maze topology from synthetic raster images (stdlib only)."""
import json
from pathlib import Path

N, PITCH, RADIUS, TRIALS = 8, 9, 1, 120
NOISE_LEVELS = [0.0, 0.01, 0.03, 0.05, 0.10, 0.15]
WIDTH = (N - 1) * PITCH + 2 * PITCH
HEIGHT = WIDTH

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

def edge(a,b):
    return (min(a,b),max(a,b))

def make_maze(rand):
    seen, passages, stack = {0}, set(), [0]
    while stack:
        cur=stack[-1]
        options=[v for v in neighbors(cur) if v not in seen]
        if not options:
            stack.pop()
            continue
        nxt=options[int(rand()*len(options))]
        seen.add(nxt); passages.add(edge(cur,nxt)); stack.append(nxt)
    return passages

def draw_line(image, x0,y0,x1,y1):
    # Axis-aligned corridor with a 3-pixel width.
    if x0 == x1:
        for y in range(min(y0,y1),max(y0,y1)+1):
            for dx in range(-RADIUS,RADIUS+1):
                image[y][x0+dx]=0
    else:
        for x in range(min(x0,x1),max(x0,x1)+1):
            for dy in range(-RADIUS,RADIUS+1):
                image[y0+dy][x]=0

def render(passages):
    image=[[255 for _ in range(WIDTH)] for _ in range(HEIGHT)]
    centers={}
    for v in range(N*N):
        r,c=divmod(v,N); centers[v]=(PITCH+c*PITCH,PITCH+r*PITCH)
        x,y=centers[v]
        for dy in range(-RADIUS,RADIUS+1):
            for dx in range(-RADIUS,RADIUS+1):
                image[y+dy][x+dx]=0
    for a,b in passages:
        x0,y0=centers[a]; x1,y1=centers[b]
        draw_line(image,x0,y0,x1,y1)
    return image

def corrupt(image, rate, rand):
    out=[row[:] for row in image]
    flips=0
    for y in range(HEIGHT):
        for x in range(WIDTH):
            if rand() < rate:
                out[y][x]=255-out[y][x]
                flips+=1
    return out,flips

def classify_edge(image,a,b):
    ra,ca=divmod(a,N); rb,cb=divmod(b,N)
    x=(PITCH+ca*PITCH + PITCH+cb*PITCH)//2
    y=(PITCH+ra*PITCH + PITCH+rb*PITCH)//2
    dark=0; total=0
    for dy in range(-RADIUS,RADIUS+1):
        for dx in range(-RADIUS,RADIUS+1):
            dark += image[y+dy][x+dx] < 128
            total += 1
    return dark/total >= 0.5

def bfs(start,goal,passages):
    queue=[start]; head=0; parent={start:None}; expanded=0
    while head<len(queue):
        cur=queue[head]; head+=1; expanded+=1
        if cur==goal: break
        for nxt in neighbors(cur):
            if edge(cur,nxt) in passages and nxt not in parent:
                parent[nxt]=cur; queue.append(nxt)
    if goal not in parent: return None,expanded
    path=[]; cur=goal
    while cur is not None:
        path.append(cur); cur=parent[cur]
    return list(reversed(path)),expanded

def main():
    all_edges=[(a,b) for a in range(N*N) for b in neighbors(a) if b>a]
    rows=[]
    for noise in NOISE_LEVELS:
        pixel_flips=fp=fn=reached=valid=optimal=expanded=path_len=0
        for trial in range(TRIALS):
            rand=rng32(0x249000+trial*7919)
            truth=make_maze(rand)
            start,goal=int(rand()*64),int(rand()*64)
            clean=render(truth)
            noisy,flips=corrupt(clean,noise,rand)
            pixel_flips+=flips
            observed={e for e in all_edges if classify_edge(noisy,*e)}
            fp += len(observed-truth); fn += len(truth-observed)
            true_path,_=bfs(start,goal,truth)
            route,expanded_now=bfs(start,goal,observed)
            expanded+=expanded_now
            if route is None: continue
            reached+=1; path_len+=len(route)-1
            legal=all(edge(route[i-1],route[i]) in truth for i in range(1,len(route)))
            if legal:
                valid+=1
                if true_path is not None and len(route)==len(true_path): optimal+=1
        rows.append({
            "pixel_flip_probability":noise,"mazes":TRIALS,"mean_flipped_pixels":pixel_flips/TRIALS,
            "false_open_edges":fp,"missed_passage_edges":fn,
            "mean_false_open_edges_per_maze":fp/TRIALS,"mean_missed_passages_per_maze":fn/TRIALS,
            "reachable":reached,"reach_rate":reached/TRIALS,
            "true_legal_routes":valid,"true_legal_route_rate":valid/TRIALS,
            "true_legal_and_shortest":optimal,"legal_shortest_rate":optimal/TRIALS,
            "mean_route_edges_when_reached":path_len/reached if reached else None,
            "mean_expanded_nodes":expanded/TRIALS
        })
    result={
        "experiment":"EXP-249",
        "title":"Synthetic raster maze image to topology and navigation",
        "scope":"Only procedurally generated 8x8 mazes rendered to synthetic grayscale rasters; no ECC coordinates or cryptographic sequence data.",
        "raster":{"width":WIDTH,"height":HEIGHT,"background":255,"corridor_value":0,"corridor_width_pixels":3,
                  "cell_pitch_pixels":PITCH,"edge_probe":"3x3 patch centered between adjacent cell centers",
                  "classifier":"open edge when at least half of probe pixels are darker than 128"},
        "generator":{"grid":"8x8","nodes":64,"true_passages":63,"mazes_per_noise_level":TRIALS,
                     "pixel_flip_probabilities":NOISE_LEVELS,"seed_scheme":"xorshift32(seed=0x249000 + trial*7919)"},
        "pipeline":["Generate perfect maze topology","Render walls and passages to grayscale raster","Flip each raster pixel independently with configured probability","Classify each adjacent-cell edge from its 3x3 midpoint patch","Run BFS on inferred graph","Evaluate route edges against original topology"],
        "results":rows,
        "interpretation":"This experiment measures the complete synthetic raster-to-topology-to-route pipeline. Pixel noise is not the same as edge-label noise: the local patch classifier may absorb isolated flips, while correlated or structured image defects are not modeled here. Reachability and true route legality are reported separately."
    }
    out=Path(__file__).resolve().parents[1]/"data"/"exp-249-raster-maze-topology.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"output":str(out),"results":rows},ensure_ascii=False,indent=2))

if __name__=="__main__":
    main()
