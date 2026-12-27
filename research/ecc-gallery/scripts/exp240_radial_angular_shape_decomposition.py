#!/usr/bin/env python3
"""EXP-240: recompute radial and angular descriptors for all 32 cycles."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
expected=json.loads((DATA/"exp-240-radial-angular-shape-decomposition.json").read_text())
def quantile(values,t):
    s=sorted(values)
    return s[math.floor((len(s)-1)*t)]
def stats(values):
    mean=sum(values)/len(values)
    sd=math.sqrt(sum((x-mean)**2 for x in values)/len(values))
    return {"mean":mean,"sd":sd,"cv":sd/abs(mean),"min":min(values),"max":max(values)}
def features(points):
    n=len(points)
    mx=sum(x for x,y in points)/n
    my=sum(y for x,y in points)/n
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/n
    yy=sum(y*y for x,y in z)/n
    xy=sum(x*y for x,y in z)/n
    disc=math.sqrt((xx-yy)**2+4*xy*xy)
    l1,l2=(xx+yy+disc)/2,(xx+yy-disc)/2
    phi=.5*math.atan2(2*xy,xx-yy)
    cp,sp=math.cos(phi),math.sin(phi)
    rms=math.sqrt(xx+yy)
    q=[((x*cp+y*sp)/rms,(-x*sp+y*cp)/rms) for x,y in z]
    radii=[math.hypot(x,y) for x,y in q]
    angles=[math.atan2(y,x) for x,y in q]
    radial={f"q{int(t*100):02d}":quantile(radii,t) for t in (.1,.25,.5,.75,.9)}
    harmonic={}
    for k in range(1,9):
        c=sum(math.cos(k*t) for t in angles)/n
        s=sum(math.sin(k*t) for t in angles)/n
        harmonic[f"h{k}"]=math.hypot(c,s)
    return {"anisotropy":math.sqrt(l1/l2),"radial":radial,"harmonics":harmonic}
for kind in ("xy","delay"):
    if kind=="xy":
        clouds=[[(int(p["x"],16)/(int(archive["normalization_denominator"])),int(p["y"],16)/int(archive["normalization_denominator"])) for p in c["points"]] for c in archive["cycles"]]
    else:
        clouds=[[(float(p["x"]),float(p["y"])) for p in c["delay_coordinates"]] for c in archive["cycles"]]
    feats=[features(p) for p in clouds]
    want=expected["objects"][kind]
    for i,(got,saved) in enumerate(zip(feats,want["cycles"])):
        assert abs(got["anisotropy"]-saved["anisotropy"])<2e-12,(kind,i,"anisotropy")
        for group in ("radial","harmonics"):
            for key,val in got[group].items():
                assert abs(val-saved[group][key])<2e-12,(kind,i,group,key,val,saved[group][key])
    for key in ["anisotropy","q10","q25","q50","q75","q90","h1","h2","h3","h4","h5","h6","h7","h8"]:
        vals=[f["anisotropy"] if key=="anisotropy" else f["radial"][key] if key.startswith("q") else f["harmonics"][key] for f in feats]
        got=stats(vals);saved=want["metrics"][key]
        for stat in ("mean","sd","cv","min","max"):
            assert abs(got[stat]-saved[stat])<2e-12,(kind,key,stat)
print("EXP-240 PASS: recomputed radial quantiles, angular harmonics and anisotropy for 64 cycle-clouds.")
