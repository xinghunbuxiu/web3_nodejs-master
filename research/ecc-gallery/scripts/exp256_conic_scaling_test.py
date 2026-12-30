#!/usr/bin/env python3
"""EXP256: test whether unordered normalized secp256k1 point clouds share a conic/ellipse model.

Only X/Y coordinates are read. The source point order, step, labels, and any derived
sequence fields are deliberately ignored. This is descriptive geometry, not sequence recovery.
"""
import json, math, random
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/"data/exp-237-coordinate-archive.json"
OUT=ROOT/"data/exp-256-conic-scaling-test.json"
SEED=256
TRIALS=2000

def points_of(cycle):
    return np.asarray([(float(p["X"]),float(p["Y"])) for p in cycle["points"]],dtype=float)

def transforms(P):
    center=P.mean(axis=0); Q=P-center
    rms=math.sqrt(float(np.mean(np.sum(Q*Q,axis=1))))
    if rms==0: rms=1.0
    cov=np.cov(Q.T,bias=True)
    vals,vecs=np.linalg.eigh(cov)
    order=np.argsort(vals)[::-1]; vecs=vecs[:,order]
    return {
      "raw":P,
      "centered_uniform_scale":Q/rms,
      "pca_rotation_uniform_scale":(Q@vecs)/rms,
      "pca_axis_standardized":(Q@vecs)/np.sqrt(np.maximum(vals[order],1e-15))
    }

def fit_conic(P):
    # Algebraic least squares with F fixed at -1. This tests a common conic
    # family; it is not a guaranteed constrained ellipse fit.
    x=P[:,0]; y=P[:,1]
    A=np.column_stack([x*x,x*y,y*y,x,y])
    target=np.ones(len(P))
    coef,_,rank,s=np.linalg.lstsq(A,target,rcond=None)
    a,b,c,d,e=map(float,coef); f=-1.0
    disc=b*b-4*a*c
    # Signed normalized algebraic residual (Sampson first-order approximation).
    val=a*x*x+b*x*y+c*y*y+d*x+e*y+f
    gx=2*a*x+b*y+d; gy=b*x+2*c*y+e
    grad=np.sqrt(gx*gx+gy*gy)
    sampson=np.abs(val)/np.maximum(grad,1e-12)
    rms_cloud=math.sqrt(float(np.mean(np.sum((P-P.mean(axis=0))**2,axis=1))))
    return {
      "kind":"ellipse" if disc < -1e-10 else ("parabola" if abs(disc)<=1e-10 else "hyperbola_or_degenerate"),
      "discriminant":disc,
      "rank":int(rank),
      "condition_ratio":float(s[-1]/s[0]) if len(s) and s[0] else 0.0,
      "normalized_sampson_rmse":float(math.sqrt(np.mean(sampson*sampson))/max(rms_cloud,1e-12)),
      "normalized_sampson_median":float(np.median(sampson)/max(rms_cloud,1e-12)),
      "coefficients":[a,b,c,d,e,f]
    }

def summarize(values):
    a=sorted(float(v) for v in values); n=len(a)
    return {"mean":sum(a)/n,"median":a[n//2],"p05":a[int(.05*(n-1))],"p95":a[int(.95*(n-1))]}

def analyze_set(P):
    return {name:fit_conic(Q) for name,Q in transforms(P).items()}

def main():
    data=json.loads(SRC.read_text())
    cycles=[points_of(c) for c in data["cycles"]]
    allp=np.vstack(cycles)
    per=[{"cycle_sample":i+1,"fits":analyze_set(P)} for i,P in enumerate(cycles)]
    pooled=analyze_set(allp)
    # Random controls match the sample size and [0,1]^2 support.
    rng=random.Random(SEED); random_rows={k:[] for k in ("raw","centered_uniform_scale","pca_rotation_uniform_scale","pca_axis_standardized")}
    for _ in range(TRIALS):
        P=np.asarray([(rng.random(),rng.random()) for _ in range(64)],dtype=float)
        for name,res in analyze_set(P).items():
            random_rows[name].append(res["normalized_sampson_rmse"])
    result={
      "experiment":"EXP256",
      "title":"Conic and ellipse model stability under coordinate scaling",
      "curve":data["curve"],
      "policy":"unordered public X/Y point sets only; step/order/delay/sequence fields are not read",
      "parameters":{"cycles":len(cycles),"points_per_cycle":64,"random_trials":TRIALS,"random_seed":SEED,
        "transforms":["raw","centered_uniform_scale","pca_rotation_uniform_scale","pca_axis_standardized"]},
      "pooled_2048_point_fit":pooled,
      "per_cycle":per,
      "random_reference":{k:summarize(v) for k,v in random_rows.items()},
      "ecc_per_cycle_summary":{k:{
        "ellipse_fraction":sum(1 for r in per if r["fits"][k]["kind"]=="ellipse")/len(per),
        "normalized_sampson_rmse":summarize([r["fits"][k]["normalized_sampson_rmse"] for r in per]),
        "condition_ratio":summarize([r["fits"][k]["condition_ratio"] for r in per])
      } for k in random_rows}
    }
    OUT.write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps({"pooled":pooled,"ecc":result["ecc_per_cycle_summary"],"random":result["random_reference"]},indent=2))

if __name__=="__main__": main()
