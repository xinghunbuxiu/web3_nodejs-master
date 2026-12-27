#!/usr/bin/env python3
"""EXP-239: leave-one-cycle-out common point-cloud distribution validation."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-239-leave-one-cycle-out-density-template.json").read_text())

class XorShift32:
    def __init__(self,seed): self.x=seed & 0xffffffff
    def random(self):
        x=self.x
        x ^= (x << 13) & 0xffffffff
        x ^= x >> 17
        x ^= (x << 5) & 0xffffffff
        self.x=x & 0xffffffff
        return self.x/4294967296.0

def sample(points,n,rng):
    ids=list(range(len(points)))
    for i in range(len(ids)-1,0,-1):
        j=int(rng.random()*(i+1))
        ids[i],ids[j]=ids[j],ids[i]
    return [points[i] for i in ids[:n]]

def normalize(points):
    mx=sum(p[0] for p in points)/len(points)
    my=sum(p[1] for p in points)/len(points)
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/len(z)
    yy=sum(y*y for x,y in z)/len(z)
    xy=sum(x*y for x,y in z)/len(z)
    phi=.5*math.atan2(2*xy,xx-yy)
    cp,sp=math.cos(phi),math.sin(phi)
    rms=math.sqrt(xx+yy)
    return [((x*cp+y*sp)/rms,(-x*sp+y*cp)/rms) for x,y in z]

def energy(a,b):
    ab=sum(math.hypot(x-qx,y-qy) for x,y in a for qx,qy in b)
    aa=sum(math.hypot(x-qx,y-qy) for x,y in a for qx,qy in a)
    bb=sum(math.hypot(x-qx,y-qy) for x,y in b for qx,qy in b)
    return 2*ab/(len(a)*len(b))-aa/(len(a)*len(a))-bb/(len(b)*len(b))

def stats(values):
    s=sorted(values)
    return {"n":len(s),"median":s[len(s)//2],"mean":sum(s)/len(s),
            "p10":s[int(.1*(len(s)-1))],"p90":s[int(.9*(len(s)-1))]}

def run(kind,seed):
    if kind=="xy":
        raw=[[(float(p["X"]),float(p["Y"])) for p in c["points"]] for c in archive["cycles"]]
    else:
        raw=[[(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]] for c in archive["cycles"]]
    clouds=[normalize(p) for p in raw]
    all_values={"cross":[],"within":[],"uniform":[]}
    folds=[]
    rng=XorShift32(seed)
    for i in range(32):
        held=clouds[i]
        train=[p for j,c in enumerate(clouds) if j!=i for p in c]
        current={"cross":[],"within":[],"uniform":[]}
        for _ in range(50):
            test=sample(held,32,rng)
            template=sample(train,32,rng)
            w1=sample(held,32,rng)
            w2=sample(held,32,rng)
            uniform=[(rng.random()*2-1,rng.random()*2-1) for _ in range(32)]
            current["cross"].append(energy(test,template))
            current["within"].append(energy(w1,w2))
            current["uniform"].append(energy(test,uniform))
        for key in all_values:
            all_values[key].extend(current[key])
        folds.append({key:stats(value) for key,value in current.items()})
    summaries={key:stats(value) for key,value in all_values.items()}
    return {"all":summaries,"folds":folds,
            "cross_to_within_median_ratio":summaries["cross"]["median"]/summaries["within"]["median"],
            "cross_to_uniform_median_ratio":summaries["cross"]["median"]/summaries["uniform"]["median"],
            "folds_cross_median_below_uniform":sum(f["cross"]["median"]<f["uniform"]["median"] for f in folds),
            "folds_cross_median_above_within":sum(f["cross"]["median"]>f["within"]["median"] for f in folds)}

actual={"xy":run("xy",239001),"delay":run("delay",239002)}
for kind in ("xy","delay"):
    want=expected["results"][kind]
    got=actual[kind]
    for group in ("cross","within","uniform"):
        for stat in ("median","mean","p10","p90"):
            assert abs(got["all"][group][stat]-want[group][stat])<2e-12,(kind,group,stat,got["all"][group][stat],want[group][stat])
    assert abs(got["cross_to_within_median_ratio"]-want["cross_to_within_median_ratio"])<2e-12
    assert abs(got["cross_to_uniform_median_ratio"]-want["cross_to_uniform_median_ratio"])<2e-12
    assert got["folds_cross_median_below_uniform"]==want["folds_cross_median_below_uniform"]
    assert got["folds_cross_median_above_within"]==want["folds_cross_median_above_within"]
print("EXP-239 PASS: reproduced 32 leave-one-cycle-out folds, 1600 comparisons per condition for both point-cloud definitions.")
