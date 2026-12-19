# 03 · Motion（motion.dev）

React 动效库 Motion（原 Framer Motion）的官方文档示例，源码取自官方仓库 `motiondivision/motion` 的 `dev/react/src/examples/`（MIT）。

- `examples/*.tsx`：56 个官方示例原始文件，原封不动
- `build/gallery.json`：画廊数据（55 张卡 / 5 个分组），`src` 字段内嵌示例源码供页面复制
- `dist/app.js`：用 esbuild 把 55 个示例与 `framer-motion` 打成一个包，按 `?c=<key>` 渲染对应示例
- `playground.html?c=<key>`：单示例舞台
- `site/index.html`：画廊页

## 覆盖情况

56 个文件里 55 个可直接运行；`Benchmark-cold-start-gsap` 依赖 GSAP 基准脚本，未编入（源码仍保留在 `examples/`）。

## 本地重建

```bash
node tools/gen03.mjs        # 生成 demos 包装与 gallery.json
node tools/build03.mjs      # esbuild 打包，失败逐个剔除并重写入入口
node tools/fix03gallery.mjs # 按 alive.json 过滤卡片
node tools/build-gallery-generic.mjs 03
```

## 版权

示例版权归 Motion 作者 Matt Perry 及贡献者，MIT 协议。
