#!/usr/bin/env python3
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DATA_IN=ROOT/"data"/"exp-136-visible-plane.json"
DATA_OUT=ROOT/"data"/"exp-137-projection-equation.json"
REPORT=ROOT/"reports"/"exp-137-projection-equation.md"
INDEX=ROOT/"index.html"
src=json.loads(DATA_IN.read_text(encoding="utf-8"))
p=int(src["field_prime"],16); d=p-1
rows=[]; ts=[]; failures=[]
for q in src["points"]:
    x=int(q["x"],16); y=int(q["y"],16)
    numerator=x**3+7-y**2
    t,rem=divmod(numerator,p)
    # Exact projected relation: V^2 = d*U^3 + (7-t*p)/d^2,
    # with U=x/d and V=y/d. Cross-multiplication must reproduce y^2.
    lhs=y*y
    rhs=x**3+7-t*p
    if rem or lhs!=rhs: failures.append(q["index"])
    rows.append({"index":q["index"],"x":q["x"],"y":q["y"],"t":str(t),"t_hex":"0x"+format(t,"x")})
    ts.append(t)
if failures: raise SystemExit("projection equation validation failed: "+str(sorted(set(failures))))
unique=len(set(ts))
summary={"point_count":len(rows),"exact_identity_passed":len(rows),"failure_count":0,
         "t_distinct_count":unique,"t_min":str(min(ts)),"t_max":str(max(ts)),
         "t_min_hex":"0x"+format(min(ts),"x"),"t_max_hex":"0x"+format(max(ts),"x"),
         "t_bit_length_min":min(v.bit_length() for v in ts),"t_bit_length_max":max(v.bit_length() for v in ts),
         "curve":"y^2 = x^3 + 7 - t*p, where t=(x^3+7-y^2)/p; t is an integer quotient, not generally floor((x^3+7)/p)",
         "quotient_decomposition":"t=floor((x^3+7)/p)-floor(y^2/p), because x^3+7 and y^2 have the same residue modulo p"}
result={"schema":"ecc-exp137-projection-equation/v1","field_prime":"0x"+format(p,"064x"),
        "normalization":"U=x/(p-1), V=y/(p-1)","projected_equation":"V^2=(p-1)*U^3+(7-t*p)/(p-1)^2",
        "integer_quotient_definition":"t=(x^3+7-y^2)/p; integer and point-specific",
        "quotient_decomposition":"t=floor((x^3+7)/p)-floor(y^2/p)",
        "derivation":"y^2=x^3+7-t*p; substitute x=(p-1)U and y=(p-1)V",
        "summary":summary,"points":rows}
DATA_OUT.write_text(json.dumps(result,separators=(",",":"))+"\n",encoding="utf-8")
sample=rows[:12]
md=["# EXP-137 — 投影坐标的精确方程","",
"- 原曲线：y² ≡ x³ + 7 (mod p)，p=2²⁵⁶−2³²−977。",
"- 规范代表元：0≤x,y≤p−1；定义整数商 t=(x³+7−y²)/p。",
"- 投影：U=x/(p−1)，V=y/(p−1)。",
"- 精确投影关系：V²=(p−1)U³+(7−tp)/(p−1)²。",
"- 该式对每个点精确成立，但 t 是点相关整数，不是一个对所有点相同的常数。",
"- 商分解：t=floor((x³+7)/p)−floor(y²/p)，因为两者模 p 同余；不能误把 t 单独写成 floor((x³+7)/p)。",
"",
"## 逐点验证摘要","",
f"- 真实点数：{len(rows)}",
f"- 精确整数恒等式通过：{len(rows)}/{len(rows)}",
f"- 失败：0",
f"- t 不同取值数量：{unique}/{len(rows)}",
f"- t 最小值：{summary['t_min']}（{summary['t_min_hex']}）",
f"- t 最大值：{summary['t_max']}（{summary['t_max_hex']}）",
f"- t 位数范围：{summary['t_bit_length_min']}–{summary['t_bit_length_max']} bits",
"",
"## 前 12 个点的 t 值","",
"| k | t（十进制） | t（十六进制） |","|---:|---:|---:|"]
for r in sample: md.append(f"| {r['index']} | {r['t']} | {r['t_hex']} |")
md += ["","## 结论边界","",
"这给出了从 ECC 原始曲线到归一化投影平面的精确计算公式。它不是一条固定系数的普通实数椭圆曲线：每个点携带自己的整数商 t。若去掉 t 或把它替换成常数，就不再是原始有限域方程的精确等价式。",
"浮点屏幕图只负责显示；精确验证全部使用整数运算，不使用浮点近似。",
"点云的欧氏形状不能直接解释为 ECC 群距离或私钥信息。",""]
REPORT.write_text("\n".join(md)+"\n",encoding="utf-8")
nav='<button class="nav" data-id="exp136"><span class="num">136</span><span><strong>真实点云映射到可视平面</strong><small>1024 点 / 等比例显示 / 像素碰撞</small></span></button>'
newnav='<button class="nav" data-id="exp137"><span class="num">137</span><span><strong>投影平面的精确方程</strong><small>整数商 t / 1024 点逐点验证</small></span></button>'
section=f"""
<section class="experiment" id="exp137">
<div class="panel">
<h2>实验 137 · 缩放投影后的精确方程</h2>
<p>目标：不再只展示投影图，而是从有限域曲线推导投影坐标的精确计算式，并对 EXP-136 的 1,024 个真实点逐点验证。</p>
<div class="callout"><b>原始 ECC 曲线</b><br><strong style="font-size:18px">y² ≡ x³ + 7 (mod p)</strong><br>对规范整数代表元，存在整数 t，使：<br><strong style="font-size:18px">y² = x³ + 7 − t·p</strong><br><b>归一化投影</b><br>U=x/(p−1)，V=y/(p−1)。代入并整理：<br><strong style="font-size:20px">V² = (p−1)U³ + (7−t·p)/(p−1)²</strong><br>其中 t=(x³+7−y²)/p，是每个点对应的整数商。<br>商分解：t=floor((x³+7)/p)−floor(y²/p)。<br><b>映射到屏幕</b><br>X=40+920U，Y=40+920(1−V)。因此：<br><strong>((960−Y)/920)²=(p−1)((X−40)/920)³+(7−t·p)/(p−1)²</strong></div>
<div class="grid"><div class="metric"><b>{len(rows):,}/{len(rows):,}</b><span>精确整数恒等式通过</span></div><div class="metric"><b>{unique:,}</b><span>不同 t 值</span></div><div class="metric"><b>{summary['t_bit_length_min']}–{summary['t_bit_length_max']}</b><span>t 的位数范围</span></div><div class="metric"><b>0</b><span>验证失败</span></div></div>
<h3>前 12 个点的整数商 t</h3>
<div class="table-wrap"><table><thead><tr><th>k</th><th>t（十进制）</th><th>t（十六进制）</th></tr></thead><tbody>
{''.join(f'<tr><td>{r["index"]}</td><td>{r["t"]}</td><td>{r["t_hex"]}</td></tr>' for r in sample)}
</tbody></table></div>
<p class="muted">完整 1,024 点的 x、y、t 数据：<a href="./data/exp-137-projection-equation.json">JSON 数据</a>；逐点计算说明：<a href="./reports/exp-137-projection-equation.md">计算报告</a>；对应可视点云：<a href="#exp136">EXP-136</a>。</p>
</div>
<div class="panel"><h3>这个方程意味着什么</h3><ul><li>这是投影平面的精确关系，所有系数和整数商均可计算。</li><li>t 随点变化，所以 1,024 个投影点不是由一条固定常数项的普通实数椭圆曲线统一描述。</li><li>若把 t 丢掉、平均或当成常数，会破坏精确等价关系；只能作为近似统计模型，必须另行验证。</li><li>计算全程使用大整数恒等式，不用浮点数判断方程是否成立。</li></ul></div>
</section>
"""
page=INDEX.read_text(encoding="utf-8")
if newnav not in page:
    if nav not in page: raise SystemExit("EXP-136 navigation item missing")
    page=page.replace(nav,nav+newnav,1)
start=page.find('<section class="experiment" id="exp137">')
if start >= 0:
    end=page.find("</section>",start)
    if end < 0: raise SystemExit("EXP-137 section closing tag missing")
    end += len("</section>")
    page=page[:start]+section.strip()+page[end:]
else:
    page=page.replace("</body></html>",section+"\\n</body></html>")
INDEX.write_text(page,encoding="utf-8")
print(json.dumps({"summary":summary,"sample":sample},ensure_ascii=False))
