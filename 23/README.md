# 23 · UI Beats — 组件画廊

来源：<https://uibeats.com>　共 **55 个组件**，全部为官方注册表（shadcn registry）里的原始源码。

## 这里有什么

- `site/index.html` — 画廊页：左侧分类、搜索、右侧 55 张卡片（中文名 + 中文简介 + 实时预览）
- `playground.html?c=<key>` — 单组件预览页，卡片缩略图与弹层预览都指向它
- `demos/*.tsx` — 每个组件的演示壳（自写的调用示例，带示例数据）
- `components/*.tsx` — 官网注册表原始组件源码，未改动
- `lib/utils.ts` — shadcn 的 `cn()`（注册表组件依赖 `@/lib/utils`）
- `dist/app.js` — esbuild 打包产物（React 19 + motion + lucide）
- `dist/tailwind.css` — 为这些组件编译的 Tailwind v4 + shadcn 主题变量
- `build/gallery.json` — 画廊数据（含源码文本，供复制）

## 怎么拿到源码的

uibeats 是 shadcn 注册表站点，源码无需登录：

```
https://uibeats.com/r/registry.json      # 55 个条目 + 依赖关系
https://uibeats.com/r/<name>.json        # 单条目，files[].content 即完整源码
```

`tools/fetch23.mjs` 递归拉取（含 `registryDependencies` 交叉依赖，如 feature-grid → bento-grid），
把 `files[].content` 落盘为 `components/<name>.tsx`。

## 重建流程

```bash
node tools/fetch23.mjs        # 拉注册表 + 源码（src23/）
node tools/gen23demos.mjs     # 生成 demos/ 演示壳
node tools/build23.mjs        # 打包 dist/app.js + 生成 build/gallery.json
node tools/build-gallery-generic.mjs 23   # 生成 site/index.html 与 data.js
```

Tailwind 需在 `build23/` 内编译（`tw23.css` 用绝对 `@source`，因路径含空格时相对源扫描会失效）：

```bash
cd build23 && npx @tailwindcss/cli -i tw23.css -o "../UI component library/23/dist/tailwind.css" --minify
```

## 组件分组（8 类）

| 分类 | 数量 | 例子 |
| --- | --- | --- |
| 页面区块 | 3 | 特性网格、首屏主视觉、价格表 |
| 出入场动画 | 8 | 淡入、模糊淡入、旋转入场、错峰列表 |
| 背景与装饰 | 9 | 极光、流星雨、复古网格、粒子 |
| 按钮 | 7 | 加载按钮、磁吸按钮、彩虹按钮、彩带按钮 |
| 卡片 | 6 | 卡片堆叠、翻转卡片、倾斜卡片、形变卡片 |
| 布局与列表 | 7 | 程序坞、液态标签、跑马灯、终端窗口 |
| 特效与进度 | 8 | 边框光束、刮开揭示、对比滑块、环形进度 |
| 文字动效 | 7 | 翻牌文字、乱码解码、渐变文字、翻转词 |

## 注意

- 官方安装命令形如 `npx shadcn@latest add https://uibeats.com/r/<name>.json`，装组件会一并装依赖组件。
- 部分组件需要外部数据（`features`、`tiers`、`avatars` 等），画廊里的示例数据写在 `demos/*.tsx`。
- `morphing-card` 用 `next-themes` 的 `useTheme`，脱离 ThemeProvider 也能跑（默认浅色分支）。
