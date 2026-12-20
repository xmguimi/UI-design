# 21 · Inspira UI

官网：https://inspira-ui.com ｜ 仓库：https://github.com/unovue/inspira-ui（MIT）

Vue / Nuxt 动效组件库，基于 Tailwind CSS + motion-v，主打平滑入场、光效与文字动效。

## 这里有什么

- `components/inspira/ui/`：365 个官方单文件组件（`.vue` 原样拷贝）
- `components/inspira/examples/`：202 个官方示例（官网每个示例的真实代码）
- `composables/`：组件依赖的组合式函数
- `build/`：自己写的编译链（`@vue/compiler-sfc` + esbuild，含 `<style>` 抽取、Nuxt 自动导入补全）
- `dist/app.js`、`dist/app.css`：编译产物，`playground.html?c=<分组>/<示例>` 单示例运行页
- `site/`：组件画廊（176 个示例，实时预览 + 源码 + 一键复制）

## 数量

编译 177 个示例，上线 176 个，1 个剔除（`animated-modal/AnimatedModalDemo` 依赖 Nuxt 注入上下文，独立运行会拿不到 `openModal`，见 `build/blacklist.json`）。

## 改动与重建

1. 原项目是 Nuxt，示例里大量使用框架自动导入（`computed`、`ref`、`useTemplateRef`、`useWindowSize` 等）。
   `build/build.mjs` 的 `ensureImports()` 会扫描每个 `.vue` 编译产物，缺什么就自动补 `import { ... } from 'vue'` / `'@vueuse/core'`，这是 177 个示例能独立跑起来的关键。
2. `build/gen-entry.mjs` 按 `build/demos.json` 生成入口，`createApp` 挂 `config.errorHandler` 把运行时错误打到页面上，方便排查。
3. 重建：

```bash
cd build && node gen-entry.mjs     # 生成 entry.ts
node build.mjs                     # esbuild 打包 → dist/app.js，样式 → dist/app.css
cd .. && node ../../tools/build-inspira-gallery.mjs 21   # 生成 site/
```

`build/skip.json` 记录因缺少重型依赖（three、ogl、cobe、@splinetool/runtime 等）而没编入的示例清单。
