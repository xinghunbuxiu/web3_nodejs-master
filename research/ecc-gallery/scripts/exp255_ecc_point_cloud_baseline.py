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
 rng=random.Random(255); by_scale={}
 for g in (8,16,32,64):
  erows=[{"cycle_sample":c["cycle_sample"],**metric([(float(p["X"]),float(p["Y"])) for p in c["points"]],g)} for c in d["cycles"]]
  rrows=[metric([(rng.random(),rng.random()) for _ in range(64)],g) for _ in range(10000)]
  by_scale[str(g)]={"ecc_summary":summary([{k:v for k,v in x.items() if k!="cycle_sample"} for x in erows]),"uniform_random_reference":summary(rrows),"per_cycle":erows}
 result={"experiment":"EXP255","title":"Unordered ECC affine point-cloud spatial baseline","curve":d["curve"],"policy":"unordered X/Y point sets only; no step, order, delay coordinates, or sequence inference","parameters":{"cycles":len(ecc),"points_per_cycle":64,"grid_sizes":[8,16,32,64],"random_trials_per_scale":10000,"random_seed":255},"by_scale":by_scale}
 OUT.write_text(json.dumps(result,indent=2)+"\n"); print(json.dumps({g:{"ecc":v["ecc_summary"],"random":v["uniform_random_reference"]} for g,v in by_scale.items()},indent=2))
if __name__=="__main__": main()
