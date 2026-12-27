#!/usr/bin/env python3
"""EXP-236: compare joint intrinsic descriptor distributions across cycles."""
import json, math
from pathlib import Path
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
    return list(zip(ratios,turns))
raw=[describe(c) for c in src["cycles"]]
def mean(a): return sum(a)/len(a)
def std(a):
    m=mean(a)
    return math.sqrt(mean([(x-m)**2 for x in a])) or 1.0
def median(a):
    z=sorted(a); n=len(z)
    return z[n//2] if n%2 else (z[n//2-1]+z[n//2])/2
ratio_std=std([x[0] for c in raw for x in c])
turn_std=std([x[1] for c in raw for x in c])
cycles=[[(r/ratio_std,t/turn_std) for r,t in c] for c in raw]
def energy(a,b):
    cross=sum(math.hypot(x[0]-y[0],x[1]-y[1]) for x in a for y in b)/(len(a)*len(b))
    aa=sum(math.hypot(x[0]-y[0],x[1]-y[1]) for x in a for y in a)/(len(a)*len(a))
    bb=sum(math.hypot(x[0]-y[0],x[1]-y[1]) for x in b for y in b)/(len(b)*len(b))
    return 2*cross-aa-bb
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
def split_sample(c,rand):
    idx=list(range(61))
    for i in range(60,0,-1):
        j=int(rand()*(i+1))
        idx[i],idx[j]=idx[j],idx[i]
    return [c[i] for i in idx[:30]],[c[i] for i in idx[30:]]
within=[]; between=[]
for ci,c in enumerate(cycles):
    for rep in range(50):
        a,b=split_sample(c,make_rng(2360000+ci*1000+rep))
        within.append({"cycle":ci,"rep":rep,"energy":energy(a,b)})
for i in range(32):
    for j in range(i+1,32):
        for rep in range(5):
            rand=make_rng(236100000+i*10000+j*100+rep)
            a,_=split_sample(cycles[i],rand)
            b,_=split_sample(cycles[j],rand)
            between.append({"cycle_a":i,"cycle_b":j,"rep":rep,"energy":energy(a,b)})
def stats(values):
    z=sorted(values)
    return {"median":median(z),"mean":mean(values),"p10":z[int(.1*(len(z)-1))],
            "p90":z[int(.9*(len(z)-1))],"min":z[0],"max":z[-1]}
summaries=[]
for i,c in enumerate(cycles):
    r=[x[0] for x in c]; t=[x[1] for x in c]
    mr,mt=mean(r),mean(t); sr,st=std(r),std(t)
    corr=mean([(r[j]-mr)*(t[j]-mt) for j in range(61)])/(sr*st)
    summaries.append({"cycle":i,"ratio_mean":mr,"ratio_std":sr,"turn_mean":mt,"turn_std":st,"ratio_turn_correlation":corr})
be=[x["energy"] for x in between]; wi=[x["energy"] for x in within]
result={
 "experiment":"EXP-236","source":"EXP-144","path_definition":"P_i=(u_i,u_{i+1}), u_i=x_i/(p-1)",
 "cycles":32,"descriptors_per_cycle":61,
 "descriptor_pair":"(log adjacent edge-length ratio, signed turning angle)",
 "normalization":{"ratio_std":ratio_std,"turn_std":turn_std},
 "metric":"biased two-sample energy distance in 2D standardized descriptor space; diagonal terms included",
 "sample_size_matching":"each comparison uses samples of size 30 and 31",
 "between_cycle_pairs":len(between),"within_cycle_random_splits":len(within),
 "within_splits_per_cycle":50,"between_replicates_per_cycle_pair":5,
 "results":{"between_cycle_energy":stats(be),"within_cycle_split_energy":stats(wi),
 "between_to_within_median_ratio":median(be)/median(wi),
 "between_to_within_mean_ratio":mean(be)/mean(wi)},
 "cycle_summaries":summaries,"between_cycle":between,"within_cycle_splits":within}
out=ROOT/"data"/"exp-236-descriptor-distribution-consistency.json"
out.write_text(json.dumps(result,indent=2)+"\n")
print(json.dumps({"results":result["results"],"between_pairs":len(between),"within_splits":len(within)},indent=2))
print(f"wrote {out}")
