import matplotlib.pyplot as plt

# 定义小有限域下的椭圆曲线参数
small_p = 23
a = 0
b = 7

# 定义点 Q 和 R (随机选择一些坐标用于展示)
Q_x, Q_y = 10, 20
R_x, R_y = 30, 40

# 计算 -Q
Q_neg_y = (-Q_y) % small_p

# 查找所有椭圆曲线上的点
points = []
for x in range(small_p):
    for y in range(small_p):
        if (y ** 2) % small_p == (x ** 3 + a * x + b) % small_p:
            points.append((x, y))

# 提取所有点的x和y坐标
x_vals = [point[0] for point in points]
y_vals = [point[1] for point in points]

# 绘制椭圆曲线点
plt.figure(figsize=(8, 8))
plt.scatter(x_vals, y_vals, color='blue', label="Elliptic Curve Points")

# 标注 Q, -Q 和 R
plt.scatter(Q_x, Q_y, color='red', label="Q")
plt.scatter(Q_x, Q_neg_y, color='green', label="-Q")
plt.scatter(R_x, R_y, color='orange', label="R")

plt.title(f'Elliptic Curve Points Over Finite Field F_{small_p}')
plt.xlabel('x')
plt.ylabel('y')
plt.legend()
plt.grid(True)
plt.show()
