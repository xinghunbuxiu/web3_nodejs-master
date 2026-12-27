#!/usr/bin/env python3
"""EXP-238: deterministic normalized point-cloud shape comparison."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-238-normalized-cloud-shape-comparison.json").read_text())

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
    rms=math.sqrt(sum(x*x+y*y for x,y in z)/len(z))
    return [( (x*cp+y*sp)/rms, (-x*sp+y*cp)/rms ) for x,y in z]

def directed(a,b):
    total=0.0
    for x,y in a:
        best=float("inf")
        for qx,qy in b:
            d=(x-qx)**2+(y-qy)**2
            if d<best: best=d
        total+=math.sqrt(best)
    return total/len(a)

def chamfer(a,b,aligned):
    if aligned:
        a,b=normalize(a),normalize(b)
        b2=[(-x,-y) for x,y in b]
        return min((directed(a,b)+directed(b,a))/2,
                   (directed(a,b2)+directed(b2,a))/2)
    return (directed(a,b)+directed(b,a))/2

def stats(values):
    s=sorted(values)
    return {"median":s[len(s)//2],"mean":sum(s)/len(s)}

def run(kind,seed):
    if kind=="xy":
        clouds=[[(float(p["X"]),float(p["Y"])) for p in c["points"]] for c in archive["cycles"]]
    else:
        clouds=[[(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]] for c in archive["cycles"]]
    rng=XorShift32(seed)
    br,ba,wr,wa=[],[],[],[]
    for i in range(32):
        for j in range(i+1,32):
            for _ in range(5):
                a,b=sample(clouds[i],32,rng),sample(clouds[j],32,rng)
                br.append(chamfer(a,b,False)); ba.append(chamfer(a,b,True))
        for _ in range(50):
            a,b=sample(clouds[i],32,rng),sample(clouds[i],32,rng)
            wr.append(chamfer(a,b,False)); wa.append(chamfer(a,b,True))
    return {"between":{"raw":stats(br),"similarity_aligned":stats(ba)},
            "within":{"raw":stats(wr),"similarity_aligned":stats(wa)},
            "median_ratio_between_to_within":{
              "raw":stats(br)["median"]/stats(wr)["median"],
              "similarity_aligned":stats(ba)["median"]/stats(wa)["median"]},
            "counts":{"between":len(br),"within":len(wr)}}

actual={"xy":run("xy",237001),"delay":run("delay",237002)}
for kind in ("xy","delay"):
    exp=expected["results"][kind]
    for group in ("between","within"):
        for mode in ("raw","similarity_aligned"):
            for stat in ("median","mean"):
                got=actual[kind][group][mode][stat]
                want=exp[group][mode][stat]
                assert abs(got-want)<2e-12,(kind,group,mode,stat,got,want)
    for mode in ("raw","similarity_aligned"):
        got=actual[kind]["median_ratio_between_to_within"][mode]
        want=exp["median_ratio_between_to_within"][mode]
        assert abs(got-want)<2e-12,(kind,mode,got,want)
print("EXP-238 PASS: deterministic 2480 between-cycle and 1600 within-cycle comparisons reproduced for both cloud definitions.")
