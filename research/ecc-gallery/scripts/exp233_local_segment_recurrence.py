#!/usr/bin/env python3
"""EXP-233: cross-window local segment recurrence with held-out evaluation."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-144-cycle-window-visualization.json").read_text())
D=int(src["field_prime"],16)-1
paths=[]
for cycle in src["cycles"]:
    u=[int(q["x"],16)/D for q in cycle["points"]]
    paths.append([(u[i],u[i+1]) for i in range(len(u)-1)])
L,F,STRIDE=10,5,3
segments=[]
for ci,path in enumerate(paths):
    for start in range(0,len(path)-L+1,STRIDE):
        segments.append({"cycle":ci,"start":start,"points":path[start:start+L]})
def fit(A,B,perm=None):
    Q=[B[i] for i in (perm if perm is not None else range(L))]
    ax=sum(q[0] for q in A[:F])/F; ay=sum(q[1] for q in A[:F])/F
    bx=sum(q[0] for q in Q[:F])/F; by=sum(q[1] for q in Q[:F])/F
    dot=cross=norm=0.0
    for (x0,y0),(u0,v0) in zip(A[:F],Q[:F]):
        x,y,u,v=x0-ax,y0-ay,u0-bx,v0-by
        dot+=x*u+y*v; cross+=x*v-y*u; norm+=x*x+y*y
    if norm<1e-30: return (float("inf"),float("inf"),0.0)
    theta=math.atan2(cross,dot); scale=math.hypot(dot,cross)/norm
    c,s=math.cos(theta),math.sin(theta); tr=te=0.0
    for i,((x0,y0),(u0,v0)) in enumerate(zip(A,Q)):
        x,y=x0-ax,y0-ay
        px,py=bx+scale*(c*x-s*y),by+scale*(s*x+c*y)
        e=(px-u0)**2+(py-v0)**2
        if i<F: tr+=e
        else: te+=e
    return math.sqrt(tr/F),math.sqrt(te/(L-F)),scale
def make_rng(seed):
    state=seed & 0xffffffff
    def draw():
        nonlocal state
        state ^= (state << 13) & 0xffffffff
        state ^= state >> 17
        state ^= (state << 5) & 0xffffffff
        state &= 0xffffffff
        return state / 4294967296.0
    return draw

anchors=[]
for a in segments:
    candidates=[b for b in segments if b["cycle"]!=a["cycle"]]
    best=best_shuffled=None; random_base=None
    rng=make_rng(233000+a["cycle"]*100000+a["start"]*97)
    for b in candidates:
        tr,te,scale=fit(a["points"],b["points"])
        if best is None or tr<best[0]: best=(tr,te,scale,b)
        perm=list(range(L))\n        for k in range(L-1,0,-1):\n            j=int(rng()*(k+1)); perm[k],perm[j]=perm[j],perm[k]
        str_,ste,sscale=fit(a["points"],b["points"],perm)
        if best_shuffled is None or str_<best_shuffled[0]:
            best_shuffled=(str_,ste,sscale,b)
        if random_base is None: random_base=(tr,te,scale,b)
    anchors.append({
        "source_cycle":a["cycle"]+1,"source_start":a["start"],
        "matched_cycle":best[3]["cycle"]+1,"matched_start":best[3]["start"],
        "train_rmse":best[0],"heldout_rmse":best[1],"scale":best[2],
        "shuffled_selected_train_rmse":best_shuffled[0],
        "shuffled_selected_heldout_rmse":best_shuffled[1],
        "random_candidate_heldout_rmse":random_base[1]})
def stats(key):
    v=sorted(row[key] for row in anchors)
    def q(t):
        z=(len(v)-1)*t; lo=math.floor(z); hi=math.ceil(z)
        return v[lo]*(hi-z)+v[hi]*(z-lo)
    return {"min":v[0],"p10":q(.1),"median":q(.5),"p90":q(.9),
            "max":v[-1],"mean":sum(v)/len(v)}
keys=["train_rmse","heldout_rmse","shuffled_selected_train_rmse",
      "shuffled_selected_heldout_rmse","random_candidate_heldout_rmse","scale"]
out={"schema":"ecc-exp233-local-segment-recurrence/v1","experiment":"EXP-233",
 "source_schema":src["schema"],"trajectory_definition":"P_i=(u_i,u_{i+1}), u_i=x_i/(p-1)",
 "scope":{"window_count":len(paths),"points_per_window":len(paths[0]),
 "segment_length":L,"segment_stride":STRIDE,"segments_per_window":len(segments)//len(paths),
 "anchor_count":len(segments),"candidate_count_per_anchor":len(segments)-len(segments)//len(paths),
 "fit_points":F,"heldout_points":L-F},
 "method":{"transform":"translation + rotation + uniform scale",
 "candidate_selection":"lowest Procrustes RMSE on first 5 points only",
 "evaluation":"remaining 5 points, not used for selection",
 "null":"independently deterministic-shuffled point order within each candidate segment; same candidate search procedure",
 "random_baseline":"first eligible cross-window candidate in deterministic enumeration"},
 "summary":{k:stats(k) for k in keys},"anchors":anchors}
path=ROOT/"data"/"exp-233-local-segment-recurrence.json"
path.write_text(json.dumps(out,indent=2)+"\\n")
print(json.dumps({"output":str(path),"summary":out["summary"],"anchors":len(anchors)},indent=2))
