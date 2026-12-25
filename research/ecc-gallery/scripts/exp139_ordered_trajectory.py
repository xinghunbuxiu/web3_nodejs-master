#!/usr/bin/env python3
"""EXP-139: test whether consecutive scalar multiples form a spatially local path."""
import json, math, random
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-136-visible-plane.json").read_text())
p=int(src["field_prime"],16)
pts=[(int(q["x"],16)/p,int(q["y"],16)/p) for q in src["points"]]
def dist(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
steps=[dist(pts[i-1],pts[i]) for i in range(1,len(pts))]
observed=sum(steps)/len(steps)
rng=random.Random(20261225)
permutation_means=[]
for _ in range(1000):
    order=list(pts); rng.shuffle(order)
    permutation_means.append(sum(dist(order[i-1],order[i]) for i in range(1,len(order)))/(len(order)-1))
permutation_means.sort()
null_mean=sum(permutation_means)/len(permutation_means)
null_sd=math.sqrt(sum((x-null_mean)**2 for x in permutation_means)/len(permutation_means))
rank=sum(x<=observed for x in permutation_means)
# Count strict intersections between non-adjacent segments in the ordered polyline.
def orient(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def intersects(a,b,c,d):
    o1,o2,o3,o4=orient(a,b,c),orient(a,b,d),orient(c,d,a),orient(c,d,b)
    return o1*o2<0 and o3*o4<0
crossings=0; tested=0
for i in range(len(pts)-1):
    for j in range(i+2,len(pts)-1):
        tested+=1
        if intersects(pts[i],pts[i+1],pts[j],pts[j+1]): crossings+=1
def quantile(a,q): return a[min(len(a)-1,max(0,int(q*(len(a)-1))))]
summary={
 "point_count":len(pts),"ordered_segments":len(steps),
 "ordered_mean_step":observed,"ordered_median_step":sorted(steps)[len(steps)//2],
 "ordered_min_step":min(steps),"ordered_max_step":max(steps),
 "permutation_trials":len(permutation_means),"seed":20261225,
 "permutation_mean_step":null_mean,"permutation_sd":null_sd,
 "permutation_p025":quantile(permutation_means,.025),
 "permutation_p975":quantile(permutation_means,.975),
 "observed_percentile":rank/len(permutation_means),
 "observed_to_null_ratio":observed/null_mean,
 "strict_nonadjacent_crossings":crossings,
 "nonadjacent_segment_pairs":tested,
 "crossing_rate":crossings/tested
}
out={"schema":"ecc-exp139-ordered-trajectory/v1","source":"EXP-136: kG, k=1..1024","projection":"u=x/p, v=y/p","null_model":"1000 random permutations of the same 1024 projected points; seed 20261225","summary":summary,
"interpretation":["The mean step between kG and (k+1)G is almost the same as the mean step after randomly shuffling the same points.","The scalar-multiple order therefore does not produce a spatially local, smooth path in this projection.","Connecting the points in k order creates a long zig-zag polyline; the crossings count describes that drawing, not a new ECC curve."]}
(ROOT/"data"/"exp-139-ordered-trajectory.json").write_text(json.dumps(out,separators=(",",":"))+"\n")
md=["# EXP-139 — 按 k 顺序连接后，是否形成连续轨迹？","",
"## 先说结论","",
"把 G、2G、…、1024G 按 k 顺序连起来，得到的是跨越平面的长折线，不是平滑椭圆弧。相邻点的平均屏幕距离几乎和随机打乱点序后的结果相同，说明 k 顺序没有带来明显的空间邻近性。","",
"## 数据","",
f"- 点数：{len(pts)}；连接线段：{len(steps)}",
f"- 按 k 顺序的平均相邻距离：{observed:.6f}",
f"- 随机打乱点序（1000 次）的平均相邻距离：{null_mean:.6f}",
f"- 随机基线标准差：{null_sd:.6f}",
f"- 随机基线 2.5%–97.5% 区间：{quantile(permutation_means,.025):.6f}–{quantile(permutation_means,.975):.6f}",
f"- 观测值在随机排列中的百分位：{rank/len(permutation_means):.1%}",
f"- 观测值 / 随机基线：{observed/null_mean:.6f}",
f"- 非相邻线段严格交叉：{crossings:,} / {tested:,}（{crossings/tested:.2%}）","",
"## 解释","",
"如果 kG 的投影顺序形成局部连续轨迹，那么 kG 到 (k+1)G 的距离应该显著小于同一批点随机配对/随机排序的距离。本次 1000 次随机排列对照没有出现这种优势。","",
"交叉数只描述把点按顺序用直线连接后的折线形态；它不是椭圆曲线的群性质，也不代表私钥信息。","",
"本实验使用同一批真实点做随机排列对照，避免把点集分布差异误当成顺序效应。",""]
(ROOT/"reports"/"exp-139-ordered-trajectory.md").write_text("\n".join(md)+"\n")
page=(ROOT/"index.html").read_text()
nav='<button class="nav" data-id="exp138"><span class="num">138</span><span><strong>投影点云的几何检验</strong><small>网格占用 / 相关性 / 曲线拟合</small></span></button>'
newnav='<button class="nav" data-id="exp139"><span class="num">139</span><span><strong>按标量顺序连接的轨迹检验</strong><small>相邻距离 / 随机排列对照 / 交叉</small></span></button>'
if newnav not in page:
    if nav not in page: raise SystemExit("EXP-138 nav missing")
    page=page.replace(nav,nav+newnav,1)
section=f"""
<section class="experiment" id="exp139">
<div class="panel">
<h2>实验 139 · 按 k 顺序连接后，是否形成连续轨迹？</h2>
<p>把 G、2G、…、1024G 按 k 顺序连起来，得到的是跨越平面的长折线，不是平滑椭圆弧。</p>
<div class="grid">
<div class="metric"><b>{observed:.4f}</b><span>k 顺序平均相邻距离</span></div>
<div class="metric"><b>{null_mean:.4f}</b><span>随机排列平均相邻距离</span></div>
<div class="metric"><b>{rank/len(permutation_means):.1%}</b><span>随机排列中的百分位</span></div>
<div class="metric"><b>{crossings:,}</b><span>非相邻线段交叉数</span></div>
</div>
<p>观测值与随机排列的差异只有 {(observed/null_mean-1)*100:.2f}%。如果 k 顺序有明显的空间连续性，观测距离应明显低于随机排列基线；本次没有观察到这种现象。</p>
<h3>随机排列对照</h3>
<p>对同一批 1024 个点随机打乱顺序 1000 次，随机平均相邻距离为 {null_mean:.6f}，标准差 {null_sd:.6f}，中央 95% 区间 {quantile(permutation_means,.025):.6f}–{quantile(permutation_means,.975):.6f}。</p>
<p>交叉数只描述按顺序画出的折线，不是 ECC 群性质。</p>
<p class="muted"><a href="./data/exp-139-ordered-trajectory.json">完整统计 JSON</a> · <a href="./reports/exp-139-ordered-trajectory.md">研究报告</a> · <a href="#exp136">查看 1024 点投影</a></p>
</div></section>
"""
if '<section class="experiment" id="exp139">' in page:
    a=page.index('<section class="experiment" id="exp139">'); b=page.index("</section>",a)+10; page=page[:a]+section.strip()+page[b:]
else: page=page.replace("</body></html>",section+"\n</body></html>")
(ROOT/"index.html").write_text(page)
print(json.dumps(summary))
