# 16 · Lottielab Templates

Lottielab 官方 Lottie 模板库的 189 个动画模板，动画文件已全部下载到本地，用 `@dotlottie/player-component` 直接播放。

## 结构

- `assets/*.lottie`：189 个官方 dotLottie 包（每个是 zip，内含 `animations/*.json`），11.8MB
- `vendor/dotlottie-player.js`：官方播放器（1.8MB），本地加载，不依赖 CDN
- `components/<分类>/<slug>.html`：每个模板一个独立页面，`<dotlottie-player>` 播放对应资源
- `build/gallery.json`：画廊数据（189 卡 / 6 分组），`src` 字段是嵌入代码片段
- `site/index.html`：画廊页

## 分类

| 分类 | 数量 |
|---|---|
| 图标动画 | 45 |
| 社媒动效 | 36 |
| 插画动画 | 33 |
| 展示片 | 30 |
| Logo 动画 | 27 |
| 样机动画 | 18 |

## 用法

把 `assets/<slug>.lottie` 拷进项目，然后：

```html
<dotlottie-player src="./xxx.lottie" background="transparent" speed="1" loop autoplay></dotlottie-player>
<script src="./vendor/dotlottie-player.js"></script>
```

也可以把 `.lottie` 解压，取里面的 `animations/*.json` 当普通 Lottie JSON 用。

## 重建

```bash
node tools/fetch16.mjs   # 抓模板清单 + 下载 .lottie
node tools/cat16.mjs     # 补齐分类
node tools/gen16.mjs     # 生成组件页与 gallery.json
node tools/build-gallery-generic.mjs 16
```

## 版权

模板版权归 Lottielab 及各作者所有，仅供学习参考，商用请遵守 Lottielab 授权条款。
