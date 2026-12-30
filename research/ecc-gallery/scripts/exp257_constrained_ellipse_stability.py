#!/usr/bin/env python3
"""EXP257: constrained ellipse fitting on unordered public ECC X/Y clouds.
The result artifact is committed by its dedicated workflow for Pages publication.
"""
import json, math, random
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/"data/exp-237-coordinate-archive.json"
OUT=ROOT/"data/exp-257-constrained-ellipse-stability.json"
SEED=257
TRIALS=2000
EPS=1e-12

def points_of(cycle):
    return np.asarray([(float(p["X"]),float(p["Y"])) for p in cycle["points"]],dtype=float)

def representations(P):
    center=P.mean(axis=0); Q=P-center
    rms=math.sqrt(float(np.mean(np.sum(Q*Q,axis=1))))
    if rms<EPS: rms=1.0
    vals,vecs=np.linalg.eigh(np.cov(Q.T,bias=True))
    R=vecs[:,np.argsort(vals)[::-1]]
    return {"raw":P,"centered_uniform":Q/rms,"pca_rotated_uniform":(Q@R)/rms}

def fit_ellipse(P):
    x=P[:,0]; y=P[:,1]
    D1=np.column_stack((x*x,x*y,y*y)); D2=np.column_stack((x,y,np.ones_like(x)))
    S1=D1.T@D1; S2=D1.T@D2; S3=D2.T@D2
    try:
        T=-np.linalg.solve(S3,S2.T); M=S1+S2@T
        C1=np.array([[0.,0.,2.],[0.,-1.,0.],[2.,0.,0.]])
        eigvals,eigvecs=np.linalg.eig(np.linalg.solve(C1,M))
        candidates=[]
        for j in range(eigvecs.shape[1]):
            raw=eigvecs[:,j]
            if np.max(np.abs(np.imag(raw)))>1e-8: continue
            v=np.real(raw).astype(float)
            if np.all(np.isfinite(v)) and 4*v[0]*v[2]-v[1]*v[1]>1e-10: candidates.append(v)
        if not candidates: return {"success":False,"reason":"no_ellipse_constraint_solution"}
        best=None
        for a3 in candidates:
            coeff=np.concatenate((a3,T@a3)); a,b,c,d,e,f=map(float,coeff)
            Q=np.array([[a,b/2],[b/2,c]]); lin=np.array([d,e])
            ev=np.linalg.eigvalsh(Q)
            if np.min(np.abs(ev))<EPS: continue
            center=-0.5*np.linalg.solve(Q,lin)
            fc=float(center@Q@center+lin@center+f)
            if np.max(ev)<0: coeff=-coeff; Q=-Q; lin=-lin; fc=-fc
            if np.min(np.linalg.eigvalsh(Q))<=EPS or fc>=-EPS: continue
            ev,vec=np.linalg.eigh(Q); radii=np.sqrt((-fc)/ev)
            order=np.argsort(radii)[::-1]; major,minor=map(float,radii[order])
            major_vec=vec[:,order[0]]
            angle=float(math.atan2(major_vec[1],major_vec[0])%math.pi)
            a,b,c,d,e,f=map(float,coeff)
            val=a*x*x+b*x*y+c*y*y+d*x+e*y+f
            gx=2*a*x+b*y+d; gy=b*x+2*c*y+e
            sampson=np.abs(val)/np.maximum(np.sqrt(gx*gx+gy*gy),EPS)
            cloud_rms=math.sqrt(float(np.mean(np.sum((P-P.mean(axis=0))**2,axis=1))))
            residual=float(math.sqrt(np.mean(sampson*sampson))/max(cloud_rms,EPS))
            row={"success":True,"normalized_sampson_rmse":residual,
              "normalized_sampson_median":float(np.median(sampson)/max(cloud_rms,EPS)),
              "major_minor_ratio":major/max(minor,EPS),
              "eccentricity":math.sqrt(max(0.,1.-(minor/max(major,EPS))**2)),
              "major_axis":major,"minor_axis":minor,"orientation_rad_mod_pi":angle,
              "center_offset_rms":float(np.linalg.norm(center-P.mean(axis=0))/max(cloud_rms,EPS)),
              "center":[float(center[0]),float(center[1])],"coefficients":[float(z) for z in coeff]}
            if best is None or residual<best["normalized_sampson_rmse"]: best=row
        return best or {"success":False,"reason":"degenerate_ellipse"}
    except (np.linalg.LinAlgError,ValueError,FloatingPointError):
        return {"success":False,"reason":"singular_or_invalid_fit"}

def summary(values):
    a=sorted(float(v) for v in values if math.isfinite(float(v)))
    if not a: return {"count":0}
    n=len(a)
    return {"count":n,"mean":sum(a)/n,"median":a[n//2],"p05":a[int(.05*(n-1))],"p95":a[int(.95*(n-1))]}

def angle_summary(values):
    z=np.exp(2j*np.asarray(values,dtype=float)); m=np.mean(z) if len(z) else 0j
    return {"axial_resultant_length":float(abs(m)),
      "mean_orientation_rad_mod_pi":float((np.angle(m)/2)%math.pi) if len(z) else None}

def summarize_rows(rows):
    ok=[r for r in rows if r.get("success")]
    return {"fit_success_rate":len(ok)/len(rows) if rows else 0.,"fit_failures":len(rows)-len(ok),
      "residual":summary([r["normalized_sampson_rmse"] for r in ok]),
      "eccentricity":summary([r["eccentricity"] for r in ok]),
      "major_minor_ratio":summary([r["major_minor_ratio"] for r in ok]),
      "center_offset_rms":summary([r["center_offset_rms"] for r in ok]),
      "orientation":angle_summary([r["orientation_rad_mod_pi"] for r in ok])}

def main():
    data=json.loads(SRC.read_text()); cycles=[points_of(c) for c in data["cycles"]]
    per=[{"cycle_sample":i+1,"fits":{k:fit_ellipse(v) for k,v in representations(P).items()}} for i,P in enumerate(cycles)]
    rng=random.Random(SEED); random_rows={k:[] for k in ("raw","centered_uniform","pca_rotated_uniform")}
    for _ in range(TRIALS):
        P=np.asarray([(rng.random(),rng.random()) for _ in range(64)],dtype=float)
        for k,v in representations(P).items(): random_rows[k].append(fit_ellipse(v))
    ecc={k:summarize_rows([r["fits"][k] for r in per]) for k in random_rows}
    rnd={k:summarize_rows(v) for k,v in random_rows.items()}
    result={"experiment":"EXP257","title":"Constrained ellipse fit and cross-window parameter stability",
      "curve":data.get("curve","secp256k1"),
      "policy":"public unordered affine X/Y point sets only; no step/order/delay/sequence fields are read",
      "method":"Halir-Flusser partitioned direct least-squares ellipse fit; positive-definite quadratic form and real center required",
      "parameters":{"cycles":len(cycles),"points_per_cycle":64,"random_trials":TRIALS,"random_seed":SEED,
        "representations":["raw","centered_uniform","pca_rotated_uniform"]},
      "ecc_per_cycle_summary":ecc,"random_reference":rnd,"per_cycle":per}
    OUT.write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps({"ecc_per_cycle_summary":ecc,"random_reference":rnd},indent=2))
if __name__=="__main__": main()
