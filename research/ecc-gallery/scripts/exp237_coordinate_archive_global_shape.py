#!/usr/bin/env python3
"""EXP-237: validate the complete exact/normalized coordinate archive and shape fingerprints."""
import json, math
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
src = json.loads((DATA / "exp-144-cycle-window-visualization.json").read_text())
archive = json.loads((DATA / "exp-237-coordinate-archive.json").read_text())
summary = json.loads((DATA / "exp-237-global-shape-fingerprint.json").read_text())
D = int(src["field_prime"], 16) - 1
def close(a,b,tol=2e-14): return abs(float(a)-float(b)) <= tol
assert archive["schema"] == "ecc-coordinate-archive/v1"
assert archive["normalization_denominator"] == str(D)
assert len(archive["cycles"]) == len(src["cycles"]) == 32
assert summary["cycle_count"] == 32
for sc, ac in zip(src["cycles"], archive["cycles"]):
    assert sc["cycle_sample"] == ac["cycle_sample"]
    assert len(sc["points"]) == len(ac["points"]) == 64
    for i,(a,b) in enumerate(zip(sc["points"],ac["points"])):
        assert a["x"] == b["x"] and a["y"] == b["y"] and b["step"] == i
        assert close(int(a["x"],16)/D,b["X"]) and close(int(a["y"],16)/D,b["Y"])
    assert len(ac["delay_coordinates"]) == 63
    for i,q in enumerate(ac["delay_coordinates"]):
        assert q["step"] == i
        assert close(q["x"],int(sc["points"][i]["x"],16)/D)
        assert close(q["y"],int(sc["points"][i+1]["x"],16)/D)
def metrics(cycle):
    xs=[int(q["x"],16)/D for q in cycle["points"]]
    ys=[int(q["y"],16)/D for q in cycle["points"]]
    mx,my=sum(xs)/64,sum(ys)/64
    cxx=sum((x-mx)**2 for x in xs)/64
    cyy=sum((y-my)**2 for y in ys)/64
    cxy=sum((x-mx)*(y-my) for x,y in zip(xs,ys))/64
    tr,disc=cxx+cyy,math.sqrt((cxx-cyy)**2+4*cxy*cxy)
    l1,l2=(tr+disc)/2,(tr-disc)/2
    radii=sorted(math.hypot(x-mx,y-my) for x,y in zip(xs,ys))
    quant=lambda t:radii[math.floor(63*t)]
    return {"centroid":[mx,my],"bbox":[min(xs),max(xs),min(ys),max(ys)],
      "width":max(xs)-min(xs),"height":max(ys)-min(ys),
      "covariance_eigenvalues":[l1,l2],"anisotropy":math.sqrt(l1/l2),
      "radial_quantiles":[quant(.1),quant(.5),quant(.9)]}
for sc,saved in zip(src["cycles"],summary["cycles"]):
    got=metrics(sc)
    for key,value in got.items():
        if isinstance(value,list):
            assert len(value)==len(saved[key])
            assert all(close(a,b,5e-13) for a,b in zip(value,saved[key])),(key,value,saved[key])
        else: assert close(value,saved[key],5e-13),(key,value,saved[key])
print("EXP-237 PASS: 32 cycles, 2048 exact source points, 2048 normalized points, 2016 delay points; all fingerprints independently recomputed.")
