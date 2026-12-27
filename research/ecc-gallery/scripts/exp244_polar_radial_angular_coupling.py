#!/usr/bin/env python3
"""EXP-244: polar radial-angular coupling with leave-one-cycle-out validation."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]; DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-244-polar-radial-angular-coupling.json").read_text())
def normalize(points):
    n=len(points); mx=sum(x for x,y in points)/n; my=sum(y for x,y in points)/n
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/n; yy=sum(y*y for x,y in z)/n; xy=sum(x*y for x,y in z)/n
    phi=.5*math.atan2(2*xy,xx-yy); cp,sp=math.cos(phi),math.sin(phi); rms=math.sqrt(xx+yy)
    out=[]
    for x,y in z:
        X=(x*cp+y*sp)/rms; Y=(-x*sp+y*cp)/rms
        out.append({"r":math.hypot(X,Y),"theta":math.atan2(Y,X)})
    return out
def features(p,K):
    out=[1.0]
    for k in range(1,K+1): out.extend((math.cos(k*p["theta"]),math.sin(k*p["theta"])))
    return out
def solve(A,b):
    n=len(b); M=[A[i][:]+[b[i]] for i in range(n)]
    for k in range(n):
        pivot=max(range(k,n),key=lambda i:abs(M[i][k])); M[k],M[pivot]=M[pivot],M[k]
        if abs(M[k][k])<1e-14: raise ArithmeticError("singular normal matrix")
        z=M[k][k]
        for j in range(k,n+1): M[k][j]/=z
        for i in range(n):
            if i==k: continue
            z=M[i][k]
            for j in range(k,n+1): M[i][j]-=z*M[k][j]
    return [M[i][n] for i in range(n)]
def metrics(pred,obs):
    e=[a-b for a,b in zip(pred,obs)]
    return {"rmse":math.sqrt(sum(x*x for x in e)/len(e)),"mae":sum(abs(x) for x in e)/len(e)}
polar=[normalize([(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]]) for c in archive["cycles"]]
folds=[]
for h,test in enumerate(polar):
    train=[p for i,c in enumerate(polar) if i!=h for p in c]
    mean=sum(p["r"] for p in train)/len(train); row={"held_cycle_index":h,"models":{}}
    for K in range(9):
        if K==0: pred=[mean]*len(test)
        else:
            m=1+2*K; G=[[0.0]*m for _ in range(m)]; b=[0.0]*m
            for p in train:
                x=features(p,K)
                for j in range(m):
                    b[j]+=x[j]*p["r"]
                    for k in range(m): G[j][k]+=x[j]*x[k]
            for j in range(1,m): G[j][j]+=1e-10
            beta=solve(G,b)
            pred=[sum(v*beta[j] for j,v in enumerate(features(p,K))) for p in test]
        row["models"][str(K)]=metrics(pred,[p["r"] for p in test])
    folds.append(row)
def stats(values):
    s=sorted(values); n=len(s)
    return {"mean":sum(values)/n,"median":(s[(n-1)//2]+s[n//2])/2}
models={}
for K in range(9):
    vals=[f["models"][str(K)] for f in folds]
    models[str(K)]={"rmse":stats([v["rmse"] for v in vals]),"mae":stats([v["mae"] for v in vals]),
      "rmse_wins_vs_constant":sum(v["rmse"]<f["models"]["0"]["rmse"] for v,f in zip(vals,folds))}
harmonics=[]
for k in range(1,9):
    vals=[]
    for c in polar:
        a=sum(p["r"]*math.cos(k*p["theta"]) for p in c)/len(c)
        b=sum(p["r"]*math.sin(k*p["theta"]) for p in c)/len(c)
        mean=sum(p["r"] for p in c)/len(c)
        vals.append(math.hypot(a,b)/mean)
    m=sum(vals)/len(vals)
    harmonics.append({"k":k,"mean":m,"sd":math.sqrt(sum((v-m)**2 for v in vals)/len(vals))})
assert len(folds)==32 and all(len(c)==63 for c in polar)
for K in range(9):
    for metric in ("rmse","mae"):
        for stat,v in models[str(K)][metric].items():
            assert abs(v-expected["models"][str(K)][metric][stat])<2e-8,(K,metric,stat,v)
    assert models[str(K)]["rmse_wins_vs_constant"]==expected["models"][str(K)]["rmse_wins_vs_constant"]
for got,want in zip(harmonics,expected["radial_angular_harmonic_magnitudes"]):
    for key in ("mean","sd"): assert abs(got[key]-want[key])<2e-8,(got,want)
print("EXP-244 PASS: 32-fold leave-one-cycle-out polar radial-angular coupling reproduced.")
print(json.dumps(models,sort_keys=True))
