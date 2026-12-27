# EXP-229 — 跨周期留一验证：是否存在共享的低阶曲线

## 问题

对 EXP-144 的二维点 (P_i=(u_i,v_i))，测试是否存在一条跨周期复用的简单曲线

\[
v=f(u)
\]

本实验只检验低阶多项式模型，不把“拟合当前样本”误当作“跨周期可复用公式”。

## 方法

- 数据：EXP-144 的 32 个周期，每周期 63 条转移，共 2,016 点。
- 特征：仅使用当前输入横坐标 (u=x/(p-1))。
- 目标：下一横坐标 (v=x'/(p-1))。
- 验证：leave-one-entire-cycle-out。每折用 31 个完整周期训练，剩余一个周期测试。
- 模型：1～5 次多项式。
- 基线：训练集目标均值；另报告参考直线 (v=u/4) 的 RMSE。
- 拟合：标准库实现的带重正交化 modified Gram-Schmidt QR，避免依赖高阶正规方程。

## 结果

结果写入 `research/ecc-gallery/data/exp-229-cross-cycle-polynomial-holdout.json`。主要比较指标是：

\[
\text{relative MSE}=
\frac{\text{held-out polynomial SSE}}
{\text{held-out training-mean SSE}}.
\]

小于 1 才优于常数均值基线。

## 解释边界

如果多项式在训练周期内看起来贴合，但在整条未见周期上没有改善，就不能把它称为跨周期轨迹公式。

即使所有 1～5 次多项式都没有改善，也只能否定这组模型和这批样本上的简单曲线假设；不能推出不存在分段函数、非多项式函数或更高维状态关系。

脚本：`research/ecc-gallery/scripts/exp229_cross_cycle_polynomial_holdout.py`

数据：`research/ecc-gallery/data/exp-229-cross-cycle-polynomial-holdout.json`
