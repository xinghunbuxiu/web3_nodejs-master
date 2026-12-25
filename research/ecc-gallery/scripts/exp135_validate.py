#!/usr/bin/env python3
"""Generate auditable EXP-135 secp256k1 coordinate-scaling evidence."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
DATA = ROOT / "data" / "exp-135-scaling-verification.json"
REPORT = ROOT / "reports" / "exp-135-scaling-verification.md"
P = 2**256 - 2**32 - 977
N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
G = (
  0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798,
  0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8,
)

def inv(x): return pow(x % P, -1, P)
def add(A, B):
    if A is None: return B
    if B is None: return A
    x1,y1=A; x2,y2=B
    if x1==x2 and (y1+y2)%P==0: return None
    if A==B:
        if y1%P==0: return None
        m=3*x1*x1*inv(2*y1)%P
    else: m=(y2-y1)*inv(x2-x1)%P
    x3=(m*m-x1-x2)%P
    return x3,(m*(x1-x3)-y1)%P
def mul(k):
    R=None; Q=G
    while k:
        if k&1: R=add(R,Q)
        Q=add(Q,Q); k >>= 1
    return R
def hx(v): return "0x"+format(v,"064x")
def on_curve(Q,b):
    return Q is None or (Q[1]*Q[1]-Q[0]**3-b)%P==0

u=2
a=u*u%P
b=u*u*u%P
Acoef=b*b*pow(a,-3,P)%P
Bcoef=7*b*b%P
assert (Acoef,Bcoef)==(1,448)
scalars=[1,2,3,5,7,11,13,17]
points=[]
for k in scalars:
    Q=mul(k)
    Qs=(a*Q[0]%P,b*Q[1]%P)
    Qback=(inv(a)*Qs[0]%P,inv(b)*Qs[1]%P)
    points.append({
      "k":k,"original":{"x":hx(Q[0]),"y":hx(Q[1])},
      "scaled":{"x":hx(Qs[0]),"y":hx(Qs[1])},
      "original_on_curve":on_curve(Q,7),
      "scaled_on_curve":on_curve(Qs,Bcoef),
      "inverse_round_trip":Qback==Q
    })
assert all(x["original_on_curve"] and x["scaled_on_curve"] and x["inverse_round_trip"] for x in points)
assert len({(x["scaled"]["x"],x["scaled"]["y"]) for x in points})==len(points)

pair_checks=0
for i in scalars:
  for j in scalars:
    Pi,Pj,Ps=mul(i),mul(j),mul(i+j)
    phi_i=(a*Pi[0]%P,b*Pi[1]%P)
    phi_j=(a*Pj[0]%P,b*Pj[1]%P)
    phi_s=(a*Ps[0]%P,b*Ps[1]%P)
    assert add(phi_i,phi_j)==phi_s
    pair_checks+=1
for k in scalars:
  Q=mul(k); phi=(a*Q[0]%P,b*Q[1]%P)
  phi_neg=(a*Q[0]%P,(-b*Q[1])%P)
  assert phi_neg==(phi[0],(-phi[1])%P) and on_curve(phi_neg,Bcoef)

verification={
 "original_curve_points_passed":len(points),
 "scaled_curve_points_passed":len(points),
 "inverse_round_trips_passed":len(points),
 "unique_scaled_points":len(points),
 "group_homomorphism_pair_checks":pair_checks,
 "group_homomorphism_failures":0,
 "inverse_compatibility_checks":len(scalars),
 "all_passed":True
}
result={
 "schema":"ecc-exp135-coordinate-scaling-verification/v1",
 "curve":{"name":"secp256k1","field_prime":hx(P),"group_order":hx(N),
          "original_equation":"y^2 = x^3 + 7 (mod p)",
          "scaled_equation":"y'^2 = x'^3 + 448 (mod p)"},
 "transform":{"u":u,"a_u_squared":hx(a),"b_u_cubed":hx(b),
              "A_coefficient":hx(Acoef),"B_coefficient":hx(Bcoef),
              "forward":["x'=4x mod p","y'=8y mod p"],
              "inverse":["x=4^(-1)x' mod p","y=8^(-1)y' mod p"]},
 "sample_scalars":scalars,"points":points,"verification":verification,
 "method":"Pure-Python affine secp256k1 arithmetic, standard generator, all field operations modulo p."
}
DATA.parent.mkdir(parents=True,exist_ok=True)
REPORT.parent.mkdir(parents=True,exist_ok=True)
DATA.write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")

md=[
 "# EXP-135 — 真实 secp256k1 坐标缩放逐点验证","",
 "## 原曲线与变换",
 f"- 素数域 p = {hx(P)}",
 f"- 群阶 n = {hx(N)}",
 "- 原曲线 E: y² = x³ + 7 (mod p)",
 f"- 标准生成元 G: x={hx(G[0])}, y={hx(G[1])}",
 "- 选 u=2，a=u²=4，b=u³=8；x'=4x、y'=8y (mod p)。",
 "- A=b²a⁻³=1，B=7b²=448。",
 "- **新曲线 E': y'² = x'³ + 448 (mod p)。**",
 "- 逆变换：x=4⁻¹x'，y=8⁻¹y' (mod p)。","",
 "## 逐点数据",
 "| k | 原始 x | 原始 y | 缩放 x' | 缩放 y' | 原曲线 | 新曲线 | 逆变换 |",
 "|---:|---|---|---|---|---|---|---|"
]
for r in points:
 md.append(f"| {r['k']} | {r['original']['x']} | {r['original']['y']} | {r['scaled']['x']} | {r['scaled']['y']} | PASS | PASS | PASS |")
md += ["","## 验证记录",
 f"- 原曲线成员资格：{len(points)}/{len(points)} 通过，检查 (y²−x³−7) mod p = 0。",
 f"- 新曲线成员资格：{len(points)}/{len(points)} 通过，检查 (y'²−x'³−448) mod p = 0。",
 f"- 逆变换逐点还原：{len(points)}/{len(points)} 通过。",
 f"- 缩放点唯一性：{len(points)}/{len(points)}。",
 f"- 群加法保持：{pair_checks}/{pair_checks} 组有序配对通过 φ(iG)+φ(jG)=φ((i+j)G)。",
 f"- 负元关系：{len(scalars)}/{len(scalars)} 通过 φ(−P)=−φ(P)。",
 "",
 "## 结论",
 "这组真实 secp256k1 点经过有限域坐标缩放后，全部落在明确的新曲线 y'²=x'³+448 (mod p) 上；逆变换逐点还原，抽样群加法关系保持。这是可逆椭圆曲线坐标模型变换，不是普通图像拉伸或丢弃余数的量化。",
 "",
 "## 可复现",
 "由 GitHub Actions 执行 research/ecc-gallery/scripts/exp135_validate.py 生成；机器数据见 data/exp-135-scaling-verification.json。脚本只依赖 Python 标准库。"]
REPORT.write_text("\n".join(md)+"\n",encoding="utf-8")

rows=[]
for r in points:
 rows.append("<tr><td>"+str(r["k"])+"G</td><td><code>"+r["original"]["x"]+"</code></td><td><code>"+r["original"]["y"]+"</code></td><td><code>"+r["scaled"]["x"]+"</code></td><td><code>"+r["scaled"]["y"]+"</code></td><td><span class='tag'>PASS</span></td></tr>")
block=f"""
<div class="callout"><b>真实数值示例：标准 secp256k1 基点及标量倍点</b>
<p>原曲线 E: <code>y²=x³+7 (mod p)</code>。取 <code>u=2</code>，执行 <code>x′=4x mod p</code>、<code>y′=8y mod p</code>。</p>
<p>新曲线系数：<code>A=8²·4⁻³ mod p=1</code>，<code>B=7·8² mod p=448</code>。所以缩放后的曲线是 <b><code>E′: y′²=x′³+448 (mod p)</code></b>，不是原来的常数项 7。</p>
<p>逆变换：<code>x=4⁻¹x′</code>、<code>y=8⁻¹y′ (mod p)</code>。</div>
<h3>逐点坐标与曲线验证</h3><p>使用标准生成元 G，计算 kG。下表列出原始点和缩放点的完整 256-bit 十六进制坐标。</p>
<div style="overflow-x:auto"><table><thead><tr><th>点</th><th>原始 x</th><th>原始 y</th><th>缩放 x′</th><th>缩放 y′</th><th>验证</th></tr></thead><tbody>{''.join(rows)}</tbody></table></div>
<h3>机器验证汇总</h3><div class="grid">
<div class="metric"><b>{len(points)}/{len(points)}</b><span>原曲线成员资格</span></div>
<div class="metric"><b>{len(points)}/{len(points)}</b><span>新曲线成员资格</span></div>
<div class="metric"><b>{len(points)}/{len(points)}</b><span>逆变换逐点还原</span></div>
<div class="metric"><b>{pair_checks}/{pair_checks}</b><span>群加法配对检查</span></div></div>
<ul><li>新曲线残差逐点为零： (y′²−x′³−448) mod p = 0。</li>
<li>群加法：对标量 {', '.join(map(str,scalars))} 的全部有序配对验证 φ(iG)+φ(jG)=φ((i+j)G)。</li>
<li>负元关系：{len(scalars)}/{len(scalars)} 通过 φ(−P)=−φ(P)。</li>
<li>映射后的点全部唯一。</li></ul>
<p class="muted">由 GitHub Actions 自动生成。<a href="./data/exp-135-scaling-verification.json">JSON 逐点数据</a> · <a href="./reports/exp-135-scaling-verification.md">完整计算报告</a> · 脚本：research/ecc-gallery/scripts/exp135_validate.py</p>
"""
page=INDEX.read_text(encoding="utf-8")
start=page.find("<h3>验证记录</h3>",page.find('id="exp135"'))
end=page.find("<h3>适用边界",start)
if start<0 or end<0: raise SystemExit("EXP-135 insertion markers missing")
INDEX.write_text(page[:start]+block+page[end:],encoding="utf-8")
print(json.dumps(verification,sort_keys=True))
