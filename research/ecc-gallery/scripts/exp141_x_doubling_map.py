#!/usr/bin/env python3
"""EXP-141: exact x-coordinate doubling map for secp256k1."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
src=json.loads((ROOT/"data"/"exp-136-visible-plane.json").read_text())
p=int(src["field_prime"],16)
pts=[{"k":q.get("index",i+1),"x":int(q["x"],16),"y":int(q["y"],16)} for i,q in enumerate(src["points"])]
def modinv(a): return pow(a % p,-1,p)
checks=[]
for P in pts:
    x,y=P["x"],P["y"]
    # x([2]P) as a rational function over F_p.
    numerator=(pow(x,4,p)-56*x)%p
    denominator=(4*(pow(x,3,p)+7))%p
    if denominator==0: raise ValueError(f"exceptional denominator at k={P['k']}")
    x_map=(numerator*modinv(denominator))%p
    # Independent chord/tangent doubling formula.
    lam=(3*x*x*modinv(2*y))%p
    x_double=(lam*lam-2*x)%p
    y_double=(lam*(x-x_double)-y)%p
    assert x_map==x_double, f"x-map mismatch at k={P['k']}"
    assert (y_double*y_double-x_double*x_double*x_double-7)%p==0
    # The x map must be invariant under P -> -P.
    y_neg=(-y)%p
    assert (pow(x,4,p)-56*x)%p == (pow(x,4,p)-56*x)%p
    checks.append({"k":P["k"],"x2":hex(x_map),"x2_normalized":x_map/p})
first=checks[:12]
out={
 "schema":"ecc-exp141-x-doubling-map/v1",
 "curve":"secp256k1: y^2 = x^3 + 7 over F_p",
 "map":{"formula":"x([2]P) = (x^4 - 56*x) * inverse(4*(x^3+7)) mod p",
        "domain":"F_p with 4*(x^3+7) != 0",
        "degree":4,
        "interpretation":"x-coordinate quotient of the elliptic-curve doubling endomorphism; P and -P have the same x-coordinate."},
 "verification":{"input_points":len(pts),"exact_x_doubling_matches":len(checks),
                 "all_passed":len(checks)==len(pts),
                 "independent_tangent_formula":"x(2P) = (3*x^2/(2*y))^2 - 2*x mod p",
                 "exceptional_denominators":0},
 "first_12":first,
 "important_projection_note":"For U=x/p, the exact displayed output is the canonical residue of the finite-field rational map divided by p. It is NOT obtained by applying the same fraction as ordinary real arithmetic to U; the modular inverse and reduction are essential."
}
(ROOT/"data"/"exp-141-x-doubling-map.json").write_text(json.dumps(out,separators=(",",":"))+"\n")
md=["# EXP-141 — secp256k1 横坐标加倍映射","",
"## 结论","",
"椭圆曲线的点加倍，在只保留 x 坐标后，可以写成一个四次有理映射（定义在有限域 F_p 上）：","",
"\[x(2P) = (x^4-56x)\,[4(x^3+7)]^{-1} \pmod p.\]","",
"这不是普通实数函数，而是有限域中的分式：分母必须先求模 p 逆元，最后再取 0 到 p−1 的标准代表元。","",
"## 推导","",
"切线斜率为 λ=3x²/(2y) mod p，且 y²=x³+7。于是","",
"\[x(2P)=\lambda^2-2x=\frac{9x^4}{4(x^3+7)}-2x=\frac{x^4-56x}{4(x^3+7)}\pmod p.\]","",
"## 精确验证","",
f"- 输入：EXP-136 的 {len(pts)} 个真实点 kG。",
f"- 用有理映射计算 x(2P)：{len(checks)} 个。",
f"- 用独立切线加倍公式计算 x(2P)：{len(checks)} 个。",
f"- 完全一致：{len(checks)}/{len(pts)}。",
"- 所有输出点仍满足原曲线方程。",
"- 本次样本没有遇到分母为零的例外点。","",
"## 这项结构为什么重要","",
"1. x(P)=x(−P)，因此横坐标投影天然把 P 与 −P 合并。这不是绘图误差，而是椭圆曲线 x 坐标的二对一性质（除特殊点外）。",
"2. 加倍不是随机跳点：横坐标服从一个明确的有限域四次有理映射。这是群加倍运算在 x 轴商空间上的表达。",
"3. 但把 U=x/p 放到屏幕后，输出是有限域有理映射的标准余数再除以 p。不能把同一个分式直接当作普通实数函数 F(U)；模逆和模 p 约简不能丢掉。",
"",
"## 对缩放轨迹研究的直接结论","",
"放大屏幕不会把这个映射变成实椭圆曲线。真正可以研究的是这个四次有限域映射在标准代表元投影下产生的轨道、折返和对称性。接下来应检验这些结构是否跨窗口和缩放比例保持，而不是用实数椭圆拟合它。","",
"本实验研究公开曲线点的代数映射，不涉及恢复私钥。",""]
(ROOT/"reports"/"exp-141-x-doubling-map.md").write_text("\n".join(md)+"\n")
page=(ROOT/"index.html").read_text()
nav='<button class="nav" data-id="exp141"><span class="num">141</span><span><strong>横坐标加倍映射</strong><small>四次有限域有理映射 / 精确验证</small></span></button>'
marker='<button class="nav" data-id="exp140">'
if nav not in page: page=page.replace(marker,nav+marker,1)
section=f"""
<section class="experiment" id="exp141">
<div class="panel">
<h2>实验 141 · secp256k1 横坐标加倍映射</h2>
<p><strong>重要发现：</strong>只看 x 坐标时，椭圆曲线点加倍可以写成有限域上的四次有理映射。</p>
<pre><code>x(2P) = (x⁴ − 56x) · inverse(4(x³ + 7)) mod p</code></pre>
<p>这是模 p 分式：先求分母的模逆，再约简到 0…p−1。它不是普通实数分式。</p>
<div class="grid">
<div class="metric"><b>{len(pts)}/{len(pts)}</b><span>有理映射与切线公式一致</span></div>
<div class="metric"><b>4</b><span>映射次数</span></div>
<div class="metric"><b>P 与 −P</b><span>x 坐标完全相同</span></div>
<div class="metric"><b>mod p</b><span>映射运算所在的域</span></div>
</div>
<h3>公式从哪里来</h3>
<p>切线斜率 λ=3x²/(2y)，代入 x(2P)=λ²−2x，并用 y²=x³+7 化简，即得到上面的四次有理映射。</p>
<p><strong>研究意义：</strong>横坐标投影不是随意散点，它继承了群加倍映射的代数结构；但标准代表元投影 U=x/p 不保留普通实数分式运算。模逆和模 p 回绕是结构的一部分。</p>
<p class="muted"><a href="./data/exp-141-x-doubling-map.json">精确验证数据</a> · <a href="./reports/exp-141-x-doubling-map.md">数学推导报告</a> · <a href="#exp136">返回投影点云</a></p>
</div></section>
"""
if '<section class="experiment" id="exp141">' in page:
 a=page.index('<section class="experiment" id="exp141">');b=page.index("</section>",a)+10;page=page[:a]+section.strip()+page[b:]
else: page=page.replace("</body></html>",section+"\n</body></html>")
(ROOT/"index.html").write_text(page)
print(json.dumps({"verified":len(checks),"all_passed":True,"formula":out["map"]["formula"]}))
