#!/usr/bin/env python3
"""EXP-144: render short visible windows from all 32 exact x-doubling cycles."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
P = 2**256 - 2**32 - 977
N = int("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141", 16)
R = 1809251394333065553493296640760748560200586941860545380978205674086221273349
G = (0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798,
     0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8)

def add(A, B):
    if A is None: return B
    if B is None: return A
    x1,y1=A; x2,y2=B
    if x1 == x2 and (y1+y2) % P == 0: return None
    if A == B:
        if y1 == 0: return None
        m = 3*x1*x1*pow(2*y1, -1, P) % P
    else:
        m = (y2-y1)*pow((x2-x1) % P, -1, P) % P
    x3 = (m*m-x1-x2) % P
    return x3, (m*(x1-x3)-y1) % P

def mul(k):
    out=None; base=G
    while k:
        if k & 1: out=add(out,base)
        base=add(base,base); k >>= 1
    return out

def hx(v): return "0x"+format(v,"064x")

# One representative for each of the 32 cosets in F_n^*/{+/-}<2>.
seen={}
reps=[]
for k in range(1, N):
    value=pow(k,R,N)
    label=min(value, N-value)
    if label not in seen:
        seen[label]=k
        reps.append((k,label))
    if len(reps)==32: break
assert len(reps)==32
assert len({label for _,label in reps})==32

cycles=[]
all_x=set()
for idx,(seed,label) in enumerate(reps,1):
    point=mul(seed)
    assert point is not None
    path=[]
    for step in range(64):
        x,y=point
        assert (y*y-x*x*x-7) % P == 0
        assert x not in all_x, "different cycle windows unexpectedly intersect"
        all_x.add(x)
        path.append({"step":step,"x":hx(x),"y":hx(y)})
        point=add(point,point)
        assert point is not None
    cycles.append({"cycle_sample":idx,"seed_scalar":seed,"label":hx(label),"points":path})

data={
 "schema":"ecc-exp144-cycle-window-visualization/v1",
 "curve":"secp256k1: y^2=x^3+7 mod p",
 "field_prime":hx(P),"group_order":hx(N),
 "period":str(R),"cycle_count":32,"window_steps_per_cycle":64,
 "mapping":"(x(P),y(P)) -> (x(2P),y(2P)); displayed as u=x/(p-1), v=y/(p-1)",
 "cycle_equivalence":"k1 and k2 share a cycle iff k1^r = +/- k2^r (mod n), where r=ord_n(2)",
 "representative_selection":"smallest positive scalar encountered for each distinct canonical label min(k^r mod n, -k^r mod n)",
 "unique_sampled_points":len(all_x),"cycles":cycles
}
(ROOT/"data"/"exp-144-cycle-window-visualization.json").write_text(json.dumps(data,separators=(",",":"))+"\n")

md=[
"# EXP-144 — 32 个横坐标周期的二维窗口可视化","",
"## 本次绘制的是什么",
"",
"从全局 32 个周期中各取一个代表标量，按每个周期的真实加倍递推连续取 64 个 ECC 点。总计绘制 2,048 个真实曲线点。横纵坐标分别按 x/(p−1)、y/(p−1) 归一化到单位正方形；不对点做排序、拟合或人为平滑。","",
"## 周期身份标签",
"",
"令 r=ord_n(2)。标量 k 所属周期由 k^r mod n（忽略正负号）唯一标识。两个种子属于同一周期，当且仅当 k1^r ≡ ±k2^r (mod n)。本图为 32 个不同标签各选取一个最小正标量代表。","",
"## 结果与边界",
"",
"- 全局周期数：32。",
"- 每周期展示窗口：64 步；完整周期长度约 2^249，无法逐点绘制。",
"- 本图点数：2,048；逐点验证曲线方程。",
"- 32 条窗口互不相交；这不意味着它们在二维欧氏平面上彼此远离。",
"- 每条线只连接同一周期内相邻的加倍迭代点。连线是有限窗口可视化，不代表实数域连续曲线。",
"- 归一化只用于显示；所有运算仍在 F_p 上完成。",
"",
"本实验用于检查不同代数周期在标准二维投影中的可见形态，不涉及私钥恢复。",""
]
(ROOT/"reports"/"exp-144-cycle-window-visualization.md").write_text("\n".join(md))

page_path=ROOT/"index.html"
page=page_path.read_text()
nav='<button class="nav" data-id="exp144"><span class="num">144</span><span><strong>32 个周期的二维窗口图</strong><small>32 组代表 / 每组 64 步 / 真实曲线点</small></span></button>'
if nav not in page:
    marker='<button class="nav" data-id="exp143">'
    if marker not in page: raise SystemExit("EXP-143 nav marker missing")
    page=page.replace(marker,nav+marker,1)
section="""
<section class="experiment" id="exp144">
<div class="panel">
<h2>实验 144 · 32 个横坐标周期的二维窗口可视化</h2>
<p><strong>不是把点云按颜色随意分组：</strong>每种颜色对应一个由模群标签严格确定的周期。每个周期展示连续 64 次真实点加倍。</p>
<div class="grid">
<div class="metric"><b>32</b><span>代数周期代表</span></div>
<div class="metric"><b>64</b><span>每个周期展示步数</span></div>
<div class="metric"><b>2,048</b><span>真实曲线点</span></div>
<div class="metric"><b>0</b><span>跨周期样本点重合</span></div>
</div>
<div class="callout">周期标签：L(k)=min(kʳ mod n, −kʳ mod n)，r=ordₙ(2)。同一标签对应同一横坐标周期。图中坐标为 u=x/(p−1)、v=y/(p−1)，仅作显示归一化。</div>
<div class="renderer-toolbar">
<button id="exp144-path" class="active" type="button">显示 64 步连线</button>
<button id="exp144-cloud" type="button">只看散点</button>
<button id="exp144-z1" class="active" type="button">1× 全景</button>
<button id="exp144-z2" type="button">2×</button>
<button id="exp144-z4" type="button">4×</button>
<button id="exp144-z8" type="button">8×</button>
</div>
<div class="renderer-legend" id="exp144-legend"></div>
<div class="renderer-frame"><div class="muted" id="exp144-status">正在加载 32 个周期窗口…</div><svg id="exp144-svg" viewBox="0 0 1000 1000" role="img" aria-label="secp256k1 32 个加倍周期的二维窗口图"></svg></div>
<p class="muted">每条折线只连接同一周期的连续加倍点。放大围绕画面中心裁切，不会重新计算曲线，也不会改变点坐标。</p>
</div>
<div class="panel">
<h3>如何判断这张图</h3>
<ul>
<li>颜色不是空间聚类结果，而是 32 个代数周期标签。</li>
<li>每条线是有限域加倍映射的 64 步窗口，不是实数椭圆弧。</li>
<li>不同周期的窗口可以在二维投影中非常接近；欧氏接近不等于群周期相同。</li>
<li>64 步只是可视样本，不能代表 250-bit 周期的全貌。</li>
</ul>
<p class="muted"><a href="./data/exp-144-cycle-window-visualization.json">完整 2,048 点数据</a> · <a href="./reports/exp-144-cycle-window-visualization.md">数学与绘图说明</a> · <a href="#exp143">返回全局周期分解</a></p>
</div>
</section>
<script id="EXP144_RENDERER">
(()=>{const svg=document.getElementById("exp144-svg"),status=document.getElementById("exp144-status"),legend=document.getElementById("exp144-legend");if(!svg||!status||!legend)return;
const ns="http://www.w3.org/2000/svg",palette=i=>"hsl("+Math.round(i*360/32)+",72%,65%)";
let cycles=[],den=0n,mode="path",zoom=1;
const el=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));svg.appendChild(n);return n;};
function draw(){svg.replaceChildren();const pad=40,size=920;svg.setAttribute("viewBox","0 0 1000 1000");
for(let i=0;i<=10;i++){const q=pad+i*size/10;el("line",{x1:q,y1:pad,x2:q,y2:960,stroke:"#fff","stroke-opacity":".07"});el("line",{x1:pad,y1:q,x2:960,y2:q,stroke:"#fff","stroke-opacity":".07"});}
el("rect",{x:pad,y:pad,width:size,height:size,fill:"none",stroke:"#8193aa","stroke-width":"1.4"});
const sx=p=>pad+size/2+(Number(BigInt(p.x)*1000000n/den)/1000000-size/2)*zoom;
const sy=p=>pad+size/2+(size/2-Number(BigInt(p.y)*1000000n/den)/1000000-size/2)*zoom;
cycles.forEach((c,i)=>{const color=palette(i);if(mode==="path"){const d=c.points.map((p,j)=>(j?"L":"M")+sx(p).toFixed(2)+" "+sy(p).toFixed(2)).join(" ");el("path",{d,fill:"none",stroke:color,"stroke-width":"1.35","stroke-opacity":".82"});}
c.points.forEach((p,j)=>el("circle",{cx:sx(p),cy:sy(p),r:mode==="path"?1.9:2.6,fill:color,"fill-opacity":".9"}));});
status.textContent="已绘制 "+cycles.length+" 个代数周期窗口，共 "+(cycles.length*64).toLocaleString()+" 个真实点；"+(mode==="path"?"连续 64 步连线":"散点")+"；"+zoom+"× 中心缩放。";}
async function init(){try{const r=await fetch("./data/exp-144-cycle-window-visualization.json",{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const d=await r.json();if(d.schema!=="ecc-exp144-cycle-window-visualization/v1"||d.cycles.length!==32)throw Error("数据结构或周期数量不符");cycles=d.cycles;den=BigInt(d.field_prime)-1n;legend.innerHTML=cycles.map((c,i)=>'<span><i class="dot" style="background:'+palette(i)+'"></i>'+String(c.cycle_sample).padStart(2,"0")+' · k='+c.seed_scalar+'</span>').join("");draw();}catch(e){status.textContent="加载失败："+e.message;status.style.color="#ff9b8e";}}
const bind=(id,fn)=>document.getElementById(id).addEventListener("click",()=>{fn();draw();});
bind("exp144-path",()=>{mode="path";document.getElementById("exp144-path").classList.add("active");document.getElementById("exp144-cloud").classList.remove("active");});
bind("exp144-cloud",()=>{mode="cloud";document.getElementById("exp144-cloud").classList.add("active");document.getElementById("exp144-path").classList.remove("active");});
for(const z of [1,2,4,8])bind("exp144-z"+z,()=>{zoom=z;for(const q of [1,2,4,8])document.getElementById("exp144-z"+q).classList.toggle("active",q===z);});
init();})();
</script>
"""
if '<section class="experiment" id="exp144">' not in page:
    page=page.replace("</body></html>",section+"\n</body></html>")
page_path.write_text(page)
print(json.dumps({"cycles":32,"steps_per_cycle":64,"points":2048,"representatives":[k for k,_ in reps],"unique_labels":len(seen),"all_passed":True}))
