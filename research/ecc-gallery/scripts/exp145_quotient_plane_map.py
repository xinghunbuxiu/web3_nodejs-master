#!/usr/bin/env python3
"""EXP-145: exact quotient-aware real-plane form of the ECC x-doubling map."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-144-cycle-window-visualization.json").read_text())
p = int(src["field_prime"], 16)
n = int(src["group_order"], 16)
D = p - 1
rows = []
quotients = set()
for cycle in src["cycles"]:
    pts = cycle["points"]
    for i in range(len(pts) - 1):
        x = int(pts[i]["x"], 16)
        xp = int(pts[i + 1]["x"], 16)
        den = (4 * (x**3 + 7)) % p
        assert den != 0
        expected = ((x**4 - 56*x) * pow(den, -1, p)) % p
        assert expected == xp, "x-doubling rational map mismatch"
        numerator = x**4 - 56*x - 4*(x**3 + 7)*xp
        q, rem = divmod(numerator, p)
        assert rem == 0
        quotients.add(q)
        rows.append({
            "cycle": cycle["cycle_sample"],
            "step": i,
            "u": x / D,
            "u_next": xp / D,
            "q_over_p3": q / (p**3),
            "q_hex": ("-" if q < 0 else "") + hex(abs(q)),
        })

assert len(rows) == 32 * 63
assert len(quotients) == len(rows)
qmin, qmax = min(quotients), max(quotients)
data = {
    "schema": "ecc-exp145-quotient-plane-map/v1",
    "curve": "secp256k1: y^2=x^3+7 mod p",
    "field_prime": hex(p),
    "denominator": "D=p-1",
    "source": "EXP-144: 32 cycles x 64 consecutive points",
    "transition_count": len(rows),
    "unique_integer_quotients": len(quotients),
    "divisibility_failures": 0,
    "quotient_signs": {
        "negative": sum(q < 0 for q in quotients),
        "zero": sum(q == 0 for q in quotients),
        "positive": sum(q > 0 for q in quotients),
    },
    "q_min_bits": abs(qmin).bit_length(),
    "q_max_bits": qmax.bit_length(),
    "exact_integer_relation": "x^4 - 56*x - 4*(x^3+7)*x_next = q*p",
    "normalized_relation": "u^4 - 56*u/D^3 - 4*(u^3+7/D^3)*u_next = q*p/D^4",
    "projection": "u=x/(p-1), u_next=x_next/(p-1); plot only, arithmetic remains modulo p",
    "points": rows,
}
(ROOT / "data" / "exp-145-quotient-plane-map.json").write_text(json.dumps(data, separators=(",", ":")) + "\n")
report = f"""# EXP-145 — 模约简商值与二维投影映射

## 精确关系

横坐标加倍映射为

\\[
x' \\equiv (x^4-56x)\\,[4(x^3+7)]^{-1}\\pmod p.
\\]

因此存在唯一整数商 \\(q\\)，满足

\\[
x^4-56x-4(x^3+7)x'=qp.
\\]

令 \\(D=p-1\\)、\\(u=x/D\\)、\\(u'=x'/D\\)，得到精确归一化关系

\\[
u^4-\\frac{{56u}}{{D^3}}-4\\left(u^3+\\frac{{7}}{{D^3}}\\right)u'
=\\frac{{qp}}{{D^4}}.
\\]

右侧的商值项不能删除。每次模约简都由自己的整数 \\(q\\) 记录。

## 验证结果

- 数据来源：EXP-144 的 32 个周期窗口。
- 转移数：{len(rows)}。
- 有限域加倍公式逐项匹配：{len(rows)}/{len(rows)}。
- 整数关系整除失败：0。
- 不同商值：{len(quotients)}。
- 商值负/零/正：{sum(q < 0 for q in quotients)}/{sum(q == 0 for q in quotients)}/{sum(q > 0 for q in quotients)}。
- 最小商绝对值位数：{abs(qmin).bit_length()}；最大正商位数：{qmax.bit_length()}。

## 结论

把坐标缩放到单位正方形后，映射并不会变成一条固定的普通实数有理曲线。精确的平面关系包含逐步变化的整数商 \\(q\\)。本实验把每次转移表示为 \\((u,u')\\) 平面上的点，并同时保留其商值，避免把模约简误当作连续实数运算。

本实验验证的是有限域加倍映射的精确投影表达，不提供未知私钥恢复方法。
"""
(ROOT / "reports" / "exp-145-quotient-plane-map.md").write_text(report)

page_path = ROOT / "index.html"
page = page_path.read_text()
nav = '<button class="nav" data-id="exp145"><span class="num">145</span><span><strong>模约简商值与平面映射</strong><small>精确商方程 / 2,016 次转移</small></span></button>'
if nav not in page:
    marker = '<button class="nav" data-id="exp144">'
    if marker not in page: raise SystemExit("EXP-144 nav marker missing")
    page = page.replace(marker, nav + marker, 1)
section = r"""
<section class="experiment" id="exp145">
<div class="panel">
<h2>实验 145 · 模约简商值与二维平面映射</h2>
<p>每个点表示一次真实横坐标加倍转移：横轴为归一化输入 u，纵轴为归一化输出 u′。颜色表示其所属的代数周期。</p>
<div class="grid">
<div class="metric"><b>2,016</b><span>真实加倍转移</span></div>
<div class="metric"><b>2,016</b><span>不同整数商 q</span></div>
<div class="metric"><b>0</b><span>整除验证失败</span></div>
<div class="metric"><b>32</b><span>周期标签</span></div>
</div>
<div class="callout">精确关系：x⁴ − 56x − 4(x³ + 7)x′ = qp。归一化后仍保留 q 项；q 不能被当作绘图误差删除。</div>
<div class="renderer-frame"><div class="muted" id="exp145-status">正在加载投影转移点…</div><svg id="exp145-svg" viewBox="0 0 1000 760" role="img" aria-label="ECC x doubling projected transition map"></svg></div>
<p class="muted">每个散点是一条转移记录，不是拟合曲线。切换周期颜色可以查看 32 个周期窗口在输入—输出平面上的分布。</p>
<div class="renderer-toolbar" id="exp145-controls"></div>
<p class="muted"><a href="./data/exp-145-quotient-plane-map.json">完整 2,016 条转移数据</a> · <a href="./reports/exp-145-quotient-plane-map.md">精确方程与验证报告</a></p>
</div>
</section>
<script id="EXP145_RENDERER">
(()=>{const svg=document.getElementById("exp145-svg"),status=document.getElementById("exp145-status"),controls=document.getElementById("exp145-controls");if(!svg||!status||!controls)return;
const ns="http://www.w3.org/2000/svg",color=i=>"hsl("+Math.round((i-1)*360/32)+",72%,65%)";
let rows=[],selected=0;
const add=(tag,a)=>{const e=document.createElementNS(ns,tag);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,String(v)));svg.appendChild(e);return e;};
function draw(){svg.replaceChildren();const L=72,T=30,W=880,H=650;
for(let i=0;i<=10;i++){const x=L+i*W/10,y=T+i*H/10;add("line",{x1:x,y1:T,x2:x,y2:T+H,stroke:"#fff","stroke-opacity":".08"});add("line",{x1:L,y1:y,x2:L+W,y2:y,stroke:"#fff","stroke-opacity":".08"});}
add("rect",{x:L,y:T,width:W,height:H,fill:"none",stroke:"#8193aa"});
add("text",{x:L+W/2,y:735,fill:"#aab8cc","text-anchor":"middle","font-size":14}).textContent="u = x / (p − 1)";
const yt=add("text",{x:20,y:T+H/2,fill:"#aab8cc","text-anchor":"middle","font-size":14,transform:"rotate(-90 20 "+(T+H/2)+")"});yt.textContent="u′ = x′ / (p − 1)";
rows.forEach(r=>{if(selected&&r.cycle!==selected)return;const cx=L+r.u*W,cy=T+(1-r.u_next)*H;add("circle",{cx,cy,r:2.8,fill:color(r.cycle),"fill-opacity":".88"});});
status.textContent="显示 "+(selected?"周期 "+selected:"全部 32 个周期")+"： "+(selected?rows.filter(r=>r.cycle===selected).length:rows.length)+" 次转移。";
}
async function init(){try{const r=await fetch("./data/exp-145-quotient-plane-map.json",{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const d=await r.json();if(d.schema!=="ecc-exp145-quotient-plane-map/v1"||d.transition_count!==2016)throw Error("数据校验失败");rows=d.points;
const all=document.createElement("button");all.textContent="全部 32 个周期";all.className="active";all.onclick=()=>{selected=0;controls.querySelectorAll("button").forEach(b=>b.classList.remove("active"));all.classList.add("active");draw();};controls.appendChild(all);
for(let i=1;i<=32;i++){const b=document.createElement("button");b.textContent=String(i).padStart(2,"0");b.onclick=()=>{selected=i;controls.querySelectorAll("button").forEach(x=>x.classList.remove("active"));b.classList.add("active");draw();};controls.appendChild(b);}
draw();}catch(e){status.textContent="加载失败："+e.message;}}
init();})();
</script>
"""
if '<section class="experiment" id="exp145">' not in page:
    page = page.replace("</body></html>", section + "\n</body></html>")
page_path.write_text(page)
print(json.dumps({"transition_count":len(rows),"unique_q":len(quotients),"all_passed":True}))
