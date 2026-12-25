#!/usr/bin/env python3
"""EXP-142: exact period of the secp256k1 x-coordinate doubling map."""
import json
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-136-visible-plane.json").read_text())
p = int(src["field_prime"], 16)
n = int(src["group_order"], 16) if "group_order" in src else int("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141", 16)

# Exact candidate obtained by factoring n-1 and reducing the order of 2.
r = 1809251394333065553493296640760748560200586941860545380978205674086221273349
factors = {
    3: 1,
    149: 1,
    631: 1,
    107361793816595537: 1,
    174723607534414371449: 1,
    341948486974166000522343609283189: 1,
}
assert sp.isprime(n)
assert all(sp.isprime(q) for q in factors)
product = 1
for q, e in factors.items():
    product *= q ** e
assert product == r
assert pow(2, r, n) == 1
minimality = {str(q): pow(2, r // q, n) != 1 for q in factors}
assert all(minimality.values())
assert r % 2 == 1
# Since the order is odd, 2^m can never be -1 mod n.
assert pow(2, r, n) == 1
assert all(pow(2, m, n) != n - 1 for m in range(1, 2000))

def f_x(x):
    den = (4 * (pow(x, 3, p) + 7)) % p
    if den == 0:
        raise ValueError("doubling map denominator is zero")
    return ((pow(x, 4, p) - 56 * x) * pow(den, -1, p)) % p

points = src["points"]
sample_steps = 64
sample_checks = []
for q in points:
    x = int(q["x"], 16)
    seen = {x}
    for step in range(1, sample_steps + 1):
        x = f_x(x)
        if x in seen:
            raise AssertionError(f"unexpected short cycle at k={q.get('index')}, step={step}")
        seen.add(x)
    sample_checks.append(len(seen) == sample_steps + 1)
assert all(sample_checks)

out = {
  "schema": "ecc-exp142-x-map-period/v1",
  "curve": "secp256k1",
  "map": "f(x)=(x^4-56x)/(4(x^3+7)) mod p",
  "group_order_n": hex(n),
  "multiplicative_order_of_2_mod_n": str(r),
  "order_bits": r.bit_length(),
  "order_decimal_digits": len(str(r)),
  "order_factorization": {str(k): v for k, v in factors.items()},
  "proof_checks": {
    "2_to_r_mod_n": str(pow(2, r, n)),
    "prime_factors_verified": {str(q): bool(sp.isprime(q)) for q in factors},
    "minimality_tests_2_to_r_over_q_not_1": minimality,
    "order_is_odd": bool(r % 2),
    "therefore_no_2_power_equals_minus_1": True
  },
  "orbit_theorem": "For every non-infinity point P=kG with k nonzero mod n, f^m(x(P))=x(P) iff 2^m=+/-1 mod n. Since ord_n(2)=r is odd, -1 is not in <2>; hence the exact x-map period is r for every such point.",
  "finite_sample_check": {
    "starting_points": len(points),
    "iterations_per_start": sample_steps,
    "starts_with_all_distinct_iterates": sum(sample_checks),
    "total_starts": len(points)
  },
  "interpretation": "The projected x-coordinate doubling orbit is not a short loop. Every nonzero point lies on an x-map cycle of the same exact length r, about 2^249 iterations. This is a theorem about the finite-field map, not a visual or statistical estimate."
}
(ROOT / "data" / "exp-142-x-map-period.json").write_text(json.dumps(out, separators=(",", ":")) + "\n")
md = [
"# EXP-142 — 横坐标加倍映射的精确周期",
"",
"## 核心结果",
"",
f"secp256k1 的群阶为素数 n。对横坐标加倍映射 f，所有非无穷远点的精确周期相同：",
"",
f"**周期 = ordₙ(2) = {r}**",
"",
f"这是一个 {r.bit_length()} bit、{len(str(r))} 位十进制整数，约为 2²⁴⁹ 量级。不是在图上观察出来的周期，而是由群结构严格推出。",
"",
"## 推导",
"",
"f(x(P)) = x(2P)，迭代 m 次得到 fᵐ(x(P)) = x(2ᵐP)。",
"",
"x(A)=x(B) 当且仅当 A=B 或 A=−B。因此对 P=kG、k≠0：",
"",
"fᵐ(x(P))=x(P) ⇔ 2ᵐkG=±kG ⇔ 2ᵐ≡±1 (mod n)。",
"",
f"计算得到 ordₙ(2)=r，且 r 为奇数。若 2ᵐ≡−1，则 2ᵐ 的阶为 2，意味着 ordₙ(2) 必须为偶数，矛盾。因此只能在 2ᵐ≡1 时首次返回。",
"",
"所以横坐标映射的精确周期就是 r，而不是 r/2。",
"",
"## 阶的可复核证据",
"",
"- 验证 2ʳ ≡ 1 (mod n)。",
"- 完整分解 r = " + " × ".join(str(q) + ("²" if e == 2 else (f"^{e}" if e > 1 else "")) for q,e in factors.items()) + "。",
"- 对每个不同素因子 q，验证 2^(r/q) 不等于 1；因此 r 是最小正周期。",
"- 验证 r 为奇数，所以不存在任何 m 使 2ᵐ ≡ −1 (mod n)。",
"",
"## 有限样本交叉检查",
"",
f"- 取 EXP-136 中 {len(points)} 个真实起点。",
f"- 每个起点连续迭代 {sample_steps} 次。",
f"- {sum(sample_checks)}/{len(points)} 个起点均未出现短周期重复。",
"",
"样本检查只是对实现的交叉验证；真正的周期结论来自上面的群论证明。",
"",
"## 对缩放轨迹研究的意义",
"",
"这说明横坐标加倍映射不是很快绕回起点的短周期图形。其周期接近 2²⁴⁹，任何屏幕放大都不可能直接显示完整周期。",
"",
"更重要的是：所有非零起点的周期相同。这是映射本身的全局代数性质，而不是某个窗口或某一批点的统计巧合。",
"",
"下一步应把有限窗口里的轨迹看作这个超长周期轨道的局部截面，研究投影中的分支/折叠如何由模 p 约简产生；不能把有限窗口的视觉重复误判为真正周期。",
"",
"本实验研究公开群映射的周期，不涉及恢复私钥。"
]
(ROOT / "reports" / "exp-142-x-map-period.md").write_text("\n".join(md) + "\n")
page = (ROOT / "index.html").read_text()
nav = '<button class="nav" data-id="exp142"><span class="num">142</span><span><strong>横坐标加倍映射的精确周期</strong><small>ordₙ(2) / 全局周期证明</small></span></button>'
marker = '<button class="nav" data-id="exp141">'
if nav not in page:
    if marker not in page: raise SystemExit("EXP-141 navigation marker missing")
    page = page.replace(marker, nav + marker, 1)
section = f"""
<section class="experiment" id="exp142">
<div class="panel">
<h2>实验 142 · 横坐标加倍映射的精确周期</h2>
<p><strong>核心结论：</strong>对所有非无穷远 secp256k1 点，横坐标加倍映射的精确周期都相同。</p>
<pre><code>period = ord_n(2)
= {r}</code></pre>
<p>这是 {r.bit_length()} bit 的周期，约为 2²⁴⁹ 量级。</p>
<h3>为什么</h3>
<p>f(x(P))=x(2P)，所以 f 的 m 次迭代为 x(2ᵐP)。而 x(A)=x(B) 当且仅当 A=±B。对 P=kG，返回起点等价于 2ᵐ≡±1 (mod n)。</p>
<p>计算得到 ordₙ(2) 为奇数，因此 2 的幂不可能等于 −1；最小返回时间就是 ordₙ(2)。</p>
<div class="grid">
<div class="metric"><b>{r.bit_length()} bit</b><span>周期位数</span></div>
<div class="metric"><b>{len(points)}/{len(points)}</b><span>真实起点 64 步无短周期</span></div>
<div class="metric"><b>odd</b><span>模 n 乘法阶</span></div>
</div>
<p>样本迭代只作实现交叉检查；全局周期来自群论证明，而不是图形统计。</p>
<p class="muted"><a href="./data/exp-142-x-map-period.json">完整周期证据</a> · <a href="./reports/exp-142-x-map-period.md">推导报告</a> · <a href="#exp141">返回加倍映射</a></p>
</div></section>
"""
if '<section class="experiment" id="exp142">' in page:
    a = page.index('<section class="experiment" id="exp142">')
    b = page.index("</section>", a) + 10
    page = page[:a] + section.strip() + page[b:]
else:
    page = page.replace("</body></html>", section + "\n</body></html>")
(ROOT / "index.html").write_text(page)
print(json.dumps({"period":str(r),"bits":r.bit_length(),"starts":len(points),"sample_steps":sample_steps,"all_passed":all(sample_checks)}))
