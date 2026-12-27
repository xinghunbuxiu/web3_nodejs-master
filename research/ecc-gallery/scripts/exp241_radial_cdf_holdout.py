#!/usr/bin/env python3
"""EXP-241: equal-sample leave-one-cycle-out radial-CDF validation."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-241-radial-cdf-holdout.json").read_text())
class XorShift32:
    def __init__(self,seed): self.x=seed & 0xffffffff
    def random(self):
        x=self.x; x ^= (x << 13) & 0xffffffff; x ^= x >> 17; x ^= (x << 5) & 0xffffffff
        self.x=x & 0xffffffff
        return self.x/4294967296.0
def sample(values,n,rng):
    ids=list(range(len(values)))
    for i in range(len(ids)-1,0,-1):
        j=int(rng.random()*(i+1)); ids[i],ids[j]=ids[j],ids[i]
    return [values[i] for i in ids[:n]]
def normalize_radii(points):
    n=len(points); mx=sum(x for x,y in points)/n; my=sum(y for x,y in points)/n
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/n; yy=sum(y*y for x,y in z)/n; xy=sum(x*y for x,y in z)/n
    phi=.5*math.atan2(2*xy,xx-yy); cp,sp=math.cos(phi),math.sin(phi); rms=math.sqrt(xx+yy)
    return [math.hypot((x*cp+y*sp)/rms,(-x*sp+y*cp)/rms) for x,y in z]
def wasserstein1(a,b):
    a=sorted(a); b=sorted(b); i=j=ca=cb=0; prev=min(a[0],b[0]); area=0.0
    while i<len(a) or j<len(b):
        x=min(a[i] if i<len(a) else math.inf,b[j] if j<len(b) else math.inf)
        area+=abs(ca/len(a)-cb/len(b))*(x-prev)
        while i<len(a) and a[i]==x: i+=1; ca+=1
        while j<len(b) and b[j]==x: j+=1; cb+=1
        prev=x
    return area
def quantile(values,t):
    s=sorted(values); h=(len(s)-1)*t; i=int(h); f=h-i
    return s[i]*(1-f)+s[min(i+1,len(s)-1)]*f
def summary(values):
    s=sorted(values); n=len(s)
    return {"n":n,"mean":sum(values)/n,"median":(s[(n-1)//2]+s[n//2])/2,
            "p10":s[int(.1*(n-1))],"p90":s[int(.9*(n-1))]}
cycles=[normalize_radii([(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]]) for c in archive["cycles"]]
rng=XorShift32(expected["seed"]); cross=[]; within=[]; folds=[]; qerrors={f"q{int(t*100)}":[] for t in (.1,.25,.5,.75,.9)}
for i,held in enumerate(cycles):
    pool=[r for j,cycle in enumerate(cycles) if j!=i for r in cycle]; cvals=[]; wvals=[]
    for _ in range(50):
        cvals.append(wasserstein1(sample(held,31,rng),sample(pool,31,rng)))
        split=sample(held,63,rng); wvals.append(wasserstein1(split[:31],split[31:]))
    cross.extend(cvals); within.extend(wvals)
    folds.append({"cycle":i+1,"cross_median":summary(cvals)["median"],"within_median":summary(wvals)["median"]})
    for t in (.1,.25,.5,.75,.9): qerrors[f"q{int(t*100)}"].append(abs(quantile(held,t)-quantile(pool,t)))
actual={"cross":summary(cross),"within":summary(within),
 "cross_to_within_median_ratio":summary(cross)["median"]/summary(within)["median"],
 "folds_cross_median_below_within":sum(f["cross_median"]<f["within_median"] for f in folds),
 "folds":folds,"quantile_abs_error":{k:{"mean":sum(v)/len(v),"median":summary(v)["median"],"min":min(v),"max":max(v)} for k,v in qerrors.items()}}
want=expected["results"]["delay"]
for group in ("cross","within"):
 for key in ("mean","median","p10","p90"): assert abs(actual[group][key]-want[group][key])<2e-12,(group,key,actual[group][key],want[group][key])
assert abs(actual["cross_to_within_median_ratio"]-want["cross_to_within_median_ratio"])<2e-12
assert actual["folds_cross_median_below_within"]==want["folds_cross_median_below_within"]
for got,saved in zip(actual["folds"],want["folds"]):
 assert got["cycle"]==saved["cycle"] and abs(got["cross_median"]-saved["cross_median"])<2e-12 and abs(got["within_median"]-saved["within_median"])<2e-12
for key in qerrors:
 for stat in ("mean","median","min","max"): assert abs(actual["quantile_abs_error"][key][stat]-want["quantile_abs_error"][key][stat])<2e-12
print("EXP-241 PASS: 32 leave-one-cycle-out folds; 1,600 equal-size cross-cycle and 1,600 within-cycle W1 comparisons; quantile errors reproduced.")
