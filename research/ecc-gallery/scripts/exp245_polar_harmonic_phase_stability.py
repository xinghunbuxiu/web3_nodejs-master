import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/"data"
archive=json.loads((DATA/"exp-237-coordinate-archive.json").read_text())
def normalize(points):
    n=len(points)
    mx=sum(x for x,y in points)/n; my=sum(y for x,y in points)/n
    z=[(x-mx,y-my) for x,y in points]
    xx=sum(x*x for x,y in z)/n; yy=sum(y*y for x,y in z)/n
    xy=sum(x*y for x,y in z)/n
    # Deterministic PCA orientation: major axis is rotated to +X.
    phi=.5*math.atan2(2*xy,xx-yy)
    cp,sp=math.cos(phi),math.sin(phi)
    rms=math.sqrt(xx+yy)
    out=[]
    for x,y in z:
        X=(x*cp+y*sp)/rms
        Y=(-x*sp+y*cp)/rms
        out.append((math.hypot(X,Y),math.atan2(Y,X)))
    return out
polar=[]
for cycle in archive["cycles"]:
    pts=[(float(p["x"]),float(p["y"])) for p in cycle["delay_coordinates"]]
    polar.append(normalize(pts))
assert len(polar)==32 and all(len(c)==63 for c in polar)
harmonics=[]
for k in range(1,9):
    coeff=[]
    for cycle in polar:
        re=sum(r*math.cos(k*t) for r,t in cycle)/len(cycle)
        im=sum(r*math.sin(k*t) for r,t in cycle)/len(cycle)
        mean_r=sum(r for r,t in cycle)/len(cycle)
        coeff.append((re,im,math.atan2(im,re),math.hypot(re,im)/mean_r))
    c=sum(math.cos(v[2]) for v in coeff)/len(coeff)
    s=sum(math.sin(v[2]) for v in coeff)/len(coeff)
    R=math.hypot(c,s)
    mean_phase=math.atan2(s,c)
    amps=[v[3] for v in coeff]
    amp_mean=sum(amps)/len(amps)
    amp_sd=math.sqrt(sum((v-amp_mean)**2 for v in amps)/len(amps))
    within=sum(abs(math.atan2(math.sin(v[2]-mean_phase),math.cos(v[2]-mean_phase)))<=math.pi/6 for v in coeff)
    harmonics.append({
        "k":k,"phase_concentration":R,"mean_phase_rad":mean_phase,
        "mean_phase_deg":mean_phase*180/math.pi,"within_30deg":within,
        "relative_amplitude_mean":amp_mean,
        "relative_amplitude_cv":amp_sd/amp_mean if amp_mean else None
    })
result={
 "schema":"ecc-exp245-polar-harmonic-phase-stability/v1",
 "source":"exp-237-coordinate-archive.json","cycles":32,"points_per_cycle":63,
 "normalization":"per-cycle centering, deterministic PCA rotation to major-axis horizontal, RMS-radius scaling; no reflection or whitening",
 "phase_definition":"arg(mean(r * exp(i*k*theta)))",
 "phase_concentration_definition":"magnitude of mean unit phase vector across cycles",
 "pca_caveat":"k=2 phase is mechanically pinned near zero by PCA covariance diagonalization; it is not independent evidence of a shared orientation law",
 "harmonics":harmonics
}
out=DATA/"exp-245-polar-harmonic-phase-stability.json"
out.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\\n")
print("EXP-245 reproduced:",len(harmonics),"harmonics across",len(polar),"cycles")
for row in harmonics:
    print("k={k} R={phase_concentration:.6f} within30={within_30deg}/32 ampCV={relative_amplitude_cv:.3f}".format(**row))
