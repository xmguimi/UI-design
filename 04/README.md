# 04 · Aceternity UI

[Tailwind + Motion 高级 React 组件库](https://ui.aceternity.com) 的本地镜像：把官方 registry 里的组件源码抓下来，配上官方文档页里的示例，编译成可直接预览、可复制源码的画廊。

## 这里有什么

- `components/ui/` —— **115 个官方组件源码**（`registry.json` 里全部 `registry:ui` 项，逐文件取自 `ui.aceternity.com/registry/<name>.json`）。
- `components/hooks/` —— 组件用到的 hook（如 `use-outside-click`）。
- `demos/` —— **372 个官方示例（`<name>__v1..N.tsx`）**，源码取自每个组件文档页内嵌的全部示例代码，一个组件的多个动效变体各占一个文件。
- `shim/` —— 本地垫片：`@/lib/utils` 的 `cn()`、`next/image` 空实现、字体占位。
- `build/` —— 构建链：`demos.json`（示例清单）、`gallery.json`（画廊数据）、`entry.gen.tsx`（esbuild 入口）、`input.css`（Tailwind 入口）、`excluded.json`（未纳入的示例及原因）。
- `dist/` —— `app.js`（全部示例打成一个包）、`tailwind.css`、`app.css`。
- `playground.html` —— 单示例运行时，`?c=<组件名>` 指定渲染哪个。
- `site/` —— 画廊索引页（分类、搜索、悬停实时预览、卡片中文简介、点击看大图 + **变体切换** + 源码 + 一键复制）。

## 本地怎么跑

```bash
# 仓库根目录
node tools/preview.mjs 5190
# 打开 http://localhost:5190/04/
```

## 收录范围

官方 registry 共 323 项（114 个 `registry:ui` + 190 个 `registry:block` + 19 个 `registry:component`）：

- 114 个 `registry:ui` 组件源码**全部收录**。
- 示例：从 102 个文档页共提取 **372 个示例**（按源码去重），其中 **351 个编译通过并进入画廊**，21 个剔除（整组 5 个组件 —— `sparkles`、`tracing-beam`、`compare`、`glowing-effect`、`tailwindcss-buttons`，外加 `ascii-art__v3`、`text-flipping-board__v3` 两个单独变体；原因是官方代码依赖旧版 `@tsparticles/react` 的 `initParticlesEngine` 导出或存在语法问题，源码仍保留在仓库里）。最终画廊为 **97 个组件卡片 / 351 个可运行变体，单组件最多 13 个变体**；点开卡片可在弹层里切换变体，预览与源码同步切换。
- 190 个 `registry:block`（整段落地页区块）与 19 个 `registry:component` 没有公开的按名 registry JSON 入口，未镜像。

## 与上游的关系

源码版权归 [Aceternity UI](https://ui.aceternity.com)（作者 Manu Arora）所有，此处仅作学习与设计参考的资料归档。
