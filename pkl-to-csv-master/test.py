from scipy.optimize import minimize
import numpy as np

def constrained_solution(r, bounds=None):
    """
    在给定约束下求解
    bounds: 变量边界，如 [(0, 10), (0, 10), ...] 表示每个变量的范围
    """
    if bounds is None:
        bounds = [(0, None)] * 9  # 默认非负
    
    # 目标函数：最小化变量平方和
    def objective(x):
        return np.sum(np.square(x))
    
    # 约束条件：1*x + 2*x1 + ... = r
    def constraint(x):
        coeffs = [1, 2, 8, 16, 32, 64, 128, 256, 512]
        return np.dot(coeffs, x) - r
    
    cons = {'type': 'eq', 'fun': constraint}
    
    # 初始猜测
    x0 = [0] * 9
    
    # 求解
    solution = minimize(objective, x0, method='SLSQP', 
                      bounds=bounds, constraints=cons)
    
    if solution.success:
        vars_names = ['x', 'x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8']
        return dict(zip(vars_names, solution.x))
    else:
        return None


constrained_solution(1000)        