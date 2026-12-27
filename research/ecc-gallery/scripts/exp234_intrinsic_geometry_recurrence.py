#!/usr/bin/env python3
"""EXP-234: cross-window intrinsic descriptor recurrence with held-out evaluation."""
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-144-cycle-window-visualization.json").read_text())
D=int(src["field_prime"],16)-1
paths=[]
for cycle in src["cycles"]:
    u=[int(q["x"],16)/D for q in cycle["points"]]
    paths.append([(u[i],u[i+1]) for i in range(len(u)-1)])
segments=[]
for ci,path in enumerate(paths):
    for start in range(0,len(path)-10+1,3):
        segments.append({"cycle":ci,"start":start,"points":path[start:start+10]})
def describe(points):
    edges=[(points[i+1][0]-points[i][0],points[i+1][1]-points[i][1]) for i in range(9)]
    lengths=[math.hypot(*e) for e in edges]
    ratios=[math.log(lengths[i+1]/lengths[i]) for i in range(8)]
    turns=[]
    for i in range(7):
        a,b=edges[i],edges[i+1]
        turns.append(math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]))
    return {"ratios":ratios,"turns":turns,"min_edge":min(lengths)}
def std(values):
    m=sum(values)/len(values)
    return math.sqrt(sum((x-m)**2 for x in values)/len(values)) or 1.0
descriptors=[describe(s["points"]) for s in segments]
ratio_std=std([x for d in descriptors for x in d["ratios"]])
turn_std=std([x for d in descriptors for x in d["turns"]])
def angle_delta(a,b):
    return math.atan2(math.sin(a-b),math.cos(a-b))
def score(a,b,train):
    ri=range(4) if train else range(4,8)
    ti=range(3) if train else range(3,7)
    r=sum(((a["ratios"][i]-b["ratios"][i])/ratio_std)**2 for i in ri)/len(ri)
    t=sum((angle_delta(a["turns"][i],b["turns"][i])/turn_std)**2 for i in ti)/len(ti)
    return {"combined":math.sqrt((r+t)/2),"ratio":math.sqrt(r),"turn":math.sqrt(t)}
def make_rng(seed):
    state=seed & 0xffffffff
    def draw():
        nonlocal state
        state ^= (state << 13) & 0xffffffff
        state ^= state >> 17
        state ^= (state << 5) & 0xffffffff
        state &= 0xffffffff
        return state/4294967296.0
    return draw
def shuffled_descriptors():
    rand=make_rng(2342026)
    result=[]
    for s in segments:
        p=list(s["points"])
        for i in range(9,0,-1):
            j=int(rand()*(i+1))
            p[i],p[j]=p[j],p[i]
        result.append(describe(p))
    return result
def search(candidate_descriptors):
    found=[]
    for i,a in enumerate(segments):
        best=None
        for j,b in enumerate(segments):
            if a["cycle"]==b["cycle"]: continue
            tr=score(descriptors[i],candidate_descriptors[j],True)
            if best is None or tr["combined"]<best["train"]["combined"]:
                best={"j":j,"train":tr}
        found.append({"train":best["train"],"test":score(descriptors[i],candidate_descriptors[best["j"]],False),"candidate":best["j"]})
    return found
def stats(values):
    z=sorted(values); n=len(z)
    return {"median":z[n//2],"mean":sum(z)/n,"p10":z[int(.1*(n-1))],"p90":z[int(.9*(n-1))]}
main=search(descriptors)
shuffled=search(shuffled_descriptors())
first=[]
for i,a in enumerate(segments):
    j=next(j for j,b in enumerate(segments) if b["cycle"]!=a["cycle"])
    first.append(score(descriptors[i],descriptors[j],False))
pairs=[]
for i,x in enumerate(main):
    s=segments[i]; m=segments[x["candidate"]]
    pairs.append({"anchor_cycle":s["cycle"],"anchor_start":s["start"],"match_cycle":m["cycle"],"match_start":m["start"],"train":x["train"],"test":x["test"],"shuffled_train":shuffled[i]["train"],"shuffled_test":shuffled[i]["test"]})
result={
 "experiment":"EXP-234","source":"EXP-144","path_definition":"P_i=(u_i,u_{i+1}), u=x/(p-1)",
 "segment_count":len(segments),"segment_length":10,"stride":3,
 "descriptor_definition":{"edge_length_ratio":"log(length[i+1]/length[i])","signed_turn_angle":"atan2(cross(edge[i],edge[i+1]),dot(edge[i],edge[i+1]))","ratio_feature_count":8,"turn_feature_count":7,"train_split":"ratios 0..3 and turns 0..2","test_split":"ratios 4..7 and turns 3..6","standardization":"global population standard deviation per descriptor family","angle_distance":"wrapped circular difference","combined_score":"sqrt((mean standardized ratio error squared + mean standardized circular angle error squared)/2)"},
 "scales":{"ratio_std":ratio_std,"turn_std":turn_std,"min_edge":min(d["min_edge"] for d in descriptors)},
 "normal":{"train_combined":stats([x["train"]["combined"] for x in main]),"test_combined":stats([x["test"]["combined"] for x in main]),"test_ratio":stats([x["test"]["ratio"] for x in main]),"test_turn":stats([x["test"]["turn"] for x in main])},
 "shuffled_point_order":{"train_combined":stats([x["train"]["combined"] for x in shuffled]),"test_combined":stats([x["test"]["combined"] for x in shuffled]),"test_ratio":stats([x["test"]["ratio"] for x in shuffled]),"test_turn":stats([x["test"]["turn"] for x in shuffled])},
 "first_candidate":{"test_combined":stats([x["combined"] for x in first]),"test_ratio":stats([x["ratio"] for x in first]),"test_turn":stats([x["turn"] for x in first])},
 "matched_pairs":pairs,"paired_comparison":{"normal_holdout_better_than_shuffled_count":sum(1 for x,y in zip(main,shuffled) if x["test"]["combined"]<y["test"]["combined"]),"anchor_count":len(pairs),"normal_holdout_better_than_shuffled_fraction":sum(1 for x,y in zip(main,shuffled) if x["test"]["combined"]<y["test"]["combined"])/len(pairs)}}
out=ROOT/"data"/"exp-234-intrinsic-geometry-recurrence.json"
out.write_text(json.dumps(result,indent=2)+"\n")
print(json.dumps({k:v for k,v in result.items() if k!="matched_pairs"},indent=2))
print(f"wrote {out} with {len(pairs)} anchor matches")
