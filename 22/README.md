# 22 · Lightswind UI

Tailwind 风格的开源动效组件库，官方仓库 `codingstella/Lightswind-UI-Library`（MIT）。

- 组件源码：`components/ui/*.tsx`，共 195 个，直接来自官方仓库 `registry/`
- 可运行演示：`demos/*.tsx`，每个文件渲染一个组件
- 画廊数据：`build/gallery.json`（157 卡 / 11 分类）、`build/demos.json`、`build/alive.json`、`build/excluded.json`
- 打包产物：`dist/app.js`（React + 全部组件）、`dist/tailwind.css`、`dist/lightswind.css`
- 预览页：`site/index.html`（画廊）、`playground.html?c=<key>`（单组件舞台）

## 覆盖情况

195 个组件里 157 个可直接运行并进入画廊；其余 38 个需要外部依赖或必填参数（图表 recharts、日历 react-day-picker、轮播 embla、表单校验等），已记录在 `build/excluded.json`，源码仍保留在 `components/ui/` 供直接取用。

## 本地重建

```bash
node tools/gen22.mjs        # 扫 components/ui 生成 demos 与 gallery 数据
node tools/build22.mjs      # esbuild 打包，失败逐个剔除
node tools/fix22gallery.mjs # 按存活清单过滤卡片
node tools/build-gallery-generic.mjs 22
```

Tailwind 需在 `build22/` 目录内编译（`tw22.css` 里是绝对 `@source` 路径）：

```bash
.\node_modules\.bin\tailwindcss.cmd -i tw22.css -o "..\UI component library\22\dist\tailwind.css" --minify
```

## 版权

组件版权归 Lightswind UI 作者所有，遵循 MIT 协议，见 `LICENSE`。
