# UI Design Archive

个人 UI 设计资料库。所有资料按编号归档，一个编号对应一份独立的项目或资料集，互不干扰。

## 目录

- `01` — **DawnUI**：187 个网页微交互组件，纯 HTML/CSS/JS，零依赖、无构建。在线预览：https://xmguimi.github.io/UI-design/
- `02` — **Bencho free blocks**：43 个可交互 React 区块 + 30 个合成界面音效（MIT）。静态画廊，双击 `site/index.html` 即开：卡片里实时运行，点开看全尺寸与对应 `.tsx` / `.css` 源码，带复制按钮。改区块后 `npm install && npm run site` 重建。

## 归档规则

- 一级分类目录：`UI component library/`，用于存放组件库类资料
- 资料不直接铺在分类目录下，一律放进两位编号子目录：`01`、`02`、`03` …
- 编号只增不改，删除的编号不复用
- 每个编号目录自带 `README.md`，写清来源、许可和内容概要
- 新增条目后，在上面的「目录」列表补一行，保持索引与文件同步

## 在线预览

一个 GitHub 仓库的 GitHub Pages 只有一个站点、一个地址。`.github/workflows/pages.yml` 每次推送后先拼一个站点再上传：

- 站点根 https://xmguimi.github.io/UI-design/ —— `01`（DawnUI）
- 子路径 https://xmguimi.github.io/UI-design/02/ —— `02` 的静态画廊

新增编号目录想也在线，在 workflow 的 `Assemble site` 里照样 `cp -a` 一份到 `_site/<编号>/` 即可；也可以另用 Vercel / Cloudflare Pages 指向该子目录，得到独立地址。

注意 GitHub 的文件页面只会显示 HTML 源码，想在浏览器里看到跑起来的组件，要么走上面的 Pages 地址，要么把仓库拉到本地双击 `index.html`。

## 许可

各编号目录的许可独立，以该目录内的许可文件为准。`01` 为 PolyForm Noncommercial 1.0.0，仅限非商业用途。
