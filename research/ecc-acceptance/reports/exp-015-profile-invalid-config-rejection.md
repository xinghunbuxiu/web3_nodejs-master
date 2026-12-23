# EXP-015：Renderer Profile 异常配置拒绝测试

日期：2026-12-23  
状态：负向测试逻辑已加入 Gallery；浏览器实际执行 NOT RUN  
分支：`research/ecc-math-validation`

## 1. 目标

验证 EXP-013 的 Profile 是严格版本化数据契约。合法基准配置应通过；不兼容版本、坐标参数漂移、数据结构异常和未知字段必须明确拒绝，不允许静默修复或降级。

本实验只校验公开渲染参数、公开背景点云与合成轨迹的完整性，不处理秘密标量、秘密索引或未知点序。

## 2. 基准 Profile

- Schema：`ecc-renderer-profile/v1`
- Profile ID：`sketch2-source-semantics-1440x900-v1`
- 文件：`research/ecc-gallery/data/renderer-profile-v1.json`
- SHA-256：`2ed9e5bfa853ae305de9108ce1f29fea9be4d0750019e144f2cc44a9b4bf9fea`
- 背景记录数：2,753；合成轨迹点数：43
- 除数：(2^{236}-1)
- 固定 Domain：X max=1,047,478；Y max=1,047,930
- SVG：2780×1700；绘图区：2690×1640 px

## 3. 校验器契约

Gallery 的 `validateRendererProfile(profile,bg,traj)` 采用严格字段白名单，并验证：

1. 根对象与所有嵌套配置对象必须包含准确字段集合，不接受未知字段或缺失字段。
2. Schema、Profile ID、Renderer 身份及语义版本必须匹配。
3. Fixture 引用、背景/轨迹记录数必须符合版本契约。
4. 量化除数、位宽与无符号整数除法语义必须匹配。
5. Domain 模式、min/max 与来源说明必须匹配。
6. 参考视口与 SVG 尺寸必须匹配。
7. X/Y 像素范围、跨度和 SVG 边界必须相互一致。
8. 轴映射语义必须是独立线性映射。
9. 背景量化极值必须重新计算并与 Profile 一致。
10. 轨迹必须恰好 43 点，position 从 1 连续递增。

遇到任何不匹配，校验器抛出包含字段或约束名称的错误；不进行自动纠正。

## 4. 负向用例

页面在内存中复制基准对象并注入单一变异，不写回 JSON fixture：

| 用例 | 注入变异 | 预期 |
|---|---|---|
| Schema 版本 | v1 → v9 | REJECT |
| 量化除数 | 改变 divisorHex | REJECT |
| Domain 极值 | xMax + 1 | REJECT |
| 轨迹记录数 | 43 → 42 | REJECT |
| 绘图跨度 | xSpanPx + 1 | REJECT |
| 绘图区边界 | X 右端超出 SVG | REJECT |
| 未知字段 | 根对象增加 debugMode | REJECT |
| 轨迹顺序 | 第二点 position 改为 1 | REJECT |
| 背景记录数 | 删除一条背景记录 | REJECT |

通过条件：基准 Profile PASS，9/9 变异全部 REJECT，意外放行数为 0。

## 5. Gallery 实现

- 新增固定目录项 EXP-015。
- 新增 `validateRendererProfile` 严格校验函数。
- 新增 `drawExp015`，读取正式 Profile 与两份 fixture。
- 对每种异常构造独立内存副本，逐一调用同一校验器。
- 页面显示基准校验、拒绝数量、意外放行数量、数据完整性及逐项错误信息。

## 6. 验收边界

- [x] 负向用例与校验器实现已写入 Gallery 源码。
- [x] 9 类变异用例均有对应预期拒绝逻辑。
- [ ] 浏览器实际执行并确认 9/9 REJECT。
- [ ] 浏览器交互与截图验收。

部署成功只代表静态资源发布成功；在浏览器执行前，不将负向测试结果标为 PASS。

## 7. 结论

Profile 的版本边界必须是 fail-closed：配置版本、量化参数、Domain、像素范围、数据数量或顺序不匹配时，拒绝继续绘制。后续参数变更应发布新的 Profile 版本并更新对应验收 fixture，而不是覆盖旧契约。
