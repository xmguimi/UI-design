# 26 · ThreeUI — 64 段 3D 场景预览

来源：<https://threeui.com>
站点本身是付费组件库，但它的 3D 场景预览媒体是公开的：`ublctyddhtbgaersvxxb.supabase.co`
的 `threeui-media/scene-images/` 桶里可以直接取到 `webm` 循环片段（官网前台就是放这些）。

主 JS bundle 里能爬到 **1177 条场景预览**，按「按钮 / 材质 / 文字 / 场景页 / 物体」五类
各取前若干条，去重后下载 **64 段**（共约 57MB），每段配播放页。

## 目录

```
26/
├── media/*.webm                # 64 段 3D 场景循环预览（原始 webm，未转码）
├── components/*.html           # 播放页（video autoplay loop）
├── build/gallery.json
├── site/index.html             # 画廊：5 类，64 张卡片
└── README.md
```

## 分类

| 分类 | 数量 | 代表 |
| --- | --- | --- |
| 场景页 | 17 | Aera 首屏、ASCII 首屏转场（林冠/山脊/潮汐）、Ashforge |
| 材质 | 14 | 高级玻璃材质、液态金属按钮、复古金属 CRT、沙漏加载 4 变体 |
| 文字 | 13 | 粒子字标、余烬文字、曲速字母、半调打字机 |
| 按钮 | 11 | 水晶按钮、玻璃 AI 按钮、金属箭头按钮、渐变胶囊 |
| 物体 | 9 | 365 系列几何体、3D 纸张、和纸、应用轨道 |

## 说明

- 只拿到了预览视频（`webm`），**没有源码**：ThreeUI 的组件与 `.glb` 资源在 Supabase 私有桶，
  公开路径直接 404。做同类效果可以用 13（Rive）或 24（Vanta）里的现成运行时。
- 视频为原站 720p/原尺寸循环片段，没压缩；`<video autoplay muted loop>` 直接当背景用。

## 重建

```bash
node tools/fetch26.mjs 64     # 从主 bundle 解析 scene-images 路径 → 下载 webm
node tools/gen26.mjs          # 生成 components/*.html 与 build/gallery.json
node tools/build-gallery-generic.mjs 26
```
