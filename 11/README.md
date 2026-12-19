# 11 · Magic UI

在线预览：<https://xmguimi.github.io/UI-design/11/>

Magic UI 官网 registry 里的组件与示例，原样拷贝进本仓库，用 esbuild + Tailwind 现场编译成一份可运行的 bundle：`registry/example/` 是官方 demo，`registry/magicui/` 是对应组件源码，`components/ui/` 是它依赖的 shadcn 基础件，卡片里 iframe 跑的就是这些源码编译出来的产品。

## 目录

```
11/
├── registry/
│   ├── magicui/      75 个组件源码（官方 registry/magicui 原样）
│   └── example/      177 个官方示例（编译进 bundle 的是 165 个）
├── components/ui/    18 个 shadcn 基础件（button、card、input、tabs…）
├── lib/utils.ts      cn() —— 只留了 clsx + tailwind-merge 的部分
├── build/
│   ├── gen-entry.mjs 生成 entry.tsx（把每个 demo 注册成 window.__DEMOS[key]）
│   ├── build.mjs     esbuild 打包成 dist/app.js（iife，@/ 别名指向本目录）
│   ├── tw.css        Tailwind v4 入口（主题变量 + Magic UI 用到的 keyframes）
│   ├── demos.json    已编译示例清单
│   └── skip.json     没编进来的 12 个示例
├── dist/             app.js（812KB）+ app.css（114KB）
├── playground.html   ?c=<示例 key> 单示例运行页
└── site/             画廊页（发布到 /11/）
```

## 为什么有 12 个没编

这 12 个示例依赖的包超出了本次安装范围：`next/link`（dock、magic-card-demo2）、`react-tweet`（tweet-card 系列）、`shiki`（code-comparison）、`rough-notation`（highlighter）、`cobe`（globe）、`svg-dotted-map`（dotted-map 系列）、`bento-demo`。它们的源码仍在 `registry/example/` 里，需要的话补依赖后跑一遍 `build/gen-entry.mjs` + `build/build.mjs` 就能进来。

## 怎么用

```bash
# 一次构建（node_modules 放在仓库外，见 build.mjs 里的 nodeDir）
node build/gen-entry.mjs
node build/build.mjs
node ../../build11/node_modules/@tailwindcss/cli/dist/index.mjs -i build/tw.css -o dist/app.css --minify
```

组件的用法就是官方那套：

```tsx
import { Marquee } from "@/registry/magicui/marquee";

<Marquee pauseOnHover className="[--duration:20s]">
  {items.map((i) => <Card key={i.id} {...i} />)}
</Marquee>
```

`@/` 在本仓库里指向 `11/` 根目录，所以 `@/registry/magicui/marquee`、`@/lib/utils`、`@/components/ui/button` 都能直接解析。

## 许可

Magic UI 为 MIT，shadcn/ui 组件同为 MIT；示例里的头像来自 `avatar.vercel.sh`，需要联网。
