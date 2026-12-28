#!/usr/bin/env python3
"""EXP255: unordered secp256k1 affine point-cloud baseline; never reads point order."""
import json, math, random
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/"data/exp-237-coordinate-archive.json"
OUT=ROOT/"data/exp-255-ecc-point-cloud-baseline.json"
def metric(points,g=16):
 n=len(points); mx=sum(x for x,y in points)/n; my=sum(y for x,y in points)/n
 xx=yy=xy=0.; bins=[0]*(g*g)
 for x,y in points:
  dx=x-mx; dy=y-my; xx+=dx*dx; yy+=dy*dy; xy+=dx*dy
  bins[min(g-1,int(y*g))*g+min(g-1,int(x*g))]+=1
 xx/=n; yy/=n; xy/=n; tr=xx+yy; disc=math.sqrt((xx-yy)**2+4*xy*xy)
 occ=[v for v in bins if v]
 return {"anisotropy_lambda2_over_lambda1":(tr-disc)/(tr+disc),"occupied_cells":len(occ),"occupancy_entropy_bits":-sum((v/n)*math.log2(v/n) for v in occ),"max_points_in_cell":max(bins)}
def summary(rows):
 out={}
 for k in rows[0]:
  a=sorted(r[k] for r in rows); n=len(a)
  out[k]={"mean":sum(a)/n,"p05":a[int(.05*(n-1))],"median":a[int(.5*(n-1))],"p95":a[int(.95*(n-1))]}
 return out
def main():
 d=json.loads(SRC.read_text()); ecc=[]
 for c in d["cycles"]:
  # X/Y only: step and sequence-derived fields are intentionally ignored.
  ecc.append({"cycle_sample":c["cycle_sample"],**metric([(float(p["X"]),float(p["Y"])) for p in c["points"]])})
 rng=random.Random(255); rnd=[metric([(rng.random(),rng.random()) for _ in range(64)]) for _ in range(10000)]
 result={"experiment":"EXP255","title":"Unordered ECC affine point-cloud spatial baseline","curve":d["curve"],"policy":"unordered X/Y point sets only; no step, order, delay coordinates, or sequence inference","parameters":{"cycles":len(ecc),"points_per_cycle":64,"grid_size":16,"random_trials":10000,"random_seed":255},"ecc_summary":summary([{k:v for k,v in x.items() if k!="cycle_sample"} for x in ecc]),"uniform_random_reference":summary(rnd),"per_cycle":ecc}
 OUT.write_text(json.dumps(result,indent=2)+"\n"); print(json.dumps({"ecc":result["ecc_summary"],"random":result["uniform_random_reference"]},indent=2))
if __name__=="__main__": main()
