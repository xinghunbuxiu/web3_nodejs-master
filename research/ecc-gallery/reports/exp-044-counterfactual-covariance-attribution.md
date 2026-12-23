# EXP-044 — 协方差分量反事实角度归因

## 问题
EXP-043 已验证总协方差扰动可精确预测 PCA 主轴旋转。本实验进一步计算交叉项与位移协方差项分别单独作用时的反事实角度，并保留两者叠加后的非线性角度交互。

## 数据与方法
- 输入：公开背景点云 2648 个唯一量化坐标（原始记录 2753 条），只使用无序坐标，不使用轨迹顺序或隐藏索引。
- 使用 Renderer Profile：`sketch2-source-semantics-1440x900-v1`。
- 目标特征值比：1.042498826553464, 1.5；污染比例：0.005, 0.01, 0.02；位移幅度：0.01, 0.02, 0.04；相对主轴方向：0°, 45°, 90°, 135°。
- 每个条件 99 次确定性重复，共 72 条件、7,128 次模拟。
- 分解：\(E_\\text{cross}=\\operatorname{Cov}(x,\\delta)+\\operatorname{Cov}(\\delta,x)\)，\(E_\\text{disp}=\\operatorname{Cov}(\\delta,\\delta)\)，\(E_\\text{total}=E_\\text{cross}+E_\\text{disp}\)。
- 在干净数据 PCA 特征基底中分别计算 cross-only、disp-only、combined 的反事实角度。交互项定义为 combined − cross-only − disp-only（按无向主轴角度环绕），它是角度映射非线性残差，不是第三个物理扰动。

## 核心结果
- 中位数角度预测一致性最大残差：3.3450e-12°。
- 所有条件的组件反向作用重复数：3529 / 7128。
- 中位抵消比：0.9995，定义为 |combined|/(|cross|+|displacement|)。

## 解释限制
反事实角度不是可直接相加的因果百分比；当分量方向相反时会发生抵消，角度映射也存在非线性，因此同时报告交互项和抵消比。结果仅适用于本公开点云与所列合成污染网格，不构成通用 PCA 稳健性上界。

复算脚本：`scripts/exp044-counterfactual-covariance-attribution.mjs`。
