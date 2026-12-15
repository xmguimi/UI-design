# 04 · Aceternity UI

[Tailwind + Motion 高级 React 组件库](https://ui.aceternity.com) 的本地镜像：把官方 registry 里的组件源码抓下来，配上官方文档页里的示例，编译成可直接预览、可复制源码的画廊。

## 这里有什么

- `components/ui/` —— **115 个官方组件源码**（`registry.json` 里全部 `registry:ui` 项，逐文件取自 `ui.aceternity.com/registry/<name>.json`）。
- `components/hooks/` —— 组件用到的 hook（如 `use-outside-click`）。
- `demos/` —— 102 个官方示例（`<name>Demo.tsx`），源码取自每个组件文档页内嵌的示例代码。
- `shim/` —— 本地垫片：`@/lib/utils` 的 `cn()`、`next/image` 空实现、字体占位。
- `build/` —— 构建链：`demos.json`（示例清单）、`gallery.json`（画廊数据）、`entry.gen.tsx`（esbuild 入口）、`input.css`（Tailwind 入口）、`excluded.json`（未纳入的示例及原因）。
- `dist/` —— `app.js`（全部示例打成一个包）、`tailwind.css`、`app.css`。
- `playground.html` —— 单示例运行时，`?c=<组件名>` 指定渲染哪个。
- `site/` —— 画廊索引页（分类、搜索、悬停实时预览、点击看大图 + 源码 + 一键复制）。

## 本地怎么跑

```bash
# 仓库根目录
node tools/preview.mjs 5190
# 打开 http://localhost:5190/04/
```

## 收录范围

官方 registry 共 323 项（114 个 `registry:ui` + 190 个 `registry:block` + 19 个 `registry:component`）：

- 114 个 `registry:ui` 组件源码**全部收录**。
- 示例：102 个从文档页成功提取；97 个编译通过并进入画廊，5 个剔除（`sparkles`、`tracing-beam`、`compare`、`glowing-effect`、`tailwindcss-buttons`，原因是官方代码依赖旧版 `@tsparticles/react` 的 `initParticlesEngine` 导出或存在语法问题，源码仍保留在仓库里）。
- 190 个 `registry:block`（整段落地页区块）与 19 个 `registry:component` 没有公开的按名 registry JSON 入口，未镜像。

## 与上游的关系

源码版权归 [Aceternity UI](https://ui.aceternity.com)（作者 Manu Arora）所有，此处仅作学习与设计参考的资料归档。
