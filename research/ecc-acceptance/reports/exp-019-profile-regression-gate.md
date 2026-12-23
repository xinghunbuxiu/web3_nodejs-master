# EXP-019 Profile 变更回归门禁

日期：2026-12-23  
分支：`research/ecc-math-validation`

## 目标

将 EXP-017 的跨实验引用审计与 EXP-018 的参数影响矩阵收敛为回归门禁。门禁检查三类回归：

1. 参数的直接消费者集合是否偏离已验收基线；
2. v1 Profile 的关键参数变异是否被既有严格校验器拒绝；
3. v1/v2 是否按 schema 和 profileId 显式分派，避免静默串版。

## 输入与约束

- Profile v1：`research/ecc-gallery/data/renderer-profile-v1.json`
- Profile v2：`research/ecc-gallery/data/renderer-profile-v2.json`
- 背景 fixture：2,753 条公开背景坐标。
- 轨迹 fixture：43 个公开合成状态。
- 严格校验器：Gallery `validateRendererProfile(profile,bg,traj)`。
- 所有变异只作用于 JSON 深拷贝；不修改 v1/v2 文件、背景 fixture 或轨迹 fixture。

## 直接消费者基线

静态源码提取限定在 EXP-009 至 EXP-014 各自函数体，不把校验器或后续实验的源码误算进消费者。

| Profile 字段 | 预期直接消费者 |
|---|---|
| `quantization.divisorHex` | EXP-009、010、011、012、013、014 |
| `domain.xMax` | EXP-009、010、011、012、013、014 |
| `domain.yMax` | EXP-009、010、011、012、013、014 |
| `plot.xSpanPx` | EXP-011、012、013、014 |
| `plot.ySpanPx` | EXP-011、012、013、014 |
| `viewport.referenceWidth` | EXP-009、010、013、014 |
| `viewport.referenceHeight` | EXP-009、010、013、014 |

实际消费者由当前 Gallery 函数源码提取，并与上述集合逐项比较；新增、缺失或迁移都会使对应字段门禁失败。EXP-015/016 通过共享校验器承担异常配置保护，EXP-017 是跨实验元审计，不计入直接消费者。

## 参数变异拒绝矩阵

每项均深拷贝 v1 Profile 后只修改一个目标参数，并调用现有 `validateRendererProfile`：

| 变异项 | 变异方式 | 预期 | 校验器拒绝原因类别 |
|---|---|---|---|
| 除数 | 除数乘 2 | REJECT | 不支持的除数契约 / Domain 极值不匹配 |
| X Domain | xMax + 1 | REJECT | 固定 Domain 边界不匹配 |
| Y Domain | yMax + 1 | REJECT | 固定 Domain 边界不匹配 |
| X 像素跨度 | xSpanPx + 1 | REJECT | 像素范围或跨度不匹配 |
| Y 像素跨度 | ySpanPx + 1 | REJECT | 像素范围或跨度不匹配 |
| 参考宽度 | referenceWidth + 1 | REJECT | 不支持的参考视口尺寸 |
| 参考高度 | referenceHeight + 1 | REJECT | 不支持的参考视口尺寸 |

门禁将逐项记录异常消息；任何变异被接受，整体实验即 FAIL。

## 版本隔离检查

- v1 文件必须同时满足 schema `ecc-renderer-profile/v1` 与 profileId `sketch2-source-semantics-1440x900-v1`，且源码严格校验器执行固定 v1 契约。
- v2 文件必须同时满足 schema `ecc-renderer-profile/v2` 与 profileId `sketch2-source-semantics-1440x900-v2`。
- v2 的 projection 元数据必须由 v2 校验分支检查；未知 schema 不得进入 v2 分支。
- 不通过改写旧 v1 文件来模拟 v2。

## 门禁通过条件

- 7/7 字段的实际直接消费者集合与基线完全一致。
- 7/7 参数变异全部由严格校验器拒绝。
- 4/4 版本身份/分派检查通过。
- 原始 Profile 与 fixture 写入次数为 0。

## 验收边界

本实验页面实现了客户端门禁：页面加载时读取线上只读 Profile 与 fixture，运行消费者源码基线检查、内存参数变异和版本身份检查。源码静态检查与数值/校验器逻辑是本次验收证据；浏览器 DOM 实际执行及截图仍需真实浏览器环境独立验收。Cloudflare Pages API 的部署成功不能替代浏览器运行 PASS。

## 结论

EXP-019 把参数消费者清单和严格拒绝行为固化为回归基线。后续任何 Profile 参数变更，都必须显式更新消费者基线或发布新的 Profile 版本；如果旧 Profile 的既定契约发生漂移，门禁应失败，而不是自动修复或兼容降级。


## 自动化执行结果

- GitHub Actions workflow：`ECC Profile Regression Gate`。
- Run ID：`51239316215`；Job ID：`158271596727`。
- 运行分支：`research/ecc-math-validation`；执行提交：`d3f995110baf0ddb1a23b40873f10f5ddd1a646b`。
- 结果：`success`；Node 20 回归脚本实际执行完成。
- 日志摘要：`directConsumerFields=7`、`consumerMatches=7`、`invalidMutationsRejected=7`、`versionChecks=4`、`originalFilesMutated=0`。
- [查看 GitHub Actions 运行记录](https://github.com/xinghunbuxiu/web3_nodejs-master/actions/runs/51239316215)。

本次首次将回归门禁落为独立 Node 脚本，并由仅监听 ECC Gallery/Profile/fixture 变更路径的 branch-scoped workflow 执行。CI 通过是脚本与生产校验器的实际执行证据；不等同于浏览器端页面 DOM 已执行。
