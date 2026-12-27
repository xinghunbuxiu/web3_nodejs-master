#!/usr/bin/env python3
"""EXP-242: cross-cycle held-out fits of outer radial quantile models."""
import json, math, statistics
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-242-outer-radial-quantile-models.json").read_text())
normal=statistics.NormalDist()
def normalize_radii(points):
    n=len(points); mx=sum(x for x,y in points)/n; my=sum(y for x,y in points)/n
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/n; yy=sum(y*y for x,y in z)/n; xy=sum(x*y for x,y in z)/n
    phi=.5*math.atan2(2*xy,xx-yy); cp,sp=math.cos(phi),math.sin(phi); rms=math.sqrt(xx+yy)
    return [math.hypot((x*cp+y*sp)/rms,(-x*sp+y*cp)/rms) for x,y in z]
def quantile(values,t):
    s=sorted(values); h=(len(s)-1)*t; i=int(h); f=h-i
    return s[i]*(1-f)+s[min(i+1,len(s)-1)]*f
def fit_line(x,y):
    mx=sum(x)/len(x); my=sum(y)/len(y)
    slope=sum((a-mx)*(b-my) for a,b in zip(x,y))/sum((a-mx)**2 for a in x)
    return my-slope*mx,slope
def summarize(values):
    s=sorted(values); n=len(s)
    return {"mean":sum(values)/n,"median":(s[(n-1)//2]+s[n//2])/2}
def param_summary(values):
    m=sum(values)/len(values); sd=math.sqrt(sum((x-m)**2 for x in values)/len(values))
    return {"mean":m,"sd":sd,"cv":sd/abs(m),"min":min(values),"max":max(values)}
cycles=[normalize_radii([(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]]) for c in archive["cycles"]]
levels=[.60+i*.01 for i in range(36)]
results={name:{"rmse":[],"mae":[]} for name in ("weibull","lognormal","pooled_empirical")}
params={"weibull":{"scale":[],"shape":[]},"lognormal":{"mu":[],"sigma":[]}}
for held_index,held in enumerate(cycles):
    train=[r for i,c in enumerate(cycles) if i!=held_index for r in c]
    tq=[quantile(train,t) for t in levels]
    logq=[math.log(x) for x in tq]
    wa,wb=fit_line([math.log(-math.log(1-t)) for t in levels],logq)
    la,lb=fit_line([normal.inv_cdf(t) for t in levels],logq)
    scale=math.exp(wa); shape=1/wb
    params["weibull"]["scale"].append(scale); params["weibull"]["shape"].append(shape)
    params["lognormal"]["mu"].append(la); params["lognormal"]["sigma"].append(lb)
    for name in results:
        errors=[]
        for t in levels:
            if name=="weibull": pred=scale*(-math.log(1-t))**(1/shape)
            elif name=="lognormal": pred=math.exp(la+lb*normal.inv_cdf(t))
            else: pred=quantile(train,t)
            errors.append(pred-quantile(held,t))
        results[name]["rmse"].append(math.sqrt(sum(e*e for e in errors)/len(errors)))
        results[name]["mae"].append(sum(abs(e) for e in errors)/len(errors))
actual={name:{metric:summarize(vals) for metric,vals in values.items()} for name,values in results.items()}
for name in actual:
    for metric in actual[name]:
        for stat,value in actual[name][metric].items():
            want=expected["models"][name if name!="pooled_empirical" else "pooled_empirical"][metric][stat]
            assert abs(value-want)<2e-8,(name,metric,stat,value,want)
for family in params:
    for key,values in params[family].items():
        got=param_summary(values); want=expected["models"][family]["parameters"][key]
        for stat,value in got.items(): assert abs(value-want[stat])<2e-8,(family,key,stat,value,want[stat])
print("EXP-242 PASS: 32 cycle-level holdouts; Weibull, lognormal, and pooled empirical q60-q95 models reproduced.")
print(json.dumps(actual,sort_keys=True))
