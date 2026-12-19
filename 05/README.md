# 05 · Animate UI

官网：https://animateui.dev ｜ 仓库：https://github.com/animate-ui/animate-ui（MIT）

Motion 驱动的 React 动画原语，替换 Radix / Base UI / React Aria 的同名组件即可获得过渡动效。

## 这里有什么

- `anim/`：官方 `packages/react/src`（213 个文件，primitives / effects / texts / buttons / utils）
- `components/`：官网 registry 里的 `backgrounds`、`buttons`、`components` 三类（背景、按钮、页面转场，31 个文件）
- `demos/`：官网 `apps/v2/demos` 的示例页（148 个文件）
- `shim/`：`cn`、`Button`、`Card`、`next/*` 的本地垫片，让示例脱离 Next 项目也能跑
- `dist/`：`app.js`（esbuild）、`tailwind.css`（示例里用到的原子类 + shadcn 浅色 token）、`demos.json`
- `playground.html?c=animate-ui/<示例>`：单示例运行页
- `site/`：画廊（50 个示例，实时预览 + 用法与组件源码 + 一键复制）

## 重建

```bash
cd build
node build.mjs                                     # 打包 dist/app.js，自动剔除编译不过的示例
npx @tailwindcss/cli -i input.css -o ../dist/tailwind.css --minify
cd ../.. && node ../../tools/build-gallery-generic.mjs 05
```

依赖：`react@19 react-dom@19 esbuild motion radix-ui react-aria-components embla-carousel-react input-otp next-themes sonner recharts class-variance-authority clsx tailwind-merge @floating-ui/react`。

`registry/icons` 与 `registry/hugeicons` 是 700 多个图标包装组件（本质是 SVG 转发），价值低于动效组件，没有入库，需要的话从上游 `apps/v2/registry/icons` 直接取。
