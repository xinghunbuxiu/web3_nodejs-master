#!/usr/bin/env python3
"""EXP258: Vietoris-Rips persistent homology on unordered public ECC point clouds."""
import json, math, random
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/"data/exp-237-coordinate-archive.json"
OUT=ROOT/"data/exp-258-persistent-homology.json"
SEED=258
RANDOM_TRIALS=200

def normalize(P):
    D=np.sqrt(((P[:,None,:]-P[None,:,:])**2).sum(axis=2))
    np.fill_diagonal(D,np.inf)
    nn=np.min(D,axis=1)
    scale=float(np.median(nn))
    if not math.isfinite(scale) or scale<=1e-12: scale=1.0
    return D/scale, scale

def vr_persistence(P):
    D,scale=normalize(P); n=len(P)
    edges=[]
    for i in range(n):
        for j in range(i+1,n):
            edges.append((float(D[i,j]),i,j))
    edges.sort(key=lambda z:(z[0],z[1],z[2]))
    edge_id={(i,j):k for k,(_,i,j) in enumerate(edges)}
    # Reduce edge boundaries over F2. Zero columns are H1 births.
    vertex_pivots={}
    h1_birth={}
    for k,(fil,i,j) in enumerate(edges):
        col=(1<<i)^(1<<j)
        while col:
            pivot=col.bit_length()-1
            if pivot in vertex_pivots: col ^= vertex_pivots[pivot]
            else:
                vertex_pivots[pivot]=col
                break
        if col==0: h1_birth[k]=fil
    # Each triangle enters at its longest edge; reduce its boundary over F2.
    triangles=[]
    for i in range(n):
        for j in range(i+1,n):
            ij=edge_id[(i,j)]
            for k in range(j+1,n):
                ik=edge_id[(i,k)]; jk=edge_id[(j,k)]
                f=max(edges[ij][0],edges[ik][0],edges[jk][0])
                triangles.append((f,ij,ik,jk))
    triangles.sort(key=lambda z:(z[0],z[1],z[2],z[3]))
    tri_pivots={}
    deaths={}
    for fil,e1,e2,e3 in triangles:
        col=(1<<e1)^(1<<e2)^(1<<e3)
        while col:
            pivot=col.bit_length()-1
            if pivot in tri_pivots: col ^= tri_pivots[pivot]
            else:
                tri_pivots[pivot]=col
                if pivot in h1_birth: deaths[pivot]=fil
                break
    intervals=[]
    for edge,birth in h1_birth.items():
        death=deaths.get(edge)
        if death is not None and death>birth+1e-10:
            intervals.append({"birth":birth,"death":death,"persistence":death-birth})
    intervals.sort(key=lambda x:x["persistence"],reverse=True)
    return {"h1_intervals":intervals,"h1_count":len(intervals),
      "top_persistence":[x["persistence"] for x in intervals[:10]],
      "total_persistence":float(sum(x["persistence"] for x in intervals)),
      "max_persistence":float(intervals[0]["persistence"]) if intervals else 0.0,
      "scale_median_nn":scale,"edge_count":len(edges),"triangle_count":len(triangles)}

def stats(values):
    a=sorted(float(x) for x in values)
    if not a:return {"count":0}
    n=len(a)
    return {"count":n,"mean":sum(a)/n,"median":a[n//2],
      "p05":a[int(.05*(n-1))],"p95":a[int(.95*(n-1))]}

def summarize(rows):
    return {"h1_count":stats([x["h1_count"] for x in rows]),
      "max_persistence":stats([x["max_persistence"] for x in rows]),
      "total_persistence":stats([x["total_persistence"] for x in rows]),
      "top1":stats([x["top_persistence"][0] if x["top_persistence"] else 0 for x in rows]),
      "top3_sum":stats([sum(x["top_persistence"][:3]) for x in rows])}

def main():
    raw=json.loads(SRC.read_text())
    cycles=[np.asarray([[float(p["X"]),float(p["Y"])] for p in c["points"]]) for c in raw["cycles"]]
    ecc=[vr_persistence(P) for P in cycles]
    rng=random.Random(SEED); controls=[]
    for _ in range(RANDOM_TRIALS):
        P=np.asarray([[rng.random(),rng.random()] for _ in range(64)],dtype=float)
        controls.append(vr_persistence(P))
    result={"experiment":"EXP258","title":"Vietoris-Rips persistent homology of unordered ECC point clouds",
      "curve":raw.get("curve"),"policy":"Only public unordered affine X/Y point sets; no step/order/delay/sequence fields are read.",
      "method":"Exact Vietoris-Rips filtration through 2-simplices over F2; H1 intervals; distances normalized by median nearest-neighbor distance.",
      "parameters":{"ecc_windows":len(cycles),"points_per_window":64,"random_trials":RANDOM_TRIALS,"seed":SEED,
        "distance_scale":"median nearest-neighbor distance per cloud","field":"F2"},
      "ecc_summary":summarize(ecc),"random_summary":summarize(controls),
      "ecc_per_window":[{"window":i+1,**x} for i,x in enumerate(ecc)],
      "random_per_cloud":[{"sample":i+1,**x} for i,x in enumerate(controls)]}
    OUT.write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps({"ecc_summary":result["ecc_summary"],"random_summary":result["random_summary"]},indent=2))
if __name__=="__main__":main()
