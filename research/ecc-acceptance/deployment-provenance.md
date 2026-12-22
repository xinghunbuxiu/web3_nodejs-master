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
