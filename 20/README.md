# 20 · Pixel Perfect UI — 109 个真源码组件（可预览 + 查看 + 复制）

来源：<https://www.pixel-perfect.space>（原 pixelperfectui.com 已停用，站点迁到这里）
它是 shadcn 注册表站：`/r/registry.json` 列出 **155 个 block**，每个 `/r/<name>.json` 里
`files[].content` 就是完整组件源码。全部拉回本地，用 esbuild 打成单包，页面里实时跑。

## 目录

```
20/
├── components/*.tsx        # 140 个官方源码文件（含 registry 依赖，如 button.tsx）
├── demos/*.tsx             # 每个组件一个包装 demo
├── lib/utils.ts            # cn() 工具
├── dist/app.js             # esbuild 打包（4.1MB，含 three.js）
├── dist/tailwind.css       # Tailwind v4 产物（76KB）
├── playground.html         # 单组件运行容器（?c=<key>）
├── build/{gallery.json,alive.json,excluded.json,entry.gen.tsx}
├── site/index.html         # 画廊：8 类，109 张卡片
└── README.md
```

## 分类

| 分类 | 数量 | 代表 |
| --- | --- | --- |
| 按钮 | 33 | 形变按钮、棱镜玻璃按钮、赛博按钮、彩虹辉光按钮 |
| 背景着色器 | 19 | 极光帘幕、液态金属、黑洞、Voronoi 玻璃花窗、体积光 |
| 像素背景 | 15 | 盲文地形、等高线地图、莫尔圆环、胶囊均衡器 |
| 图形动画 | 12 | 旋转硬币、旋钮刻度盘、ASCII 光盘、点阵图标 |
| 游戏 UI | 9 | 玩家 HUD、背包格、任务奖励卡、属性条、音频设置 |
| 交互小组件 | 8 | 悬停展开播放器、层叠擦除画廊、像素赛车、夜间驾驶 |
| 光标 | 7 | 像素拖尾、风筝尾、吸附圆环、抖动拖尾 |
| 文字与遮罩 | 6 | 路径文字、星形遮罩揭示、条带故障文字、逐行揭示 |

## 怎么跑起来

单组件预览页：`playground.html?c=<key>`，页面里 `#root` 挂 `dist/app.js`，靠 `?c=` 选出组件。
卡片缩略图就是同地址的小 iframe，所以看到的都是真的在跑，不是截图。

复制源码时拿到的是**官方文件原文**，头部带安装命令：

```
npx shadcn@latest add https://www.pixel-perfect.space/r/<name>.json
```

需要的 npm 依赖：`gsap @gsap/react framer-motion motion lucide-react @radix-ui/react-select three lil-gui`。
`button.tsx` 是 registry 依赖（`registryDependencies: ["button"]`），该站没单独发这一项，
按 shadcn 的 Button 实现补了一份，带 `variant/size`。

## 重建链

```bash
node tools/fetch20.mjs      # 拉 registry 全量 + 递归 registryDependencies → components/*.tsx
node tools/gen20demos.mjs   # 生成 demos/*.tsx（3D 资源型组件跳过，33 个）
node tools/build20.mjs      # esbuild 打包（能编译的留下，编不过的自动剔除并记到 excluded.json）
cd build20 && npx @tailwindcss/cli -i tw20.css -o "../UI component library/20/dist/tailwind.css" --minify
node tools/build-gallery-generic.mjs 20
```

## 说明

- registry 里 155 条，编译通过 **109 条**；剔除的都是需要 three.js 外部模型/HDR/纹理的 3D 场景
  （`night-drive`、`pixel-map` 之外的重资产项），源码仍保留在 `components/` 里。
- `@source` 必须写绝对路径：目录名含空格（"UI component library"）时相对路径会静默扫不到，
  Tailwind 产物只剩几 KB。
- `three` 与 `lil-gui` 只在着色器组件里用到，但被打进了同一个包，所以 app.js 到 4.1MB；
  想要更小可以按分类再拆包。
