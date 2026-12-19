# 15 · Unicorn Studio — 12 个官方场景 + 本地运行时

来源：<https://www.unicorn.studio/>

Unicorn Studio 是个在浏览器里搭 WebGL 动效的编辑器，作品导出成一份 **场景 JSON**，
再用一个约 57KB 的运行时在任何页面里渲染。所以这个站能真正"拿回来"的东西有两件：

1. **场景 JSON**（含图层、变量、预设、以及编译好的 GLSL fragment shader）
2. **运行时** `unicornStudio.js`（npm 包 `unicornstudio@2.6.5` 自带，已放到 `sdk/`）

两个都落到了本地，**不联网也能跑**（字体图集、贴图仍从 `assets.unicorn.studio` 取）。

## 目录

```
15/
├── sdk/unicornStudio.js        # 官方运行时（ES module，225KB）
├── sdk/model-renderer.js       # 3D 模型渲染器（场景带模型时按需加载）
├── sdk/three-bundle.js         # three.js 打包（同上）
├── media/scenes/*.json         # 12 个官方公开场景（27–102KB，含 shader 源码）
├── components/*.html           # 每个场景一个可独立打开的演示页
├── build/gallery.json
├── site/index.html             # 画廊：4 类，12 张卡片，悬停/滚动即渲染
└── README.md
```

## 怎么用

最小可用片段（`filePath` 指向本地 JSON 即可，不需要 projectId、不需要联网鉴权）：

```html
<div id="scene" style="width:100%;height:100vh"></div>
<script type="module">
  import * as UnicornStudio from './sdk/unicornStudio.js';

  UnicornStudio.addScene({
    element: document.querySelector('#scene'),
    filePath: './media/scenes/IQKMZRutsvWenDwJfQNs.json',
    variant: 'Light',      // 可选：预设名，见各场景 JSON 的 variables.presets
    scale: 1,
    dpi: 1.5,
    fps: 60,
    lazyLoad: false,
    production: false
  });
</script>
```

返回的对象上可以直接改参数，比如 `scene.setVariables({ Fill: '#ff3e00' })`、
`scene.setVariant('Dark')`、`scene.paused = true`、`scene.destroy()`。
每个场景 JSON 里的 `variables.definitions` 就是可改的变量清单
（颜色、光源位置、噪点强度之类），`variables.presets` 是作者预设好的变体。

## 分类

| 分类 | 数量 | 场景 |
| --- | --- | --- |
| 渐变与光影 | 3 | 渐变标题首屏、光折射首屏（2 变体）、玻璃缎带首屏 |
| 3D 与形体 | 4 | 便签玻璃卡片陈列（2 变体）、玻璃环结、3D 缎带定价区、通透阶梯首屏（2 变体） |
| 文字与排版 | 3 | 巨型字母透光（2 变体）、地形杂志海报（4 色板）、字体发布主视觉（5 变体） |
| 图像与辉光 | 2 | 人像双色重打光、纸感发布卡片 |

12 个场景里有 7 个带官方预设，共 21 套变体，卡片右上角标注了「N 变体」。

## 说明

- 场景 JSON 里 `layers[].compiledFragmentShaders` 存的是**编译好的 shader 源码**，可以直接读、直接改；
  改完把 JSON 换回 `filePath` 就能看到效果。
- 官网 `/templates` 那 14 张模板缩略图对应的场景没有公开 id，这里收的是首页实际加载的公开场景。
- 场景与 shader 版权归 Unicorn Studio（其许可协议禁止未授权再分发），这里仅作学习与研究用途，
  商用请走官方授权。
- 想让文字换掉：改 JSON 里对应 text 图层的 `text` 字段即可，不用碰 shader。

## 重建

```bash
node tools/gen15.mjs                       # 拷 SDK + 生成 components/*.html 与 build/gallery.json
node tools/build-gallery-generic.mjs 15    # 生成 site/index.html
```

场景 JSON 的抓取地址：`https://assets.unicorn.studio/embeds/<sceneId>`，
sceneId 从 <https://www.unicorn.studio/> 首页 DOM 的 `data-us-project` 属性里拿。
