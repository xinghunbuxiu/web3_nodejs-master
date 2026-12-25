#!/usr/bin/env python3
import json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-136-visible-plane.json").read_text())
p=int(src["field_prime"],16)
pts=[(int(q["x"],16)/p,int(q["y"],16)/p) for q in src["points"]]
n=len(pts)
mx=sum(x for x,y in pts)/n; my=sum(y for x,y in pts)/n
vx=sum((x-mx)**2 for x,y in pts)/n; vy=sum((y-my)**2 for x,y in pts)/n
cov=sum((x-mx)*(y-my) for x,y in pts)/n
corr=cov/math.sqrt(vx*vy)
def fit(deg):
    m=deg+1
    a=[[0.0]*m for _ in range(m)]; b=[0.0]*m
    for x,y in pts:
        z=[x**i for i in range(m)]
        for i in range(m):
            b[i]+=z[i]*y
            for j in range(m): a[i][j]+=z[i]*z[j]
    # Gaussian elimination with partial pivoting
    for i in range(m):
        pivot=max(range(i,m),key=lambda j:abs(a[j][i]))
        a[i],a[pivot]=a[pivot],a[i]; b[i],b[pivot]=b[pivot],b[i]
        d=a[i][i]
        for k in range(i,m): a[i][k]/=d
        b[i]/=d
        for j in range(m):
            if j==i: continue
            f=a[j][i]
            for k in range(i,m): a[j][k]-=f*a[i][k]
            b[j]-=f*b[i]
    sse=sum((y-sum(b[i]*x**i for i in range(m)))**2 for x,y in pts)
    sst=sum((y-my)**2 for x,y in pts)
    return {"degree":deg,"coefficients_low_to_high":b,"r_squared":1-sse/sst}
def deciles(axis):
    out=[0]*10
    for x,y in pts: out[min(9,int((x if axis=="x" else y)*10))]+=1
    return out
grid={}
for x,y in pts:
    key=(min(15,int(x*16)),min(15,int(y*16)))
    grid[key]=grid.get(key,0)+1
fits=[fit(i) for i in (1,2,3,5)]
summary={"point_count":n,"mean_x":mx,"mean_y":my,"std_x":math.sqrt(vx),"std_y":math.sqrt(vy),
"pearson_xy":corr,"grid_16x16":{"occupied_cells":len(grid),"total_cells":256,"empty_cells":256-len(grid),"max_points_in_cell":max(grid.values()),"cell_counts":sorted(grid.values())},
"x_decile_counts":deciles("x"),"y_decile_counts":deciles("y"),"polynomial_fits_y_of_x":fits}
out={"schema":"ecc-exp138-projection-geometry/v1","source":"EXP-136: kG for k=1..1024, secp256k1","normalization":"u=x/p, v=y/p","question":"Does the projected cloud lie near one simple real curve y=f(x)?","summary":summary,
"interpretation":["The finite-field curve defines discrete points modulo p; it is not a continuous real ellipse.","The normalized cloud occupies almost the entire unit square, rather than tracing one narrow continuous arc.","Low polynomial R-squared means low-degree y=f(x) curves do not explain the point cloud. This is a descriptive test, not a proof about every possible algebraic curve."]}
(ROOT/"data"/"exp-138-projection-geometry.json").write_text(json.dumps(out,separators=(",",":"))+"\n")
md=["# EXP-138 — 投影点云是否形成一条普通实曲线？","",
"## 先说结论","",
"这 1,024 个点投影到单位正方形后，呈现的是铺满平面的点云，不是一条窄的连续椭圆弧。有限域椭圆曲线是模 p 的离散点集合，不等于实数域上的连续椭圆曲线。",
"","## 数据","",f"- 点数：{n}（kG，k=1..{n}）",f"- x 均值：{mx:.6f}；y 均值：{my:.6f}",f"- x 标准差：{math.sqrt(vx):.6f}；y 标准差：{math.sqrt(vy):.6f}",f"- x/y Pearson 相关系数：{corr:.6f}",
f"- 16×16 网格占用：{len(grid)}/256；空格：{256-len(grid)}；单格最多：{max(grid.values())} 个点",
"","### 十等分区间点数","", "| 区间 | x 计数 | y 计数 |","|---|---:|---:|"]
for i,(a,b) in enumerate(zip(deciles("x"),deciles("y"))): md.append(f"| {i/10:.1f}–{(i+1)/10:.1f} | {a} | {b} |")
md += ["","### 多项式曲线 y=f(x) 拟合","", "| 次数 | R² |","|---:|---:|"]
for f in fits: md.append(f"| {f['degree']} | {f['r_squared']:.6f} |")
md += ["","## 解释","",
"线性、二次、三次和五次 y=f(x) 拟合的 R² 都很低，说明这些简单单值曲线无法解释点云。x/y 相关性也很弱。这里的 R² 只衡量指定拟合族，不代表不存在任何隐式代数关系。",
"","真正的有限域关系仍然是 y²≡x³+7 (mod p)。投影只是把每个有限域代表元放入单位正方形。若要得到普通实椭圆曲线，需要额外定义另一种连续模型；不能从这 1,024 个点的外观直接宣布存在。",
"","本实验只做几何描述，不推断群距离、私钥或 ECDLP。",""]
(ROOT/"reports"/"exp-138-projection-geometry.md").write_text("\n".join(md)+"\n")
page=(ROOT/"index.html").read_text()
nav='<button class="nav" data-id="exp137"><span class="num">137</span><span><strong>投影平面的精确方程</strong><small>整数商 t / 1024 点逐点验证</small></span></button>'
newnav='<button class="nav" data-id="exp138"><span class="num">138</span><span><strong>投影点云的几何检验</strong><small>网格占用 / 相关性 / 曲线拟合</small></span></button>'
if newnav not in page:
    if nav not in page: raise SystemExit("EXP-137 nav missing")
    page=page.replace(nav,nav+newnav,1)
section=f"""
<section class="experiment" id="exp138">
<div class="panel">
<h2>实验 138 · 投影点云是否形成普通实曲线？</h2>
<p>先看结论：这 1,024 个真实 ECC 点投影后铺满单位正方形，不是在一条窄的连续椭圆弧上。有限域椭圆曲线不是实数域的连续椭圆曲线。</p>
<div class="grid">
<div class="metric"><b>{n:,}</b><span>真实 ECC 点</span></div>
<div class="metric"><b>{len(grid)}/256</b><span>16×16 网格占用</span></div>
<div class="metric"><b>{corr:.4f}</b><span>x/y 相关系数</span></div>
<div class="metric"><b>{fits[2]['r_squared']:.4f}</b><span>三次拟合 R²</span></div>
</div>
<h3>每个方向的十等分区间点数</h3>
<div class="table-wrap"><table><thead><tr><th>区间</th><th>x 点数</th><th>y 点数</th></tr></thead><tbody>
{''.join(f'<tr><td>{i/10:.1f}–{(i+1)/10:.1f}</td><td>{a}</td><td>{b}</td></tr>' for i,(a,b) in enumerate(zip(deciles("x"),deciles("y"))))}
</tbody></table></div>
<h3>普通函数曲线拟合 y=f(x)</h3>
<div class="table-wrap"><table><thead><tr><th>多项式次数</th><th>R²</th></tr></thead><tbody>
{''.join(f'<tr><td>{f["degree"]}</td><td>{f["r_squared"]:.6f}</td></tr>' for f in fits)}
</tbody></table></div>
<p>原始方程仍是 y² ≡ x³ + 7 (mod p)。拟合 R² 很低，只能说明这些低次单值曲线不能解释点云，不代表不存在其他隐式关系。</p>
<p class="muted"><a href="./data/exp-138-projection-geometry.json">完整统计 JSON</a> · <a href="./reports/exp-138-projection-geometry.md">研究报告</a> · <a href="#exp136">返回真实点云图</a></p>
</div></section>
"""
start=page.find('<section class="experiment" id="exp138">')
if start>=0:
    end=page.find("</section>",start)+len("</section>")
    page=page[:start]+section.strip()+page[end:]
else: page=page.replace("</body></html>",section+"\n</body></html>")
(ROOT/"index.html").write_text(page)
print(json.dumps(summary))
