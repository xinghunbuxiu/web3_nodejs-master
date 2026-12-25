#!/usr/bin/env python3
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
INDEX=ROOT/"index.html"; DATA=ROOT/"data"/"exp-136-visible-plane.json"; REPORT=ROOT/"reports"/"exp-136-visible-plane.md"
P=2**256-2**32-977
G=(0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798,0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8)
def inv(v): return pow(v%P,-1,P)
def add(A,B):
 if A is None:return B
 if B is None:return A
 x1,y1=A;x2,y2=B
 if x1==x2 and (y1+y2)%P==0:return None
 if A==B:
  if y1==0:return None
  m=3*x1*x1*inv(2*y1)%P
 else:m=(y2-y1)*inv(x2-x1)%P
 x3=(m*m-x1-x2)%P
 return x3,(m*(x1-x3)-y1)%P
def hx(v):return "0x"+format(v,"064x")
N=1024; R=None; points=[]
for k in range(1,N+1):
 R=add(R,G)
 assert (R[1]*R[1]-R[0]**3-7)%P==0
 points.append({"index":k,"x":hx(R[0]),"y":hx(R[1])})
collision={}
for bins in (256,512,1024,1920):
 cells=[(int(q["x"],16)*(bins-1)//(P-1),int(q["y"],16)*(bins-1)//(P-1)) for q in points]
 counts={}
 for c in cells:counts[c]=counts.get(c,0)+1
 collision[str(bins)]={"grid":str(bins)+"x"+str(bins),"occupied_cells":len(counts),"colliding_points":N-len(counts),"max_points_in_cell":max(counts.values())}
result={"schema":"ecc-exp136-visible-plane/v1","curve":"secp256k1: y^2=x^3+7 mod p","field_prime":hx(P),"point_count":N,"scalar_sequence":"kG for k=1..1024; public deterministic multiples of standard generator","mapping":{"continuous":"u=x/(p-1), v=y/(p-1)","square_screen":"X=40+920u, Y=40+920(1-v)","wide_screen":"X=40+1120u, Y=40+630(1-v)","note":"Square view preserves equal axis scale; wide view deliberately stretches X/Y."},"quantization_collision_summary":collision,"curve_membership_passed":N,"points":points}
DATA.parent.mkdir(parents=True,exist_ok=True); REPORT.parent.mkdir(parents=True,exist_ok=True)
DATA.write_text(json.dumps(result,separators=(",",":"))+"\n",encoding="utf-8")
md=["# EXP-136 — 将真实 secp256k1 点映射到可视二维平面","",f"- 点集：标准生成元 G 的 kG，k=1…{N}，共 {N} 个真实曲线点。","- 原曲线：y²=x³+7 (mod p)，逐点验证残差为 0。","- 连续归一化：u=x/(p−1)，v=y/(p−1)，映射到 [0,1]²。","- 正方形显示：X=40+920u，Y=40+920(1−v)，X/Y 使用相同像素跨度。","- 宽屏对照：X=40+1120u，Y=40+630(1−v)，明确作为非等比拉伸对照。","","## 栅格量化碰撞","| 栅格 | 占用像素 | 碰撞点数 | 单像素最大点数 |","|---|---:|---:|---:|"]
for v in collision.values():md.append("| {grid} | {occupied_cells} | {colliding_points} | {max_points_in_cell} |".format(**v))
md += ["","## 解释边界","连续归一化只改变显示坐标，不修改 ECC 曲线，也不丢失原始点数据。栅格量化才会把连续坐标落到整数像素，可能发生像素碰撞；碰撞只说明显示分辨率不足，不代表 ECC 点相等。","k 标签仅用于构造公开的确定性测试点列，不是未知标量搜索、私钥恢复或 ECDLP 求解。",""]
REPORT.write_text("\n".join(md)+"\n",encoding="utf-8")
block = """
<section class="experiment" id="exp136"><div class="panel">
<h2>实验 136 · 真实 ECC 点映射到可视二维平面</h2>
<p>这次不再做有限域坐标变换。直接把 256-bit 仿射坐标归一化到普通二维显示平面，并将连续显示与整数像素量化分开。数据是标准生成元 G 的连续倍点 kG，k=1…1024，共 1024 个真实 secp256k1 点。</p>
<div class="grid"><div class="metric"><b>1,024</b><span>真实 ECC 点</span></div><div class="metric"><b>0–1</b><span>归一化坐标范围</span></div><div class="metric"><b>920×920</b><span>正方形显示绘图区</span></div><div class="metric"><b>4 档</b><span>像素量化碰撞检查</span></div></div>
<div class="callout"><b>原始曲线方程（有限域）</b><br><strong style="font-size:18px">E: y² ≡ x³ + 7 (mod p)</strong><br>p=2²⁵⁶−2³²−977。屏幕上的点云不是另一条实数椭圆曲线；这是该有限域曲线上真实点的二维数值投影。<br><b>映射定义</b><br>u=x/(p−1)，v=y/(p−1)。正方形显示：X=40+920u，Y=40+920(1−v)。X/Y 使用相同像素跨度。</div>
<div class="renderer-toolbar"><button id="exp136-square" class="active" type="button">等比例正方形</button><button id="exp136-wide" type="button">16:9 拉伸对照</button><button id="exp136-cloud" class="active" type="button">散点</button><button id="exp136-path" type="button">按 k 顺序连线</button><button id="exp136-z1" class="active" type="button">1× 全景</button><button id="exp136-z2" type="button">2×</button><button id="exp136-z4" type="button">4×</button><button id="exp136-z8" type="button">8×</button></div>
<div class="renderer-frame"><div class="muted" id="exp136-status">正在读取 1,024 个真实 ECC 点…</div><svg id="exp136-svg" viewBox="0 0 1000 1000" role="img" aria-label="1024 个真实 secp256k1 点映射到二维平面"></svg></div>
<p class="muted">切换 16:9 拉伸时，点集不变，只改变 X/Y 显示比例；切换连线时，按已知 k=1…1024 的生成顺序连接，折线仅用于观察序列形态。</p></div>
<div class="panel"><h3>整数像素量化与碰撞</h3><p>连续归一化坐标可以保留在原始 JSON 中；显示器最终需要离散像素。下表比较不同栅格尺寸下落入相同像素的情况。像素碰撞是显示分辨率损失，不是曲线上的点合并。</p>
<table><thead><tr><th>像素栅格</th><th>占用像素</th><th>碰撞点数</th><th>单像素最多点数</th></tr></thead><tbody>
<tr><td>256×256</td><td id="exp136-c256">计算中</td><td id="exp136-d256">—</td><td id="exp136-m256">—</td></tr>
<tr><td>512×512</td><td id="exp136-c512">计算中</td><td id="exp136-d512">—</td><td id="exp136-m512">—</td></tr>
<tr><td>1024×1024</td><td id="exp136-c1024">计算中</td><td id="exp136-d1024">—</td><td id="exp136-m1024">—</td></tr>
<tr><td>1920×1920</td><td id="exp136-c1920">计算中</td><td id="exp136-d1920">—</td><td id="exp136-m1920">—</td></tr></tbody></table>
<p class="muted">完整 256-bit 点表见 <a href="./data/exp-136-visible-plane.json">JSON 数据</a>；计算说明见 <a href="./reports/exp-136-visible-plane.md">报告</a>。</p></div>
<div class="panel"><h3>研究边界</h3><ul><li>这是有限域坐标的普通数值归一化显示，不是有限域内椭圆曲线同构变换。</li><li>显示缩放不改变 ECC 点；像素量化会损失精度，可能发生碰撞。</li><li>点云欧氏距离和视觉轨迹不能直接解释为 ECC 群距离，也不能据此推断私钥信息或 ECDLP 难度。</li></ul></div></section>
<script id="EXP136_RENDERER">
(()=>{const svg=document.getElementById("exp136-svg"),status=document.getElementById("exp136-status");if(!svg||!status)return;
const ns="http://www.w3.org/2000/svg",el=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));svg.appendChild(n);return n;};
let pts=[],aspect="square",mode="cloud",zoom=1,DEN=0n;
function draw(){svg.replaceChildren();const pad=40,square=920,wideX=1120,wideY=630,dx=aspect==="square"?square:wideX,dy=aspect==="square"?square:wideY;
const rawX=p=>Number(BigInt(p.x)*BigInt(dx)*1000000n/DEN)/1000000,rawY=p=>Number(BigInt(p.y)*BigInt(dy)*1000000n/DEN)/1000000;const sx=p=>pad+dx/2+(rawX(p)-dx/2)*zoom,sy=p=>pad+dy/2+(dy/2-rawY(p))*zoom;
const W=aspect==="square"?1000:1200,H=aspect==="square"?1000:710;svg.setAttribute("viewBox","0 0 "+W+" "+H);
for(let i=0;i<=10;i++){let x=pad+i*dx/10,y=pad+i*dy/10;el("line",{x1:x,y1:pad,x2:x,y2:H-pad,stroke:"#fff","stroke-opacity":".09"});el("line",{x1:pad,y1:y,x2:W-pad,y2:y,stroke:"#fff","stroke-opacity":".09"});}
el("rect",{x:pad,y:pad,width:dx,height:dy,fill:"none",stroke:"#8193aa","stroke-width":"1.5"});
if(mode==="path"){const d=pts.map((p,i)=>(i?"L":"M")+sx(p).toFixed(2)+" "+sy(p).toFixed(2)).join(" ");el("path",{d,fill:"none",stroke:"#f2b66d","stroke-width":"1.1","stroke-opacity":".75"});}
pts.forEach((p,i)=>el("circle",{cx:sx(p),cy:sy(p),r:mode==="path"?2.2:2.7,fill:i===0?"#f5d36e":i===pts.length-1?"#ff896f":"#71b9e5","fill-opacity":".82"}));
status.textContent="已绘制 "+pts.length.toLocaleString()+" 个真实点；"+(aspect==="square"?"等比例正方形":"16:9 非等比拉伸")+"；"+(mode==="cloud"?"散点":"按 k 顺序连接")+"；缩放 "+zoom+"×（围绕画面中心裁切）。";}
async function init(){try{const r=await fetch("./data/exp-136-visible-plane.json",{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const d=await r.json();if(d.schema!=="ecc-exp136-visible-plane/v1"||d.points.length!==1024)throw Error("JSON schema / 点数不匹配");pts=d.points;DEN=BigInt(d.field_prime)-1n;for(const [bins,v] of Object.entries(d.quantization_collision_summary)){document.getElementById("exp136-c"+bins).textContent=v.occupied_cells;document.getElementById("exp136-d"+bins).textContent=v.colliding_points;document.getElementById("exp136-m"+bins).textContent=v.max_points_in_cell;}draw();}catch(e){status.textContent="加载失败："+e.message;status.style.color="#ff9b8e";}}
const bind=(id,fn)=>document.getElementById(id).addEventListener("click",()=>{fn();draw();});
bind("exp136-square",()=>{aspect="square";document.getElementById("exp136-square").classList.add("active");document.getElementById("exp136-wide").classList.remove("active");});
bind("exp136-wide",()=>{aspect="wide";document.getElementById("exp136-wide").classList.add("active");document.getElementById("exp136-square").classList.remove("active");});
bind("exp136-cloud",()=>{mode="cloud";document.getElementById("exp136-cloud").classList.add("active");document.getElementById("exp136-path").classList.remove("active");});
bind("exp136-path",()=>{mode="path";document.getElementById("exp136-path").classList.add("active");document.getElementById("exp136-cloud").classList.remove("active");});\nfor(const z of [1,2,4,8])bind("exp136-z"+z,()=>{zoom=z;for(const q of [1,2,4,8])document.getElementById("exp136-z"+q).classList.toggle("active",q===z);});
init();})();
</script>
"""
page=INDEX.read_text(encoding="utf-8")
start=page.find('<section class="experiment" id="exp136">')
if start>=0:
 end=page.find("</script>",start)
 if end<0:raise SystemExit("EXP-136 renderer script end marker missing")
 end+=len("</script>")
 page=page[:start]+block+page[end:]
else:
 nav='<button class="nav" data-id="exp135"><span class="num">135</span><span><strong>固定数学基线 · 有限域坐标缩放</strong><small>曲线方程变换 / 双射 / 逐点验证</small></span></button>'
 if nav not in page:raise SystemExit("EXP-135 navigation marker missing")
 page=page.replace(nav,nav+'<button class="nav" data-id="exp136"><span class="num">136</span><span><strong>真实点云映射到可视平面</strong><small>1024 点 / 等比例显示 / 像素碰撞</small></span></button>',1)
 page=page.replace("</body></html>",block+"\\n</body></html>")
INDEX.write_text(page,encoding="utf-8")
print(json.dumps({"points":N,"curve_membership_passed":N,"quantization":collision},ensure_ascii=False))
