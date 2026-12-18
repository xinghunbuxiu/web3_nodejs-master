import numpy as np
import matplotlib.pyplot as plt

# 椭圆曲线参数
small_p = 23
a = 0
b = 7

# 定义基点G
G = (13, 7)

# 椭圆曲线点加法
def point_add(p, q, a, p_mod):
    if p == "O": return q
    if q == "O": return p
    if p[0] == q[0] and p[1] != q[1]: return "O"
    
    if p != q:
        denominator = (q[0] - p[0]) % p_mod
        m = (q[1] - p[1]) * pow(denominator, p_mod-2, p_mod) % p_mod
    else:
        denominator = (2 * p[1]) % p_mod
        m = (3 * p[0]**2 + a) * pow(denominator, p_mod-2, p_mod) % p_mod
    
    x = (m**2 - p[0] - q[0]) % p_mod
    y = (m * (p[0] - x) - p[1]) % p_mod
    return (x, y)

# 计算所有倍点
points_with_labels = []
current_point = G
for i in range(1, 2*small_p):  # 最多计算2p个点
    if current_point == "O":
        print(f"{i}G is point at infinity")
        break
    points_with_labels.append((current_point[0], current_point[1], f"{i}G"))
    current_point = point_add(current_point, G, a, small_p)

# 绘制椭圆曲线
# 改进的椭圆曲线绘制方法
plt.figure(figsize=(12, 12))

# 生成更密集的网格点
x = np.linspace(0, small_p-1, 5000)
y = np.linspace(0, small_p-1, 5000)
X, Y = np.meshgrid(x, y)

# 计算曲线方程
Z = (Y**2 - (X**3 + a*X + b)) % small_p

# 使用contourf绘制填充曲线，更清晰可见
plt.contourf(X, Y, Z, levels=[-0.5,0.5], colors=['red'], alpha=0.3)
plt.contour(X, Y, Z, levels=[0], colors='red', linewidths=2, alpha=0.8)

# 绘制倍点
for point in points_with_labels:
    plt.scatter(point[0], point[1], color='blue')
    plt.annotate(point[2], (point[0], point[1]), 
                 textcoords="offset points", xytext=(0,10), ha='center')

# 设置坐标轴范围和网格
plt.xlim(0, small_p-1)
plt.ylim(0, small_p-1)
plt.grid(True, linestyle='--', alpha=0.5)
plt.title(f'Elliptic Curve y² = x³ + {a}x + {b} over F_{small_p}')
plt.xlabel('x')
plt.ylabel('y')
plt.show()
