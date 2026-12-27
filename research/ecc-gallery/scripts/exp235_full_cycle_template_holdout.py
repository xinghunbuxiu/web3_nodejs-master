#!/usr/bin/env python3
"""EXP-235: leave-one-cycle-out test of step-aligned intrinsic geometry templates."""
import json, math
from pathlib import Path
from statistics import median
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-144-cycle-window-visualization.json").read_text())
D=int(src["field_prime"],16)-1
def describe(cycle):
    u=[int(q["x"],16)/D for q in cycle["points"]]
    path=[(u[i],u[i+1]) for i in range(len(u)-1)]
    edges=[(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]) for i in range(len(path)-1)]
    lengths=[math.hypot(*e) for e in edges]
    ratios=[math.log(lengths[i+1]/lengths[i]) for i in range(len(lengths)-1)]
    turns=[]
    for i in range(len(edges)-1):
        a,b=edges[i],edges[i+1]
        turns.append(math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]))
    return {"r":ratios,"t":turns}
cycles=[describe(c) for c in src["cycles"]]
R=T=61
def mean(a): return sum(a)/len(a)
def std(a):
    m=mean(a)
    return math.sqrt(mean([(x-m)**2 for x in a])) or 1.0
def scales(train):
    return std([x for c in train for x in c["r"]]), std([x for c in train for x in c["t"]])
def circular_mean(a):
    return math.atan2(mean([math.sin(x) for x in a]),mean([math.cos(x) for x in a]))
def make_template(train, offsets=None):
    ratios=[]; turns=[]
    for i in range(R):
        ratios.append(median([c["r"][(i+(offsets[j] if offsets else 0))%R] for j,c in enumerate(train)]))
        turns.append(circular_mean([c["t"][(i+(offsets[j] if offsets else 0))%T] for j,c in enumerate(train)]))
    return {"r":ratios,"t":turns}
def pooled_template(train):
    return {"r":[median([x for c in train for x in c["r"]])]*R,
            "t":[circular_mean([x for c in train for x in c["t"]])]*T}
def angle_delta(a,b): return math.atan2(math.sin(a-b),math.cos(a-b))
def score(c,template,sr,st,sign=1,start=0,end=61):
    n=end-start
    r=sum(((c["r"][i]-template["r"][i])/sr)**2 for i in range(start,end))/n
    t=sum((angle_delta(sign*c["t"][i],template["t"][i])/st)**2 for i in range(start,end))/n
    return {"combined":math.sqrt((r+t)/2),"ratio":math.sqrt(r),"turn":math.sqrt(t)}
def make_rng(seed):
    state=seed & 0xffffffff
    def draw():
        nonlocal state
        state ^= (state << 13) & 0xffffffff
        state ^= state >> 17
        state ^= (state << 5) & 0xffffffff
        state &= 0xffffffff
        return state/4294967296.0
    return draw
def stats(values):
    z=sorted(values); n=len(z)
    return {"median":median(z),"mean":mean(values),"min":z[0],"max":z[-1],
            "p10":z[int(.1*(n-1))],"p90":z[int(.9*(n-1))]}
folds=[]
for heldout in range(len(cycles)):
    train=[c for i,c in enumerate(cycles) if i!=heldout]
    sr,st=scales(train)
    template=make_template(train)
    early_direct=score(cycles[heldout],template,sr,st,1,0,30)
    early_reflected=score(cycles[heldout],template,sr,st,-1,0,30)
    sign=-1 if early_reflected["combined"]<early_direct["combined"] else 1
    folds.append({
      "heldout_cycle":heldout,"orientation":"direct" if sign==1 else "reflected",
      "early_direct":early_direct,"early_reflected":early_reflected,
      "aligned_direct":score(cycles[heldout],template,sr,st,1,30,61),
      "aligned_reflection_selected":score(cycles[heldout],template,sr,st,sign,30,61),
      "pooled_baseline":score(cycles[heldout],pooled_template(train),sr,st,1,30,61)})
null_replicates=[]
for rep in range(50):
    rand=make_rng(2350000+rep); fold_errors=[]
    for heldout in range(len(cycles)):
        train=[c for i,c in enumerate(cycles) if i!=heldout]
        sr,st=scales(train)
        offsets=[int(rand()*R) for _ in train]
        template=make_template(train,offsets)
        fold_errors.append(score(cycles[heldout],template,sr,st,1,30,61)["combined"])
    null_replicates.append(mean(fold_errors))
wins=sum(1 for f in folds if f["aligned_direct"]["combined"]<f["pooled_baseline"]["combined"])
result={
 "experiment":"EXP-235","source":"EXP-144","path_definition":"P_i=(u_i,u_{i+1}), u_i=x_i/(p-1)",
 "cycles":len(cycles),"points_per_cycle":63,"edge_count":62,"ratio_descriptor_count":R,"turn_descriptor_count":T,
 "folds":len(folds),"train_cycles_per_fold":31,
 "split":"select one global reflection sign using indices 0-29; evaluate blind indices 30-60",
 "template":"per-position median log edge-length ratio and per-position circular mean signed turn; fold-specific scales computed only on training cycles",
 "null_control":"50 replicates; independently circular-shift each training cycle's descriptor index sequence, then rebuild per-position templates",
 "results":{
   "step_aligned_direct":stats([f["aligned_direct"]["combined"] for f in folds]),
   "step_aligned_reflection_selected":stats([f["aligned_reflection_selected"]["combined"] for f in folds]),
   "pooled_position_independent_baseline":stats([f["pooled_baseline"]["combined"] for f in folds]),
   "random_phase_shift_null_mean":stats(null_replicates),
   "aligned_beats_pooled_count":wins,
   "orientation_selection":{"direct":sum(f["orientation"]=="direct" for f in folds),"reflected":sum(f["orientation"]=="reflected" for f in folds)}},
 "folds":folds,"null_replicates":null_replicates}
out=ROOT/"data"/"exp-235-full-cycle-template-holdout.json"
out.write_text(json.dumps(result,indent=2)+"\n")
print(json.dumps({"results":result["results"],"folds":len(folds),"null_replicates":len(null_replicates)},indent=2))
print(f"wrote {out}")
