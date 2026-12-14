# 10 · React Bits

官网：https://reactbits.dev ｜ 仓库：https://github.com/DavidHDev/react-bits（MIT）

React 视觉动效组件库，动画 / 背景 / 组件 / 微交互 / 文字动画五大类，WebGL、粒子、文字特效，源码完整无锁定。

## 这里有什么

- `components/`：官方 `src/ts-default` 下的 219 个组件（TSX + 独立 CSS，原样拷贝）
- `demos/`：按官网用法片段生成的示例（每个示例是真实可跑的 React 组件）
- `dist/`：`app.js`（esbuild 打包，含 react / gsap / motion / three）、`app.css`（组件自带样式）、`tailwind.css`（示例里用到的 Tailwind 类）、`demos.json`
- `playground.html?c=<分类>/<组件>`：单示例运行页
- `site/`：画廊（174 个示例，实时预览 + 用法与组件源码 + 一键复制）

## 数量

219 个组件里编入 174 个。没编入的 45 个分两类，明细在 `build/excluded.json` 与 `build/skip.json`：

1. 依赖装不上或示例解析失败（如 `vgpu`、`@hugeicons` 私有包、R3F 相关组合）；
2. 示例片段不是单块 JSX（多段脚本 / 交互流程），自动生成的入口语法不过。

## 重建

```bash
cd build
node gen-demos.mjs      # 从 code 片段生成 demos/*.tsx 与 demos.json
node build.mjs          # esbuild 打包 → ../dist/app.js + app.css，自动剔除坏掉的示例
npx @tailwindcss/cli -i input.css -o ../dist/tailwind.css --minify
cd ../.. && node ../../tools/build-gallery-generic.mjs 10
```

`build.mjs` 需要 `react@19`、`esbuild`、`gsap@3.13`、`@gsap/react`、`motion`、`three`、`@react-three/fiber`、`@react-three/drei`、`ogl`、`matter-js`、`@use-gesture/react` 装在 `node_modules` 里，脚本用 `NODE_MODULES` 变量指向它。

## 已知限制

部分组件的动画是「滚动进入视口才播放」（`trigger="view"`），在 iframe 预览里 ScrollTrigger 的首帧测量不生效；`playground.html` 里加了两次 `ScrollTrigger.refresh()` 刷新和 2.2 秒兜底（仍未显示的直接置为可见），预览因此能看到最终状态，但滚动逐帧动画不完整。想看完整动画点「新窗口打开」。
