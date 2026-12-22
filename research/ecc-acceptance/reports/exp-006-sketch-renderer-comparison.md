# EXP-006：sketch.js 与 sketch2.js 绘图语义对照

**状态：INSPECTED（静态源码审计 + 合成拓扑示意）；浏览器截图验收 NOT RUN。**

## 目的

区分两个历史 renderer 的数据层、连线规则、坐标映射、重绘行为与运行前提。页面示意统一使用 EXP-001 的 43 个公开合成坐标，仅比较绘图拓扑；不复现秘密相关的表项选择，不使用内部索引或真实用户输入。

## 源码结论

| 项目 | `sketch.js` | `sketch2.js` |
|---|---|---|
| 初始背景数据 | `otherPoints[0]` + 从 `p0[0]` 计算的 3 个倍点 | `otherPoints[0]` + 展开 `lookTables,p0…p41` 的 2,753 条记录 |
| 轨迹数据 | `PnPoints` 被追加进共享 `dataset` | `PnPoints` 复制到独立 `trajectoryPoints1` |
| 连线拓扑 | 遍历 `allPoints[42]`，每个点分别与 `otherPoints[0]` 构成二点线段；即锚点线束，不是 PnPoints 连续轨迹 | 将 `PnPoints` 按现有数组顺序映射为 `trajectoryData`，由单个 D3 line generator 生成连续折线 |
| 标记样式 | dataset 中所有圆半径固定 20；轨迹点与背景点没有独立半径语义 | 背景点默认半径 3，otherPoints 半径 10；轨迹首/尾半径 9/10，中间 5 |
| 标签 | 50px | 12px |
| 画布尺寸 | `2×innerWidth−300`, `2×innerHeight−300` | `2×innerWidth−100`, `2×innerHeight−100` |
| 重绘 | 清除 SVG 圆和轴，但不清空 dataset；每次把 PnPoints 再追加，可能累计重复记录 | 清除轨迹圆/线和轴；背景 dataset 保持独立，不因轨迹重绘重复追加 |
| 坐标比例 | X/Y 分别按各自 domain 映射到不同像素范围，未保持等比例 | 同样使用独立 xScale/yScale，未保持等比例 |

## `sketch.js` 的执行阻断

当前源码第二行：

```js
const xyScale = BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffff d');
```

字符串在末尾包含空格和字符 `d`，不是合法的 BigInt 十六进制字面值。初始化该常量时会抛出异常，后续顶层初始化、首次绘图和 `setup()` 事件绑定不能据此视为已执行。此处区分“静态代码写了什么”与“浏览器运行出了什么”。

此外，`Ecc/index.html` 的脚本顺序为 D3 → `eth.js` → `points.js` → `sketch.js`。入口确实引用 `sketch.js`，但上述初始化错误阻断其后续脚本执行；`sketch2.js` 未被该入口引用。

## 合成拓扑示意的定义

工作台 EXP-006 使用 EXP-001 的 43 个合成点：
- 左图：取合成点序列的第一个点作为**示意锚点**，连接到其余 42 点，展示“锚点线束”拓扑。
- 右图：按 fixture 的 1…43 顺序连接成连续折线。
- 两图共用同一组坐标、相同坐标范围与等比例映射；锚点仅为演示选取，不声称它等于原始 `otherPoints[0]`。
- 这不是历史 H5 原图复刻，也不是对原始点表连线行为的运行截图。

## 验收清单

- [x] 读取并核对两个 renderer 源码。
- [x] 确认 `sketch.js` 的 BigInt 初始化阻断。
- [x] 确认线束与连续折线是不同拓扑。
- [x] 使用 EXP-001 fixture 建立安全的双拓扑示意。
- [ ] 浏览器实际加载、截图与交互验收。
- [ ] 获取历史 H5 的原始部署 URL/构建产物，建立像素级复刻基准。

## 结论

不能把 `sketch.js` 的锚点线束与 `sketch2.js` 的有序折线拼接描述成同一张历史图。当前能确认的是两个文件的静态绘图语义；实际部署版本和历史截图仍未证实。
