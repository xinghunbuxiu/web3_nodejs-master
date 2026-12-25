#!/usr/bin/env python3
"""EXP-143: exact cycle decomposition of the secp256k1 x-doubling map."""
import json
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parents[1]
src = json.loads((ROOT / "data" / "exp-136-visible-plane.json").read_text())
n = int(src["group_order"], 16) if "group_order" in src else int("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141", 16)
r = 1809251394333065553493296640760748560200586941860545380978205674086221273349
factors = [3, 149, 631, 107361793816595537, 174723607534414371449, 341948486974166000522343609283189]

assert sp.isprime(n)
assert r % 2 == 1
assert pow(2, r, n) == 1
assert all(sp.isprime(q) for q in factors)
assert all(pow(2, r // q, n) != 1 for q in factors)
assert (n - 1) % (2 * r) == 0

x_class_count = (n - 1) // 2
cycle_count = (n - 1) // (2 * r)
assert cycle_count == 32
assert cycle_count * r == x_class_count

out = {
  "schema": "ecc-exp143-x-map-cycle-decomposition/v1",
  "curve": "secp256k1",
  "map": "x(P) -> x(2P)",
  "group_order_n": hex(n),
  "multiplicative_order_of_2_mod_n": str(r),
  "x_coordinate_class_count": str(x_class_count),
  "cycle_length": str(r),
  "cycle_count": cycle_count,
  "checks": {
    "group_order_is_prime": bool(sp.isprime(n)),
    "2_to_r_mod_n": str(pow(2, r, n)),
    "r_is_odd": bool(r % 2),
    "r_divides_n_minus_1_over_2": (n - 1) % (2 * r) == 0,
    "all_prime_factors_of_r_verified": all(sp.isprime(q) for q in factors),
    "minimality_verified": all(pow(2, r // q, n) != 1 for q in factors),
    "cycle_count_times_length_equals_class_count": cycle_count * r == x_class_count
  },
  "theorem": "The non-infinity x-coordinate classes are F_p-rational points modulo P~-P. Since E(F_p) has prime odd order n, doubling is a bijection. The induced permutation is k~±k -> 2k~±2k. Every cycle has length ord_n(2)=r because -1 is not a power of 2 when r is odd. Thus the set splits into exactly (n-1)/(2r)=32 cycles.",
  "inverse_quartic_note": "The rational expression has algebraic degree four over the algebraic closure, but this does not mean four F_p-rational preimages inside the ECC x-coordinate set. On that set the map is a permutation."
}
(ROOT / "data" / "exp-143-x-map-cycle-decomposition.json").write_text(json.dumps(out, separators=(",", ":")) + "\n")

md = [
"# EXP-143 — 横坐标加倍映射的全局周期分解",
"",
"## 核心结论",
"",
f"secp256k1 的非无穷远点横坐标（把 P 与 −P 视为同一类）共有 **{x_class_count}** 个。横坐标加倍映射在这个集合上是一个排列，并且精确分解为：",
"",
f"- **周期数：{cycle_count} 个**",
f"- **每个周期长度：{r}**",
f"- **总横坐标类数：{cycle_count} × {r} = {x_class_count}**",
"",
"这不是从有限样本外推，而是由有限群结构直接得到。",
"",
"## 推导",
"",
"secp256k1 的群 E(F_p) 是阶为素数 n 的循环群。非零点共有 n−1 个；由于 x(P)=x(−P)，横坐标类数为 (n−1)/2。",
"",
"加倍映射在群上是 P↦2P。因为 gcd(2,n)=1，它在 E(F_p) 上可逆；其逆是乘以 2⁻¹ mod n。因此在横坐标类集合上也必然是双射，不存在有限域有效点集合内部的多对一。",
"",
"以 P=kG 表示，横坐标类只区分 k 与 −k。迭代 m 次返回同一横坐标类，当且仅当 2ᵐk≡±k (mod n)，即 2ᵐ≡±1 (mod n)。",
"",
f"EXP-142 已严格验证 ordₙ(2)=r={r}，且 r 为奇数。若 2ᵐ≡−1，则 2ᵐ 的阶为 2，这会迫使 ordₙ(2) 为偶数，矛盾。因此每个周期的长度都恰好是 r。",
"",
f"横坐标类总数除以单个周期长度，得到周期数：(n−1)/(2r) = **{cycle_count}**。",
"",
"## 对四次有理公式的必要澄清",
"",
"横坐标加倍公式写成四次有理函数，表示它作为代数曲线映射在代数闭包上的次数为 4；这不等于在 F_p 的 ECC 有效横坐标集合上每个值都有 4 个有理原像。由于有限群阶 n 为奇数，加倍在 E(F_p) 上是双射，故在该横坐标集合上是排列。四次逆方程的其他根可以不属于 F_p，不能把代数闭包中的次数误读为有限域点集中的分支数。",
"",
"## 研究意义",
"",
"此前的平面点云图只显示标准代表元 x/p 的位置；现在可以给出更强的全局结构：这些横坐标不是一条短轨迹，而是被加倍映射严格分成 32 个超长周期。屏幕中的任意局部窗口只截取这些周期的片段，不能据视觉邻近推断周期相邻或群距离。",
"",
"本实验研究公开群映射的周期分解，不涉及恢复私钥。"
]
(ROOT / "reports" / "exp-143-x-map-cycle-decomposition.md").write_text("\n".join(md) + "\n")

page = (ROOT / "index.html").read_text()
nav = '<button class="nav" data-id="exp143"><span class="num">143</span><span><strong>横坐标映射的全局周期分解</strong><small>32 个周期 / 双射结构</small></span></button>'
marker = '<button class="nav" data-id="exp142">'
if nav not in page:
    if marker not in page: raise SystemExit("EXP-142 navigation marker missing")
    page = page.replace(marker, nav + marker, 1)
section = f"""
<section class="experiment" id="exp143">
<div class="panel">
<h2>实验 143 · 横坐标加倍映射的全局周期分解</h2>
<p><strong>核心发现：</strong>secp256k1 所有非无穷远点的横坐标类，并不是一条轨迹，而是精确分成 32 个互不相交的超长周期。</p>
<div class="grid">
<div class="metric"><b>32</b><span>全局周期总数</span></div>
<div class="metric"><b>{r}</b><span>每个周期的精确长度</span></div>
<div class="metric"><b>{x_class_count}</b><span>横坐标类总数 (n−1)/2</span></div>
</div>
<h3>为什么是排列</h3>
<p>群阶 n 为奇数，因此乘 2 在 E(Fp) 上可逆，逆操作是乘以 2⁻¹ mod n。再把 P 与 −P 合并成同一横坐标类，仍然得到双射。</p>
<h3>为什么恰好 32 个周期</h3>
<p>返回同一横坐标类等价于 2ᵐ≡±1 (mod n)。EXP-142 已证明 ordₙ(2)=r 且 r 为奇数，因此 −1 不属于 2 生成的子群，每个周期长度都恰为 r。</p>
<pre><code>cycle_count = (n − 1) / (2r) = 32
cycle_length = ord_n(2) = {r}</code></pre>
<p><strong>纠正一个容易混淆的概念：</strong>横坐标公式是四次有理函数，不代表它在 Fp 的 ECC 横坐标集合上有四个有理原像。代数闭包上的映射次数，与有限域有效点集合上的原像数不是一回事。</p>
<p class="muted"><a href="./data/exp-143-x-map-cycle-decomposition.json">完整证明数据</a> · <a href="./reports/exp-143-x-map-cycle-decomposition.md">数学推导报告</a> · <a href="#exp142">返回周期证明</a></p>
</div></section>
"""
if '<section class="experiment" id="exp143">' not in page:
    page = page.replace("</body></html>", section + "\n</body></html>")
(ROOT / "index.html").write_text(page)
print(json.dumps({"cycle_count": cycle_count, "cycle_length": str(r), "x_class_count": str(x_class_count), "all_passed": True}))
