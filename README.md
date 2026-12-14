# UI Design Archive

个人 UI 设计资料库。所有资料按编号归档，一个编号对应一份独立项目或资料集，互不干扰。

在线浏览：**https://xmguimi.github.io/UI-design/**

## 目录

`01`、`02` 是完整可交互的站点，`03`–`26` 是动效参考站的介绍页（官网入口 + 简介 + 预览图）。

- `01` [DawnUI](https://github.com/csuyincs-creator/dawnui) — 187 个网页微交互，纯 HTML/CSS/JS，零依赖、无构建
- `02` Bencho Free Blocks — 43 个可交互 React 区块 + 30 个界面音效（MIT），静态画廊，卡片里实时运行，点开看全尺寸与对应 `.tsx` / `.css` 源码
- `03` [Motion](https://motion.dev) — 原 Framer Motion，React 弹簧动画库，layoutId 与手势
- `04` [Aceternity UI](https://ui.aceternity.com) — Tailwind + Motion 高级 React 组件库
- `05` [Animate UI](https://animateui.dev) — 轻量 CSS/JS 动画组件集合
- `06` [21st.dev](https://21st.dev) — AI 驱动的 shadcn 风格 React 组件社区，内置 MCP
- `07` [Motion Primitives](https://motion-primitives.com) — 基于 Motion 的轻量原生组件
- `08` [GSAP Demos](https://gsap.com/demos) — GSAP 官方案例，时间线与 SVG 动画
- `09` [Animista](https://animista.net) — 在线 CSS 动画生成器
- `10` [React Bits](https://reactbits.dev) — React 视觉动效组件，WebGL 与粒子特效
- `11` [Magic UI](https://magicui.design) — shadcn 配套高级动效组件
- `12` [Codrops](https://codrops.com) — 老牌前端创意实验站，WebGL/Shader 实验
- `13` [Rive Community](https://rive.app/community) — 矢量交互动画，骨骼与状态机
- `14` [Uiverse](https://uiverse.io) — 社区组件库；已归档 66 个组件（11 类），页面内实时运行 + 源码可复制
- `15` [Unicorn Studio](https://unicorn.studio/inspiration) — 网页交互动效灵感画廊
- `16` [Lottielab](https://lottielab.com/templates) — Lottie 动画模板库
- `17` [Design Spells](https://designspells.com) — 微交互灵感站，hover 与过渡细节
- `18` [Transitions.dev](https://transitions.dev) — 页面转场动画专题
- `19` [Originkit](https://originkit.dev) — AI 友好动效组件库，支持 MCP
- `20` [Pixel Perfect UI](https://pixelperfectui.com) — 高精度 UI 组件，像素级还原
- `21` [Inspira UI](https://inspira-ui.com) — Tailwind 组件库，平滑入场动画
- `22` [Lightswind UI](https://lightswindui.com) — 轻量 Tailwind 组件，低性能消耗
- `23` [UI Beats](https://uibeats.com) — 微交互灵感合集，小元素动态反馈
- `24` [Vanta.js](https://www.vantajs.com) — WebGL 背景特效，一行接入 3D 背景
- `25` [LDRS](https://uiball.com/ldrs) — 开源加载动画集合；已归档全部 44 个 loader 与 npm 包源码，页面内实时运行
- `26` [ThreeUI](https://threeui.com) — Three.js 封装的 3D 网页 UI 组件

## 归档规则

- 一级分类目录：`UI component library/`，存放组件库与动效资料
- 资料不直接铺在分类目录下，一律放进两位编号子目录：`01`、`02`、`03` …
- 编号只增不改，删除的编号不复用
- 每个编号目录自带 `README.md`，写清来源、许可和内容概要
- 新增条目后，在上面的「目录」列表补一行，保持索引与文件同步

## 在线预览与站点结构

`.github/workflows/pages.yml` 每次推送后先拼一个站点再上传，推送到 `main` 自动重建：

- `/` — 索引页，编号总览 + 类别筛选
- `/01/` — DawnUI 完整站点
- `/02/` — Bencho 静态画廊
- `/03/` … `/26/` — 各动效参考站介绍页

注意 GitHub 的文件页面只会显示 HTML 源码，想在浏览器里看到跑起来的组件，走上面的 Pages 地址，或把仓库拉到本地双击 `index.html`。

## 新增条目怎么做

索引页与 `03`–`26` 的介绍页由脚本生成，不要手改：

1. 在 `tools/sites.json` 追加一条（`id`、`title`、`url`、`desc`、`tags`、`cat`、`mark`，有图则加 `thumb`）
2. 运行 `node tools/gen-pages.mjs` 重新生成根 `index.html` 和各详情页
3. 预览图放到 `UI component library/assets/thumbs/<编号>.jpg`
4. 在 workflow 的 `Assemble site` 里为该编号加一行 `cp`（若是完整站点）
5. 提交推送，Actions 自动部署

## 许可

各编号目录的许可独立，以该目录内的许可文件为准。`01` 为 PolyForm Noncommercial 1.0.0，仅限非商业用途；`02` 为 MIT。`03`–`26` 仅收录站点简介、链接与分享封面图，版权归各站点所有。
