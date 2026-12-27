#!/usr/bin/env python3
"""EXP-243: nested leave-one-cycle-out correction of Weibull radial residuals."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-243-weibull-residual-structure.json").read_text())
levels=[.60+i*.01 for i in range(36)]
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
def fit_weibull(arrays):
    pooled=[v for a in arrays for v in a]
    q=[quantile(pooled,t) for t in levels]
    a,b=fit_line([math.log(-math.log(1-t)) for t in levels],[math.log(v) for v in q])
    scale,shape=math.exp(a),1/b
    return [scale*(-math.log(1-t))**(1/shape) for t in levels],q,scale,shape
def metrics(pred,observed):
    e=[a-b for a,b in zip(pred,observed)]
    return {"rmse":math.sqrt(sum(x*x for x in e)/len(e)),"mae":sum(abs(x) for x in e)/len(e)}
cycles=[normalize_radii([(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]]) for c in archive["cycles"]]
folds=[]
for held_index,held in enumerate(cycles):
    train=[c for i,c in enumerate(cycles) if i!=held_index]
    pred,emp,scale,shape=fit_weibull(train)
    correction=[0.0]*len(levels)
    for inner_index,inner_held in enumerate(train):
        inner_train=[c for i,c in enumerate(train) if i!=inner_index]
        inner_pred,_,_,_=fit_weibull(inner_train)
        obs=[quantile(inner_held,t) for t in levels]
        for k in range(len(levels)): correction[k]+=inner_pred[k]-obs[k]
    correction=[v/len(train) for v in correction]
    observed=[quantile(held,t) for t in levels]
    corrected=[pred[k]-correction[k] for k in range(len(levels))]
    folds.append({"held_cycle_index":held_index,"weibull":metrics(pred,observed),
      "nested_corrected":metrics(corrected,observed),"pooled_empirical":metrics(emp,observed),
      "residual":[pred[k]-observed[k] for k in range(len(levels))],
      "inner_mean_residual":correction,"scale":scale,"shape":shape})
def summary(values):
    s=sorted(values); n=len(s)
    return {"mean":sum(values)/n,"median":(s[(n-1)//2]+s[n//2])/2,"min":s[0],"max":s[-1]}
models={}
for name in ("weibull","nested_corrected","pooled_empirical"):
    models[name]={metric:summary([f[name][metric] for f in folds]) for metric in ("rmse","mae")}
residual=[]
for k,t in enumerate(levels):
    vals=[f["residual"][k] for f in folds]; s=sorted(vals)
    residual.append({"t":t,"mean":sum(vals)/len(vals),"median":(s[15]+s[16])/2,
      "positive":sum(v>0 for v in vals),"negative":sum(v<0 for v in vals)})
actual={"models":models,
 "rmse_improvement_vs_weibull":1-models["nested_corrected"]["rmse"]["mean"]/models["weibull"]["rmse"]["mean"],
 "mae_improvement_vs_weibull":1-models["nested_corrected"]["mae"]["mean"]/models["weibull"]["mae"]["mean"],
 "corrected_rmse_wins_vs_weibull":sum(f["nested_corrected"]["rmse"]<f["weibull"]["rmse"] for f in folds),
 "corrected_mae_wins_vs_weibull":sum(f["nested_corrected"]["mae"]<f["weibull"]["mae"] for f in folds),
 "residual_by_quantile":residual,
 "same_sign_at_least_30_of_32":sum(x["positive"]>=30 or x["negative"]>=30 for x in residual)}
for key,value in actual.items():
    want=expected["summary"][key]
    if isinstance(value,(int,float)):
        assert abs(value-want)<2e-8,(key,value,want)
    elif key=="models":
        for model in value:
            for metric in value[model]:
                for stat,v in value[model][metric].items(): assert abs(v-want[model][metric][stat])<2e-8,(model,metric,stat,v,want[model][metric][stat])
    elif key=="residual_by_quantile":
        for row,wrow in zip(value,want):
            for stat,v in row.items():
                if isinstance(v,(int,float)): assert abs(v-wrow[stat])<2e-8,(row["t"],stat,v,wrow[stat])
print("EXP-243 PASS: 32 outer folds with 31x31 nested inner residual fits; all metrics reproduced.")
print(json.dumps(actual,sort_keys=True))
