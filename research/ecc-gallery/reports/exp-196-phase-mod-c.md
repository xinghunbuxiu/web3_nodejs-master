# EXP-196：相位的模 C 精确分解

## 目标

检验相位
\[
s=\frac{q_0}{4C},\quad C=x^3+7,\quad q_0=(Ap^{-1})\bmod 4C
\]
是否能拆成一个模 C 余数与四分区编号。

## 严格推导

由
\[
4Cx'=A-pq,\quad A=x^4-56x
\]
且 \(x^3\equiv-7\pmod C\)，得到
\[
A=x(x^3-56)\equiv-63x\pmod C.
\]
因此
\[
pq\equiv-63x\pmod C,
\quad q\equiv-63x p^{-1}\pmod C.
\]
又因真实商 \(q\) 与规范代表 \(q_0\) 相差 \(0\) 或 \(-4C\)，所以
\[
\boxed{q_0\equiv-63x p^{-1}\pmod C}.
\]

令
\[
r=(-63x p^{-1})\bmod C,\quad 0\le r<C,
\quad m=\lfloor q_0/C\rfloor\in\{0,1,2,3\}.
\]
则
\[
q_0=mC+r,\qquad
\boxed{s=\frac m4+\frac r{4C}}.
\]

这不是近似式，而是整数精确分解。相位中有两个不同层次：四个粗分区 m，以及区间内的细余数 r/C。

## 实验设计

32 条不同轨道代表元，每条连续计算 4096 个真实 ECC 状态，总计 131,072 个状态。逐状态用 BigInt 验证：
- \(q_0\bmod C=r\)；
- \(m\in\{0,1,2,3\}\)；
- 原来的 \(x'\in\{x_0,x_0+p\}\) 分支重建仍精确。

并统计 m 的频数、r/C 的 32 桶分布，以及 r/C 的均值和方差。统计结果仅描述所抽取轨道窗口，不视为独立均匀性的证明。
