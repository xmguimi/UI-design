# 27 · Tabler 组件示例画廊

Tabler 是开源的 Bootstrap 系后台管理 UI 框架（MIT）。这里没放外链、也没放截图，而是把 Tabler 官方文档里的 **214 个组件示例原样拷回本地**，每个示例都是一个能独立打开的 HTML 页面，CSS/JS 也一起拷回来了，断网也能跑。

## 目录结构

```
27/
├── components/          # 214 个独立示例页，每个 = Tabler CSS + 该示例的原始 HTML
├── build/gallery.json   # 生成用数据（名称/简介/分类/源码）
├── vendor/
│   ├── tabler.min.css   # @tabler/core 1.8.4（MIT），772KB
│   ├── tabler.min.js    # 弹窗/下拉/标签页等交互
│   └── libs/apexcharts.min.js   # charts 页的图表库
├── site/                # 画廊页（index.html + data.js）
└── README.md
```

## 怎么用

1. 打开画廊 `site/index.html`，每张卡就是一个正在运行的真实组件（iframe 里跑的就是 `components/*.html`）。
2. 点卡片 → 弹层里左边全尺寸运行，右边是**完整可复制的 HTML**，含需要的 `<script>` 交互代码。
3. 想单独用某个示例：直接拿 `components/<组件>.html`，或把弹层源码粘进自己的 Tabler 项目。

## 覆盖范围（5 组 / 215 项）

| 分组 | 页面 | 数量 |
| --- | --- | --- |
| 整页后台 | pages/dashboard.html（官方 dashboard 模板整页） | 1 |
| 后台组件 Admin | cards / datagrid / charts / tables / progress / timeline / steps | 94 |
| 基础控件 | buttons / avatars / badges / icons / spinners | 76 |
| 导航 | dropdowns / pagination / tabs | 25 |
| 反馈 | alerts / modals / tooltips | 19 |

## 整页后台示例

`pages/dashboard.html` 是 Tabler 官方 dashboard 模板的完整页面（侧栏、顶栏菜单、欢迎卡、KPI 卡、折线/环形/柱状图、订单表格），样式与脚本都在本地：`vendor/` + `pages/assets/`（含 ApexCharts、vector-map）。直接打开就是可交互的后台页面，图表、下拉、侧栏折叠都能用；侧栏里的品牌图标走官方 CDN，其余全部离线。

它是用来对照「拼起来长什么样」的，单个零件仍在 `components/` 里。重建：`node tools/gen27dashboard.mjs`。

> 每个组件示例页都是"组件本体居中放在空白画布上"，和官方文档里的展示一致 —— 官方示例本身只有组件片段，没有后台外壳（侧边栏、导航条）。要拼整页后台，把这些卡片自己组合即可。

## 最小引入方式

```html
<link rel="stylesheet" href="vendor/tabler.min.css">
<body class="antialiased">
  <button class="btn btn-primary">Button</button>
</body>
<script src="vendor/tabler.min.js"></script>
```

弹窗、下拉、标签页这些带交互的组件必须引 `tabler.min.js`；charts 组额外引 `vendor/libs/apexcharts.min.js`。

## 重建

```powershell
cd dawnui
node tools/fetch27.mjs              # 抓官方文档示例 → components/ + build/gallery.json
node tools/build-gallery-generic.mjs 27   # 生成 site/
```

`fetch27.mjs` 用 cheerio 解析 `tabler.io/docs/components/<slug>` 里的 `div.example`（预览）与 `div.docs-example-code`（源码）配对，缓存原始页在 `dawnui/src27/`，改命名规则不用重新联网。

## 版权

Tabler 采用 MIT 许可，示例代码可自由商用；本目录仅做离线收录与中文整理，未改动组件结构与视觉。
