# ECC H5 部署来源核查

核查日期：2026-12-22  
仓库：`xinghunbuxiu/web3_nodejs-master`  
分支：`research/ecc-math-validation`  
核查分支 HEAD：`736515f99e556eac9996c8678884edd3e74bed14`

## 核查范围与结果

对该分支完整 Git tree（268 个路径，GitHub 返回 `truncated=false`）进行路径盘点：

- HTML 页面只有 `Ecc/index.html`、`Ecc/index1.html`、`Ecc/test.html`。
- 没有发现 `wrangler`、`vercel`、`netlify`、`firebase`、Pages 或其他部署配置文件。
- `.github/workflows` 中可见的是 ECC 研究/审计 workflow；没有发现将 H5 发布到 Pages、对象存储或其他站点的部署 workflow。
- `Ecc/index.html` 的脚本顺序为 D3、`eth.js`、`points.js`、`sketch.js`。
- `Ecc/index1.html` 的脚本顺序为 D3、`eth.js`、`points.js`、`sketch1.js`。
- `Ecc/sketch2.js` 存在于仓库，但两个入口 HTML 均未引用它。
- `Ecc/test.html` 是独立的曲线演示页面，不是上述 comb H5 的入口。

## 当前可成立的结论

1. 在当前分支快照中，无法从仓库配置确认 H5 的线上部署平台、域名、发布目录或部署时使用的 commit。
2. 当前仓库只证明了两个 comb 页面入口及其各自脚本引用；不能证明其中任一页面就是用户此前看到的线上历史版本。
3. `sketch2.js` 不能因为数据点更完整就自动被认定为正式版本，也不能通过手动注入 HTML 后把结果称为历史原图复现。
4. 要将某个版本认定为原始 H5，仍需取得历史页面 URL、部署产物/构建记录，或用户保存的原始页面文件及其资源版本。

## 验收处理

在拿到上述部署证据前：

- 主线先以公开合成 fixture 对正向数学与绘图数据结构做独立验收；
- 将 `sketch.js`、`sketch1.js`、`sketch2.js` 保留为不同实验分支，不混接；
- 原始 H5 图像复现保持 `NOT RUN`；
- 不输入真实私钥，不提取或利用页面暴露的输入相关内部索引。


## 研究展示页部署与静态资源完整性（2026-12-22）

上述“无法确认历史 H5 部署平台”的结论仅针对原始 `Ecc/` H5，不代表研究展示页没有部署。研究验收 Gallery 使用既有 Cloudflare Pages 项目 `ecc-research-gallery`，通过 Pages Direct Upload API 发布，固定实验目录位于 `research/ecc-gallery/index.html`。

### HTTP 500 根因

实验页面的数据加载统一依赖相对路径下的 JSON fixture。此前 Direct Upload 脚本使用截断 SHA-256 生成 manifest 资源键；Pages API 仍可能接受 deployment 创建请求，但如果 manifest 引用的 hash 没有对应的已上传资源，实际访问该路径会返回 HTTP 500。

Cloudflare Pages 当前 Direct Upload 文档规定的 Wrangler 兼容资源键为：

```
lowercase_hex(BLAKE3(base64(file_bytes) + extension))[0:32]
```

其中 extension 不带点号，例如 `html`、`json`。文件路径必须以 `/` 开头；manifest 的每个资源键都必须在创建 deployment 前通过 `POST /pages/assets/upload` 注册。

### 修复记录

- 使用 BLAKE3 标准测试向量验证本次实现：空输入和 `abc` 均与标准摘要一致。
- 对 Gallery 的 `index.html`、`exp-001-source-fixture.json`、`exp-005-public-background-cloud.json` 重新计算正确键。
- `check-missing` 返回三个资源全部缺失；上传结果 `successful_key_count=3`、`unsuccessful_keys=[]`。
- 完成 `upsert-hashes` 并重新创建 Pages deployment。
- Deployment：`c422e5e9-ae2c-43e6-a5b5-6effae7ff205`；URL：`https://c422e5e9.ecc-research-gallery.pages.dev`；Cloudflare API 的最终阶段为 `deploy / success`。
- API 返回的部署 manifest 包含三个新 BLAKE3 资源键，与本次上传清单一致。

### 验收边界

Cloudflare 控制面确认资源上传成功、manifest 对应正确、deployment 成功；当前工具环境无法直接访问 `pages.dev` 公网主机，因此仍需在普通浏览器打开页面并检查各实验数据加载状态，才能将端到端 HTTP 访问标记为 PASS。部署成功不等同于浏览器访问验收。
## Gallery EXP-010 部署记录（2026-12-22）

- Gallery 固定项目：`ecc-research-gallery`（复用既有 Pages 项目）。
- 分支：`research/ecc-math-validation`；关联提交：`1bf3850f0acce968c092781ccf00096751e0ec4e`。
- Deployment ID：`7488d20c-c899-48bd-97c4-5cf77298b081`。
- Preview URL：`https://7488d20c.ecc-research-gallery.pages.dev`。
- Alias：`https://research-ecc-math-validation.ecc-research-gallery.pages.dev`。
- Cloudflare API 返回最新阶段 `deploy / success`；部署文件清单：`/index.html` → `9a8d1ea63436361032c6183575fba90d`；`/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`；`/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`。
- BLAKE3 实现通过 empty 与 abc 标准向量；check-missing 返回无缺失资源。本次部署 API 侧验收通过。
- Web 抓取工具无法访问 pages.dev 域名，因此本次部署的浏览器端真实响应仍需以用户浏览器检查为准；不能把 API deploy success 等同于浏览器截图验收。


## Gallery EXP-011 部署记录（2026-12-22）

- 固定 Pages 项目：`ecc-research-gallery`；复用既有 Pages 项目，没有创建新站点。
- 分支：`research/ecc-math-validation`；关联提交：`09e713bc4ad777e6686569564425228e48fc0b7f`。
- Deployment ID：`7244f5f2-039d-4b60-a6c4-ac7222a57262`。
- Preview URL：`https://7244f5f2.ecc-research-gallery.pages.dev`。
- Direct Upload 资源键按 Cloudflare 规则 `BLAKE3(UTF-8(base64(file_bytes) + extension))[0:32]` 计算：
  - `/index.html` → `76d47999cc4499f2516d2f13b7b47bdb`
  - `/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`
  - `/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`
- BLAKE3 empty 与 abc 标准向量自检通过；check-missing 返回 index.html 1 项缺失，上传结果 `successful_key_count=1`、`unsuccessful_keys=[]`；两个 JSON fixture 已存在并复用。
- Cloudflare deployment API 返回最新阶段 `deploy / success`，触发元数据中的分支和提交 SHA 与本次 Gallery 更新一致。
- 浏览器抓取工具无法访问 pages.dev 公网主机，因此 API 部署通过，但浏览器端页面加载、交互与截图验收仍 NOT RUN。


## Gallery EXP-012 部署记录（2026-12-22）

- 固定 Pages 项目：`ecc-research-gallery`；复用原项目。
- 分支：`research/ecc-math-validation`；最终导航排序提交：`e57fc9ff2c03d16598943f57819a278b1516b2b9`。
- 最终 Deployment ID：`dbd6f4b3-e16c-4779-9dcf-aee6f9566d2d`。
- 最终 Preview URL：`https://dbd6f4b3.ecc-research-gallery.pages.dev`。
- 前一版内容部署（EXP-012 功能页，尚未排序导航）ID：`02fc0501-655f-450d-9607-a47306f9998e`，由最终排序版本取代。
- 最终 Direct Upload 资源键按 `BLAKE3(UTF-8(base64(file_bytes) + extension))[0:32]` 计算：
  - `/index.html` → `0e752c8b42e408827978be43449c8d01`
  - `/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`
  - `/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`
- BLAKE3 empty 与 abc 标准向量自检通过；check-missing 返回 index.html 1 项缺失，上传结果 `successful_key_count=1`、`unsuccessful_keys=[]`；两个 JSON fixture 已存在并复用。
- Cloudflare deployment API 最终阶段 `deploy / success`，触发分支、提交 SHA 和提交说明均与最终导航排序提交一致。
- 浏览器端页面加载、交互与截图尚未独立验收（NOT RUN）。


## Gallery EXP-013 Profile 版本化部署记录（2026-12-22）

- 固定 Pages 项目：`ecc-research-gallery`；复用既有项目，没有创建新站点。
- 分支：`research/ecc-math-validation`；最终 Gallery 代码提交：`1a18fbf8d5bd10bd535702475c9aecd568f7cefe`。
- 最终 Deployment ID：`6b7c5a87-cf53-45e2-b0db-a9eb4959e270`。
- Preview URL：`https://6b7c5a87.ecc-research-gallery.pages.dev`。
- Cloudflare deployment detail 确认 `deploy / success`；trigger branch、commit SHA 和 commit message 与本次 Gallery 更新一致，`commit_dirty=false`。
- BLAKE3 empty 与 abc 标准测试向量通过；check-missing 返回 1 项缺失（更新后的 index.html），上传 `successful_key_count=1`、`unsuccessful_keys=[]`；profile JSON 与两份 fixture 资源复用；upsert 成功。
- 最终 manifest 资源键：
  - `/index.html` → `e01075f8ccee527e0d9e03c5154b61f0`
  - `/data/renderer-profile-v1.json` → `c31cc1295a1bee3b2725ab32576fba5e`
  - `/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`
  - `/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`
- Profile 文件 SHA-256：`2ed9e5bfa853ae305de9108ce1f29fea9be4d0750019e144f2cc44a9b4bf9fea`。
- 固定参数：除数 (2^{236}-1)；背景 Domain maxX=1,047,478、maxY=1,047,930；参考视口 1440×900；SVG 2780×1700；绘图区 2690×1640 px。
- 浏览器抓取工具无法访问 pages.dev，因此 Cloudflare API 部署状态为 PASS；浏览器端实际加载、交互和截图仍 NOT RUN，需在普通浏览器打开链接验收。


## Gallery EXP-014 Shared Renderer Profile 接入部署（2026-12-22）

- Pages 项目：`ecc-research-gallery`（复用原项目）。
- 分支：`research/ecc-math-validation`；部署代码提交：`a133a08a6156edcc46868a5cf8b420bbb38336b0`。
- Deployment ID：`bce1a878-2939-49df-a911-1a47ee2c8cd9`。
- Preview URL：`https://bce1a878.ecc-research-gallery.pages.dev`。
- Cloudflare deployment detail：`deploy / success`；trigger branch 和 commit SHA 匹配，`commit_dirty=false`。
- BLAKE3 empty/abc 标准向量通过；check-missing 检出 1 项（更新后的 index.html），上传结果 `successful_key_count=1`、`unsuccessful_keys=[]`；Profile 和两份公开 fixture 复用；upsert 成功。
- 最终 manifest：
  - `/index.html` → `c68b0dcabab7c8ad91ce09a8daa5bcc2`
  - `/data/renderer-profile-v1.json` → `c31cc1295a1bee3b2725ab32576fba5e`
  - `/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`
  - `/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`
- 静态源码审计：EXP-009、010、012 均 fetch 同一 Profile，均使用 profile.quantization.divisorHex；三个函数区间内未发现各自硬编码除数或 maxX/maxY。背景极值独立复算与 Profile 一致；五组视口复算与原基准一致。
- Gallery 浏览器运行时的 EXP-014 自动检查已加入，但当前未取得真实浏览器执行结果；页面交互状态仍需浏览器打开后确认，不能仅凭 API 部署成功判为浏览器 PASS。


## Gallery EXP-014 加强验收部署（2026-12-23）

- Pages 项目：`ecc-research-gallery`，复用既有项目。
- 分支：`research/ecc-math-validation`；部署提交：`b49fedf723e9fb53848abac22c05cceaab43d9d6`。
- Gallery 运行时检查更新提交：`13d49b281cef86ef63e7a1928ed70029dfb2534b`；EXP-014 报告更新提交：`9527e8f76b8d041cb924032173d804975a2977f0`。
- README 验收索引更新提交：`b49fedf723e9fb53848abac22c05cceaab43d9d6`。
- Deployment ID：`6807e9e5-22b2-4573-ae0b-8e04913cab79`。
- Preview URL：`https://6807e9e5.ecc-research-gallery.pages.dev`。
- Cloudflare deployment detail 核验：`deploy / success`；trigger branch/commit 与部署提交一致，`commit_dirty=false`。
- BLAKE3 empty/abc 标准向量自检通过；更新后的 `/index.html` 资源键：`2d6c605c3c3f86bfef4322cc9a7cf652`；上传成功 1 项，失败 0 项；Profile 与两份 fixture 资源复用。
- 最终 manifest：
  - `/index.html` → `2d6c605c3c3f86bfef4322cc9a7cf652`
  - `/data/renderer-profile-v1.json` → `c31cc1295a1bee3b2725ab32576fba5e`
  - `/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`
  - `/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`
- 新增/强化断言：三项实验的除数与 Domain 依赖、EXP-009/010 像素范围与视口依赖、EXP-012 像素跨度依赖、43 点映射交叉比较、maxX+1 变异检测、Profile SHA-256 指纹。
- 浏览器页面实际加载、运行时 PASS 和截图仍 NOT RUN；API deploy success 不等同于浏览器验收。


## Gallery EXP-015 Profile 异常配置拒绝部署（2026-12-23）

- Pages 项目：`ecc-research-gallery`，复用既有项目。
- 分支：`research/ecc-math-validation`；部署提交：`da4bcf310e2e5cb5ea7034dc7f79f417216cf7ec`。
- Gallery EXP-015 代码提交：`2201517a90b6687b5c293843e38b5b7fbf3ed9af`。
- EXP-015 报告提交：`14690b9e9f64120dfb4d64008cd7818ae800dcf1`；README 更新提交：`da4bcf310e2e5cb5ea7034dc7f79f417216cf7ec`。
- Deployment ID：`7a1f3d33-6cc2-448c-82f9-10b0c1747fa0`。
- Preview URL：`https://7a1f3d33.ecc-research-gallery.pages.dev`。
- Cloudflare deployment detail 核验：`deploy / success`；trigger branch/commit 与部署提交一致，`commit_dirty=false`。
- BLAKE3 empty/abc 标准向量自检通过；更新后的 `/index.html` 资源键：`52581ee20a7883846a00860ebbb3ad8b`；上传成功 1 项，失败 0 项；Profile 与两份 fixture 资源复用。
- Gallery 新增严格 Profile 校验器与 9 项负向测试：Schema 版本、量化除数、Domain、轨迹点数、绘图跨度、绘图区越界、未知字段、轨迹顺序、背景记录缺失。
- 浏览器实际执行 9 项负向测试与截图仍 NOT RUN；API deploy success 不等于浏览器运行 PASS。


## Gallery EXP-016 Profile 版本兼容性部署记录

- 固定 Pages 项目：`ecc-research-gallery`，复用既有项目；分支 `research/ecc-math-validation`。
- 新增独立 v2 Profile 资源 `/data/renderer-profile-v2.json`；历史 v1 Profile 不覆盖。
- Gallery 增加固定 EXP-016：v1/v2 显式分派、43 点映射一致性比较、四项不兼容变异拒绝。
- 本轮 GitHub 内容提交已完成：Gallery EXP-016 初版 `b7d30864176a0ba7dd3cb94ef49713d64596b487`；v2 Profile `dfc0aedab8b8a7c3c5f0e7bce061bc1d4221d229`；报告 `1ce0e1074d52314a0d688f942707dab21da1976d`；README `6fa8dc958fed4abd2a12b267b0e8523f10201090`；来源记录 `c33c42763240a71db0b41156933f2f20c762bf57`；映射公式修正 `a835f07152ec68c23de66fe6232da7bb4c75e7cd`。
- Cloudflare Pages Direct Upload 已完成，复用项目 `ecc-research-gallery`，未创建新站点。
- Deployment ID：`e41878be-28fd-4acc-acfd-aebf3cc818c1`；Preview URL：`https://e41878be.ecc-research-gallery.pages.dev`。
- 触发分支：`research/ecc-math-validation`；关联提交：`fb578952f33cf9f7c50ac4704fa38d911622d31c`；`commit_dirty=false`。
- Cloudflare Deployment detail：`latest_stage.name=deploy`、`status=success`。
- BLAKE3 empty/abc 标准向量自检通过；本次新增上传 2 项、失败 0 项；check-missing 后上传 index 与 v2 profile。
- Manifest 资源键：`/index.html` → `c474fd25875033292e39961703180766`；`/data/renderer-profile-v1.json` → `c31cc1295a1bee3b2725ab32576fba5e`；`/data/renderer-profile-v2.json` → `c93f380c07fc1e8d94487dfd21fcf436`；`/data/exp-001-source-fixture.json` → `690dd2dc6213fbedac2d93a672f992d3`；`/data/exp-005-public-background-cloud.json` → `32c356e6310eb949a0a1e2acb4049a2d`。
- Pages 公网端到端探测在当前工具环境返回 HTTP 403（HTML 与 JSON 路径均如此），不能据此判定资源缺失或浏览器运行成功；页面 JS、EXP-016 表格与交互仍需普通浏览器验收。
- 浏览器实际运行和截图仍需单独验收；API 部署成功不等于浏览器 PASS。


## Gallery EXP-017 跨实验 Profile 引用审计部署记录

- 新增固定实验 17，审计 EXP-009 至 EXP-016 的 Profile 引用矩阵。
- EXP-011 已从硬编码除数改为读取 `renderer-profile-v1.json`；既有数据算法与参数不变。
- Pages 项目：`ecc-research-gallery`（复用原项目）。
- Deployment ID：`10d3813a-806b-4d8a-9ad2-e60901d1bfac`；Preview URL：`https://10d3813a.ecc-research-gallery.pages.dev`。
- 分支 `research/ecc-math-validation`；触发提交 `14c22333a40c5591a327be9592b886c941d42020`；`commit_dirty=false`；Cloudflare `deploy / success`。
- BLAKE3 empty/abc 自检通过；check-missing 无缺失；新增 index 资源键 `09633ef1926e4484a73239d274fa2c10`；v1/v2 Profile 和两份 fixture 资源复用。
- 浏览器运行与截图仍 NOT RUN，需独立验收。


## Gallery EXP-018 部署记录（2026-12-23）

- 固定 Pages 项目：`ecc-research-gallery`；复用既有项目，不创建新站点。
- 分支：`research/ecc-math-validation`；触发提交：`d388732bb1565d533113ac91f80c8d9553b19776`；`commit_dirty=false`。
- Deployment ID：`c7226e02-8c18-4eba-81f0-0e9f346ec146`。
- Preview URL：`https://c7226e02.ecc-research-gallery.pages.dev`。
- `/index.html` Cloudflare asset key：`e49001b17fff01ec0c6ae96de3205ace`；本次仅上传该资源。
- 复用资源：EXP-001 fixture `690dd2dc6213fbedac2d93a672f992d3`；EXP-005 背景 fixture `32c356e6310eb949a0a1e2acb4049a2d`；Profile v1 `c31cc1295a1bee3b2725ab32576fba5e`；Profile v2 `c93f380c07fc1e8d94487dfd21fcf436`。
- BLAKE3 empty/abc 标准向量通过；check-missing、上传、upsert-hashes 均完成；Cloudflare deployment 最终阶段 `deploy / success`。
- 浏览器抓取工具无法访问 pages.dev；普通浏览器实际加载、交互和截图验收仍 NOT RUN。


## Gallery EXP-018 最终修正版部署（2026-12-23）

- 固定 Pages 项目：`ecc-research-gallery`。
- Deployment ID：`a93b6c54-90a3-49d2-9f7f-7a59ad1dc22f`。
- Preview URL：`https://a93b6c54.ecc-research-gallery.pages.dev`。
- 分支：`research/ecc-math-validation`；触发提交：`ff9bd0f32d914a59750932f4ab4aef56c1433300`；`commit_dirty=false`。
- Cloudflare API 最终阶段：`deploy / success`。
- 新 index 资源键：`e515b9f3344381fcf3a4605584ff71aa`；v1/v2 Profile 和两个 fixture 资源均复用既有键。
- 此部署取代本轮较早的 EXP-018 部署 `c7226e02-8c18-4eba-81f0-0e9f346ec146`，修正 EXP-017 元审计被误计为直接消费者，以及 EXP-014 函数提取范围包含校验器的问题。
- 浏览器端实际加载与截图仍 NOT RUN；不得将 API deploy success 等同于页面运行 PASS。


## Gallery EXP-019 部署记录（2026-12-23）

- 固定 Pages 项目：`ecc-research-gallery`，复用既有项目。
- Deployment ID：`b440ea68-28e0-45c8-adbb-0ae780d6a631`。
- Preview URL：`https://b440ea68.ecc-research-gallery.pages.dev`。
- 分支：`research/ecc-math-validation`；触发提交：`5d35a559d1ca12254a8c4acd0d2dbc2c08109ce2`；`commit_dirty=false`。
- Cloudflare API 最终阶段：`deploy / success`。
- index asset key：`251925790e1064960efe0e5a97ddb860`；Profile v1/v2 与两个 fixture 均复用既有资源。
- 自动化回归 workflow：`ECC Profile Regression Gate`；Run ID `51239316215`，Job ID `158271596727`，结果 `success`。
- 回归日志：7/7 消费者基线匹配、7/7 异常参数拒绝、4 项版本检查通过、原始文件变更 0。
- 页面浏览器运行与截图尚未独立验收；API 部署成功与 Node CI PASS 分别记录，不互相替代。


## EXP-020 Gallery 更新状态（2026-12-23）

- Gallery 源码新增固定 EXP-020，提交：`9bcededd627c0cab8ef647160528a0c4aa389d78`；实验回归脚本提交：`f06d8bf497494e8c65f6a7ad776a39fe741edd16`。
- EXP-020 报告提交：`d693016bce4f14a7be5e27620b4e2a15a64914c6`；README 索引提交：`a1ec48f640977b1852f91f6b3198279afd15bcf0`。
- GitHub Actions Run `51239915145` / Job `158273563751` 实际执行 `success`；数值门禁 86 个轴值、6 个边界、2 个半像素探针和负 unsigned 输入拒绝均通过。
- 尝试通过 Pages Direct Upload 更新既有项目 `ecc-research-gallery` 时，Cloudflare `POST /accounts/{account_id}/pages/assets/check-missing` 返回 HTTP 404（code 1000 `not_found`），因此未创建新 deployment；不得把既有 `b440ea68` 页面称为含 EXP-020 的版本。
- 当前状态：GitHub 源码与 CI 已验收；Cloudflare 页面发布待解决 Direct Upload API 端点问题；浏览器 DOM/截图仍 NOT RUN。
