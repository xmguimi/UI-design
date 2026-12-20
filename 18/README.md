# 18 · Transitions.dev

网页转场 / 微交互配方站，官方提供「自带样式注入的 React 组件」源码，本目录收了全部 30 个带 React 版配方的组件。

- `components/*.tsx`：官方 React 源码（每个文件内嵌 CSS，`import` 即生效，无需额外样式表）
- `demos/*.tsx`：渲染包装
- `build/gallery.json`：画廊数据（30 卡 / 11 分组），`src` 内嵌源码供复制
- `dist/app.js`：React 19 + 30 个组件打包（约 200KB）
- `playground.html?c=<key>`：单组件舞台；`site/index.html`：画廊页

## 覆盖情况

站点共 52 个配方，其中 30 个提供 React 版（其余 22 个只给 CSS，属于 Pro/纯 CSS 配方，未纳入画廊，源码可从站点复制）。

注：官方源码的 CSS 模板字符串里有未转义的反引号注释（如 `` `d:` ``），浏览器里能跑但 esbuild 会报语法错。本站点文件已统一转义，`tools/fix18ticks.mjs` 可复现该修复。

## 重建

```bash
node tools/fetch18.mjs      # 抓 sitemap + 各配方的 React 源码
node tools/fix18ticks.mjs   # 转义 CSS 模板里的反引号
node tools/gen18.mjs        # 生成 demos 与 gallery.json
node tools/build18.mjs      # esbuild 打包
node tools/fix18gallery.mjs
node tools/build-gallery-generic.mjs 18
```

## 版权

组件与配方版权归 Transitions.dev 作者所有，仅供学习参考。
