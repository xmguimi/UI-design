# 07 · Motion Primitives

在线预览：<https://xmguimi.github.io/UI-design/07/>

`motion-primitives.com` 的开源组件（MIT，作者 Julien Thibeaut / ibelick）。仓库里的不是截图也不是外链，是原仓库的 React 源码加上官方的 94 个示例，编译成一个可以直接跑的产物。

## 取的是什么

- 组件源码：上游 `components/core/*.tsx`（33 个）、`components/ui/*.tsx`（4 个）、`lib/utils.ts`、`hooks/`
- 示例源码：上游 `app/docs/<组件>/<组件>-<示例>.tsx`，共 94 个，全部原样拷贝，没有改写

## 目录

```
07/
├── components/          上游组件源码（core / ui / website）
├── demos/               94 个官方示例，按组件分目录
├── hooks/ lib/          组件依赖的 hooks 与工具函数
├── build/               构建脚本（gen-entry、esbuild、tailwind 输入）
├── dist/                产物：app.js（含 React 与全部示例）+ app.css
├── playground.html      单示例运行页，?c=组件/示例
└── site/                画廊页（发布到 /07/）
```

## 为什么是编译产物

这些组件是 TypeScript + Tailwind v4 + motion。要"逐个复制粘贴就能跑"，只能在本地把它们 bundle 成一份 JS 和一份 CSS，页面里用 iframe 加载 `playground.html?c=<key>` 渲染对应示例。源码本身仍然完整放在 `components/` 与 `demos/`，复制按钮给的就是原始 TSX。

## 重建

```bash
# 在一份临时目录里装依赖
npm i react@18 react-dom@18 motion clsx tailwind-merge lucide-react \
      class-variance-authority react-use-measure \
      @radix-ui/react-slot @radix-ui/react-tooltip @radix-ui/react-scroll-area \
      @radix-ui/react-dropdown-menu @radix-ui/react-label \
      esbuild @tailwindcss/cli tailwindcss-animate

node build/gen-entry.mjs <仓库绝对路径>/07
node build/build.mjs <仓库绝对路径>/07 <临时目录>
npx @tailwindcss/cli -i <临时目录>/tw.css -o <仓库>/07/dist/app.css --minify
node tools/build-react-gallery.mjs 07
```

`tw.css` 由上游 `app/globals.css` 复制而来，只去掉了 typography 插件与 Geist 字体变量，再补三行 `@source` 指向本目录。

## 许可

上游 MIT，见 <https://github.com/ibelick/motion-primitives>。
