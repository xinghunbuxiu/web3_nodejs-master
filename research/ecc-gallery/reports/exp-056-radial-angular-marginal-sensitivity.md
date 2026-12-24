# EXP-056 · 径向与角度边际敏感性分析

## 范围
仅使用 EXP-005 无序公开合成背景点云：原始记录 2753，量化去重后 2648 点。不读取或使用有序状态序列、秘密标量或秘密索引。

## 设计
固定包围盒中心锚点、观测最大半径、观测矩形支持域，以及 EXP-053 的 5×32、8×8 两个配置。每个模型、配置、种子计划使用 4,999 次独立 pilot 模拟和 4,999 次独立 calibration 模拟，合计 9,998 次。

pilot 仅用于估计每个格子的均值和标准差；calibration 使用 pilot 固定参数独立生成最大绝对标准化残差的零分布。零方差格不再以 sd=1 代替：若观测计数与 pilot 零方差格不一致，该案例标记为 inconclusive，不计算 p 值。

## 两个条件零假设
1. **保留径向边际、随机化角度**：有放回抽取观测半径，角度独立均匀抽取；矩形外样本拒绝。
2. **保留角度边际、随机化半径**：有放回抽取观测角度，半径从观测半径经验分布独立抽取；矩形外样本拒绝。

拒绝采样意味着保留的是提议阶段的边际；条件化后边际会有变化。两个模型均是敏感性对照，不是对真实生成过程的断言。

## 当前状态
<badge>等待重新运行</badge>

早期版本的结果已作废：旧实现使用同一批模拟同时估计格子均值/标准差并校准最大残差分布，存在校准数据复用问题；旧版 p 值、最大 |z| 和超越次数均不得引用。

修订版代码已采用独立 pilot 与独立 calibration，但对应 GitHub Actions run（51488628163）以 cancelled 结束，且没有分配 job。因此，目前没有修订版的有效统计结果。下表在新运行成功前不展示任何 p 值。

| 模型 | 配置 | 种子 | 状态 | 联合 p | 超越次数 |
|---|---|---|---|---:|---:|
| preserve-radial-randomize-angle | 5×32 | 0x56ec1001 | pending | — | — |
| preserve-radial-randomize-angle | 5×32 | 0x56ec2002 | pending | — | — |
| preserve-angle-randomize-radius | 5×32 | 0x56ec1001 | pending | — | — |
| preserve-angle-randomize-radius | 5×32 | 0x56ec2002 | pending | — | — |
| preserve-radial-randomize-angle | 8×8 | 0x56ec1001 | pending | — | — |
| preserve-radial-randomize-angle | 8×8 | 0x56ec2002 | pending | — | — |
| preserve-angle-randomize-radius | 8×8 | 0x56ec1001 | pending | — | — |
| preserve-angle-randomize-radius | 8×8 | 0x56ec2002 | pending | — | — |

## 解释与限制
待新运行成功后，才可比较两个零假设对无序点云格计数统计量的解释程度。配置由 EXP-053 筛选，存在选择效应，因此本实验不是独立预注册确认检验。模拟结果只描述无序公开点云相对于指定模型的差异，不提供任何密码学秘密或恢复信息。
