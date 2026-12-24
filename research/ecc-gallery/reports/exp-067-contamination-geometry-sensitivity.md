# EXP-067 · 合成污染几何形态敏感性

## 方法
- 输入：EXP-005 无序公开点云，2753 条原始记录，2648 个去重坐标。
- 固定保留比例 95%，比较四种污染形态：分散、单侧聚集、边界带、环状；污染率 0.25%、1%、2%、5%。
- 比较坐标 MAD、单步 Mahalanobis、六轮迭代 Mahalanobis；每种估计器与自身干净基线比较。
- 共 48 组；不计算 p 值。

## 结果
| 污染形态 | 污染率 | 方法 | 新增点 | 最大谱差 | 主导谐波 |
|---|---:|---|---:|---:|---:|
| diffuse | 0.25% | coordinate-mad | 7 | 0.828557 | k=4 |
| diffuse | 0.25% | robust-mahalanobis-one-step | 7 | 0.715864 | k=4 |
| diffuse | 0.25% | iterative-mahalanobis | 7 | 0.700184 | k=4 |
| diffuse | 1.00% | coordinate-mad | 27 | 1.945461 | k=4 |
| diffuse | 1.00% | robust-mahalanobis-one-step | 27 | 1.961328 | k=4 |
| diffuse | 1.00% | iterative-mahalanobis | 27 | 1.637211 | k=4 |
| diffuse | 2.00% | coordinate-mad | 55 | 3.579204 | k=4 |
| diffuse | 2.00% | robust-mahalanobis-one-step | 55 | 3.946256 | k=4 |
| diffuse | 2.00% | iterative-mahalanobis | 55 | 3.783096 | k=4 |
| diffuse | 5.00% | coordinate-mad | 140 | 8.973461 | k=4 |
| diffuse | 5.00% | robust-mahalanobis-one-step | 140 | 9.231977 | k=4 |
| diffuse | 5.00% | iterative-mahalanobis | 140 | 8.788457 | k=4 |
| one-sided-cluster | 0.25% | coordinate-mad | 7 | 2.146314 | k=4 |
| one-sided-cluster | 0.25% | robust-mahalanobis-one-step | 7 | 2.330774 | k=4 |
| one-sided-cluster | 0.25% | iterative-mahalanobis | 7 | 2.052558 | k=4 |
| one-sided-cluster | 1.00% | coordinate-mad | 27 | 7.592768 | k=4 |
| one-sided-cluster | 1.00% | robust-mahalanobis-one-step | 27 | 7.862419 | k=4 |
| one-sided-cluster | 1.00% | iterative-mahalanobis | 27 | 7.077063 | k=4 |
| one-sided-cluster | 2.00% | coordinate-mad | 55 | 14.164345 | k=4 |
| one-sided-cluster | 2.00% | robust-mahalanobis-one-step | 55 | 14.543233 | k=4 |
| one-sided-cluster | 2.00% | iterative-mahalanobis | 55 | 14.055515 | k=4 |
| one-sided-cluster | 5.00% | coordinate-mad | 140 | 28.614140 | k=8 |
| one-sided-cluster | 5.00% | robust-mahalanobis-one-step | 140 | 28.920537 | k=8 |
| one-sided-cluster | 5.00% | iterative-mahalanobis | 140 | 28.477016 | k=8 |
| boundary-band | 0.25% | coordinate-mad | 7 | 0.669317 | k=4 |
| boundary-band | 0.25% | robust-mahalanobis-one-step | 7 | 0.559134 | k=4 |
| boundary-band | 0.25% | iterative-mahalanobis | 7 | 0.660268 | k=4 |
| boundary-band | 1.00% | coordinate-mad | 27 | 1.666861 | k=4 |
| boundary-band | 1.00% | robust-mahalanobis-one-step | 27 | 1.815029 | k=4 |
| boundary-band | 1.00% | iterative-mahalanobis | 27 | 1.547589 | k=4 |
| boundary-band | 2.00% | coordinate-mad | 55 | 3.055177 | k=4 |
| boundary-band | 2.00% | robust-mahalanobis-one-step | 55 | 3.156165 | k=4 |
| boundary-band | 2.00% | iterative-mahalanobis | 55 | 2.751148 | k=4 |
| boundary-band | 5.00% | coordinate-mad | 140 | 6.824373 | k=4 |
| boundary-band | 5.00% | robust-mahalanobis-one-step | 140 | 6.856229 | k=4 |
| boundary-band | 5.00% | iterative-mahalanobis | 140 | 6.336460 | k=4 |
| ring | 0.25% | coordinate-mad | 7 | 0.822218 | k=4 |
| ring | 0.25% | robust-mahalanobis-one-step | 7 | 0.708817 | k=4 |
| ring | 0.25% | iterative-mahalanobis | 7 | 0.692957 | k=4 |
| ring | 1.00% | coordinate-mad | 27 | 1.788740 | k=4 |
| ring | 1.00% | robust-mahalanobis-one-step | 27 | 2.226644 | k=4 |
| ring | 1.00% | iterative-mahalanobis | 27 | 1.648333 | k=4 |
| ring | 2.00% | coordinate-mad | 55 | 4.027239 | k=4 |
| ring | 2.00% | robust-mahalanobis-one-step | 55 | 4.333636 | k=4 |
| ring | 2.00% | iterative-mahalanobis | 55 | 4.090198 | k=4 |
| ring | 5.00% | coordinate-mad | 140 | 9.525744 | k=4 |
| ring | 5.00% | robust-mahalanobis-one-step | 140 | 9.832140 | k=4 |
| ring | 5.00% | iterative-mahalanobis | 140 | 9.388620 | k=4 |

## 解释边界
污染点完全由实验脚本合成，形态是压力测试情景，不代表真实测量误差分布。指标是同一无序点云上的描述性偏差，不证明生成机制、因果关系或秘密信息。

