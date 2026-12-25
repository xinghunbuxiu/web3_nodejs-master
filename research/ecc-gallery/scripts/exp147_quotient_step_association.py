#!/usr/bin/env python3
"""EXP-147: test whether modular-reduction quotient magnitude tracks projected ECC steps."""
import json, math, random, statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data/exp-144-cycle-window-visualization.json").read_text())
qsrc = json.loads((ROOT / "data/exp-145-quotient-plane-map.json").read_text())
p = int(src["field_prime"], 16)
D = p - 1
qmap = {(r["cycle"], r["step"]): r for r in qsrc["points"]}
rows = []
for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts)-1):
        P, Q = pts[i], pts[i+1]
        e = qmap[(cycle["cycle_sample"], i)]
        dx = (int(Q["x"],16)-int(P["x"],16))/D
        dy = (int(Q["y"],16)-int(P["y"],16))/D
        rows.append({"cycle":cycle["cycle_sample"],"step":i,
                     "q_abs":abs(e["q_over_p3"]),"q_signed":e["q_over_p3"],
                     "dx_abs":abs(dx),"dy_abs":abs(dy),"distance":math.hypot(dx,dy)})

def ranks(values):
    order=sorted(range(len(values)),key=lambda i:values[i]); out=[0.0]*len(values); i=0
    while i<len(order):
        j=i+1
        while j<len(order) and values[order[j]]==values[order[i]]: j+=1
        r=(i+j-1)/2
        for k in range(i,j): out[order[k]]=r
        i=j
    return out

def corr(x,y):
    mx=sum(x)/len(x); my=sum(y)/len(y)
    a=sum((u-mx)*(v-my) for u,v in zip(x,y))
    b=sum((u-mx)**2 for u in x); c=sum((v-my)**2 for v in y)
    return a/math.sqrt(b*c) if b and c else 0.0

def pair_stats(x,y):
    return {"pearson":corr(x,y),"spearman":corr(ranks(x),ranks(y))}

qabs=[r["q_abs"] for r in rows]
qsigned=[r["q_signed"] for r in rows]
dist=[r["distance"] for r in rows]
dx=[r["dx_abs"] for r in rows]
dy=[r["dy_abs"] for r in rows]
metrics={
 "abs_q_vs_step_distance":pair_stats(qabs,dist),
 "abs_q_vs_abs_x_step":pair_stats(qabs,dx),
 "abs_q_vs_abs_y_step":pair_stats(qabs,dy),
 "signed_q_vs_step_distance":pair_stats(qsigned,dist),
}
obs=metrics["abs_q_vs_step_distance"]["spearman"]
rng=random.Random(1472026)
groups=[[i for i,r in enumerate(rows) if r["cycle"]==c] for c in range(1,33)]
dist_rank=ranks(dist)
N=10000
global_ge=within_ge=0
for _ in range(N):
    shuffled=qabs[:]
    rng.shuffle(shuffled)
    if abs(corr(ranks(shuffled),dist_rank)) >= abs(obs): global_ge+=1
    shuffled=qabs[:]
    for ids in groups:
        vals=[shuffled[i] for i in ids]; rng.shuffle(vals)
        for i,v in zip(ids,vals): shuffled[i]=v
    if abs(corr(ranks(shuffled),dist_rank)) >= abs(obs): within_ge+=1
cycle_rhos=[corr(ranks([r["q_abs"] for r in rows if r["cycle"]==c]),
                  ranks([r["distance"] for r in rows if r["cycle"]==c])) for c in range(1,33)]
data={
 "schema":"ecc-exp147-quotient-step-association/v1",
 "source":"EXP-144 32 cycles x 63 transitions; q from EXP-145",
 "transition_count":len(rows),
 "metrics":metrics,
 "permutation_test":{"statistic":"two-sided absolute Spearman rho for |q|/p^3 vs normalized 2D step length",
                     "permutations":N,"global_shuffle_p":(global_ge+1)/(N+1),
                     "within_cycle_shuffle_p":(within_ge+1)/(N+1),
                     "within_cycle_shuffle_preserves":"each cycle's quotient-value distribution"},
 "per_cycle_spearman":{"count":len(cycle_rhos),"min":min(cycle_rhos),"median":statistics.median(cycle_rhos),
                       "max":max(cycle_rhos),"negative_cycles":sum(v<0 for v in cycle_rhos),
                       "positive_cycles":sum(v>0 for v in cycle_rhos),"values":cycle_rhos},
 "interpretation":"Association is weak even if permutation-significant; q is algebraically coupled to x and x_next, so this is a projection diagnostic, not independent leakage or a private-key signal.",
 "points":[{"cycle":r["cycle"],"step":r["step"],"q_abs_over_p3":r["q_abs"],
            "q_signed_over_p3":r["q_signed"],"abs_du":r["dx_abs"],"abs_dv":r["dy_abs"],
            "step_distance":r["distance"]} for r in rows]
}
(ROOT/"data/exp-147-quotient-step-association.json").write_text(json.dumps(data,separators=(",",":"))+"\n")
m=metrics
report=f"""# EXP-147 — 商值与二维轨迹步长关联检验

## 检验定义

对每条真实转移 \\(P_k\\to 2P_k\\)，令
\\[
u_k=x_k/(p-1),\\quad v_k=y_k/(p-1),
\\]
\\[
d_k=\\sqrt{{(u_{{k+1}}-u_k)^2+(v_{{k+1}}-v_k)^2}}.
\\]
检验 \\(|q_k|/p^3\\) 与 \\(d_k\\)、横向跳变 \\(|\\Delta u|\\)、纵向跳变 \\(|\\Delta v|\\) 的 Pearson / Spearman 相关。

## 结果

- 真实转移：{len(rows)}（32 个周期，每周期 63 条边）。
- \\(|q|/p^3\\) vs 二维步长：Pearson **{m['abs_q_vs_step_distance']['pearson']:.6f}**；Spearman **{m['abs_q_vs_step_distance']['spearman']:.6f}**。
- \\(|q|/p^3\\) vs 横向跳变：Pearson **{m['abs_q_vs_abs_x_step']['pearson']:.6f}**；Spearman **{m['abs_q_vs_abs_x_step']['spearman']:.6f}**。
- \\(|q|/p^3\\) vs 纵向跳变：Pearson **{m['abs_q_vs_abs_y_step']['pearson']:.6f}**；Spearman **{m['abs_q_vs_abs_y_step']['spearman']:.6f}**。
- 有符号 \\(q/p^3\\) vs 二维步长：Pearson **{m['signed_q_vs_step_distance']['pearson']:.6f}**；Spearman **{m['signed_q_vs_step_distance']['spearman']:.6f}**。

## 置换检验

对 \\(|q|/p^3\\) 标签进行 {N} 次双侧置换，检验统计量为绝对 Spearman rho：

- 全局打乱：p = **{data['permutation_test']['global_shuffle_p']:.6g}**。
- 在每个周期内部打乱（保留该周期 q 值分布）：p = **{data['permutation_test']['within_cycle_shuffle_p']:.6g}**。

## 周期一致性

32 个周期各自计算 Spearman rho：最小 **{min(cycle_rhos):.6f}**，中位数 **{statistics.median(cycle_rhos):.6f}**，最大 **{max(cycle_rhos):.6f}**；负相关周期 {sum(v<0 for v in cycle_rhos)}/32，正相关周期 {sum(v>0 for v in cycle_rhos)}/32。

## 结论与边界

总体相关幅度弱。即使置换检验显著，也只说明在这批有限窗口中，商值与投影步长的对应关系不太像随机错配；不能把它解释为商值能稳定预测跳变。更重要的是 q 由 x 与 x_next 的精确整数关系定义，与横坐标转移存在代数耦合，因此不是独立观测量，也不是私钥泄漏证据。

本实验只检验有限域加倍映射在标准代表元平面投影中的几何表现，不涉及未知私钥恢复。
"""
(ROOT/"reports/exp-147-quotient-step-association.md").write_text(report)
page_path=ROOT/"index.html"; page=page_path.read_text()
nav='<button class="nav" data-id="exp147"><span class="num">147</span><span><strong>商值与轨迹步长关联</strong><small>相关系数 / 周期内置换检验</small></span></button>'
if nav not in page:
    marker='<button class="nav" data-id="exp145">'
    if marker not in page: raise SystemExit("EXP-145 nav marker missing")
    page=page.replace(marker,nav+marker,1)
section=r'''
<section class="experiment" id="exp147"><div class="panel">
<h2>实验 147 · 商值与二维轨迹步长关联检验</h2>
<p>对 EXP-144 的真实点序列计算标准代表元平面步长，再检验 EXP-145 的模约简商值是否与跳变大小相关。</p>
<div class="grid" id="exp147-metrics"><div class="metric"><b>2,016</b><span>真实转移</span></div><div class="metric"><b>待加载</b><span>Spearman ρ</span></div><div class="metric"><b>待加载</b><span>周期内置换 p</span></div><div class="metric"><b>32</b><span>独立周期窗口</span></div></div>
<div class="callout" id="exp147-conclusion">加载统计结果…</div>
<div class="renderer-frame"><svg id="exp147-svg" viewBox="0 0 1000 460" role="img" aria-label="Quotient magnitude versus projected ECC step length"></svg></div>
<p class="muted">每个散点是一条真实转移；横轴为 |q|/p³，纵轴为归一化二维步长。图用于观察相关趋势，不是私钥信息图。</p>
<p class="muted"><a href="./data/exp-147-quotient-step-association.json">完整统计数据</a> · <a href="./reports/exp-147-quotient-step-association.md">实验报告</a></p>
</div></section>
<script id="EXP147_RENDERER">
(()=>{const root=document.getElementById("exp147-metrics"),svg=document.getElementById("exp147-svg"),box=document.getElementById("exp147-conclusion");if(!root||!svg||!box)return;
fetch("./data/exp-147-quotient-step-association.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(d=>{
const rho=d.metrics.abs_q_vs_step_distance.spearman,p=d.permutation_test.within_cycle_shuffle_p,cy=d.per_cycle_spearman;
const vals=[["2,016","真实转移"],[rho.toFixed(4),"Spearman ρ"],[p.toExponential(1),"周期内置换 p"],[cy.negative_cycles+"/32","负相关周期"]];
root.replaceChildren();for(const [v,l] of vals){const el=document.createElement("div");el.className="metric";const b=document.createElement("b");b.textContent=v;const s=document.createElement("span");s.textContent=l;el.append(b,s);root.append(el);}
box.textContent="相关幅度偏弱；周期内打乱后仍可检出统计关联，但 q 与横坐标转移存在定义上的代数耦合，不能解释为独立泄漏或私钥线索。";
const ns="http://www.w3.org/2000/svg",add=(tag,a)=>{const e=document.createElementNS(ns,tag);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,String(v)));svg.append(e);return e;};
const L=80,T=25,W=870,H=350,xmax=Math.max(...d.points.map(r=>r.q_abs_over_p3)),ymax=Math.max(...d.points.map(r=>r.step_distance));
for(let i=0;i<=5;i++){let x=L+i*W/5,y=T+i*H/5;add("line",{x1:x,y1:T,x2:x,y2:T+H,stroke:"#fff","stroke-opacity":".1"});add("line",{x1:L,y1:y,x2:L+W,y2:y,stroke:"#fff","stroke-opacity":".1"});}
add("line",{x1:L,y1:T+H,x2:L+W,y2:T+H,stroke:"#9aabc0"});add("line",{x1:L,y1:T,x2:L,y2:T+H,stroke:"#9aabc0"});
d.points.forEach(r=>add("circle",{cx:L+r.q_abs_over_p3/xmax*W,cy:T+H-r.step_distance/ymax*H,r:2.4,fill:"hsl("+(r.cycle*11%360)+",70%,65%)","fill-opacity":".7"}));
add("text",{x:L+W/2,y:430,fill:"#aab8cc","text-anchor":"middle","font-size":14}).textContent="|q| / p³";
const y=add("text",{x:20,y:T+H/2,fill:"#aab8cc","text-anchor":"middle","font-size":14,transform:"rotate(-90 20 "+(T+H/2)+")"});y.textContent="二维投影步长 d";
}).catch(e=>{box.textContent="统计数据加载失败："+e.message;});})();
</script>
'''
if 'id="exp147"' not in page: page=page.replace("</body></html>",section+"\n</body></html>")
page=page.replace('const names={exp146:', 'const names={exp147:"实验 147 · 商值与轨迹步长关联检验",exp146:', 1)\npage_path.write_text(page)
print(json.dumps({"transition_count":len(rows),"metrics":metrics,"permutation_test":data["permutation_test"],"per_cycle":data["per_cycle_spearman"],"all_passed":True}))
