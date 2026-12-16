# 13 · Rive — .riv 资源 + 官方运行时

来源：<https://rive.app>（社区资源受网络限制无法直连，这里收的是 **Rive 官方仓库 rive-app/\* 里的真实 `.riv` 文件**）
共 **75 个 `.riv`**，用官方 `@rive-app/canvas` 运行时本地播放。

## 这里有什么

```
13/
├── assets/*.riv                # 75 个真实 .riv 文件（官方示例资源，未改动）
├── vendor/rive.js              # @rive-app/canvas 的 UMD 运行时（731KB）
├── vendor/rive.wasm            # 对应 wasm（2.3MB，同目录即可自动加载）
├── components/*.html           # 每个 riv 一个播放页（canvas + rive.Rive）
├── build/gallery.json
├── site/index.html             # 画廊页（9 类，75 张卡片）
└── README.md
```

卡片预览就是 `components/<name>.html` 里跑起来的真实 canvas 渲染，不是录屏、不是 GIF。

## 播放原理（可复制的最小片段）

```html
<canvas id="c" width="600" height="600"></canvas>
<script src="vendor/rive.js"></script>
<script>
new rive.Rive({
  src: "assets/mascot.riv",
  canvas: document.getElementById("c"),
  autoplay: true,
  stateMachines: "State Machine 1",   // 文件没有状态机时删掉这行
  layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
});
</script>
```

播放页先按 `State Machine 1` 加载；失败会退回纯动画模式（只播第一段 timeline），
所以 75 个文件无论有没有状态机都能动起来。

## 资源怎么来的

```bash
# 从 rive-app 组织下的示例仓库拉 tree，筛 5KB~400KB 的 .riv，按 basename 去重
# 优先顺序：rive-react > rive-flutter > rive-react-native > rive-android
node tools/fetch13.mjs        # 走 GitHub blobs API（需 token，避免 403 限流）
node tools/gen13.mjs          # 生成 components/*.html 与 build/gallery.json
node tools/build-gallery-generic.mjs 13
```

## 分类（9 类）

| 分类 | 数量 |
| --- | --- |
| 角色与吉祥物 | 13 |
| 组件与交互 | 17 |
| 测试与工具 | 14 |
| 物体与场景 | 10 |
| 视觉特效 | 8 |
| 物理与粒子 | 6 |
| 图标与加载 | 3 |
| 文字动画 | 3 |
| 数据与图表 | 1 |

## 说明

- `rive.app` 域名在本机网络被重置（curl 35 connection reset），社区市场页面无法直连，
  因此没有收录社区作品；官方仓库里的 .riv 是同事等价资源，且能保证本地稳定播放。
- `rive.wasm` 必须和 `rive.js` 放在同一目录（运行时会按脚本 URL 推断路径），换位置要显式传 `wasmUrl`。
- 部分文件是官方测试素材（`asset_load_check`、`layout_test`、`font_db_test` 等），
  画面偏简陋但能验证加载/布局/字体链路，标签里已注明「测试与工具」。
