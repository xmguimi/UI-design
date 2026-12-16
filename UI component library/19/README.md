# 19 · Originkit — 113 个组件演示（真实动效视频 + 封面）

来源：<https://originkit.dev>

官网首页内嵌了一份完整的 registry（965 个组件条目），每条都带 720p/30fps 的演示视频和封面图，
托管在 `cdn.originkit.dev` 的公开桶里，可以直接下载。这里把其中 **113 条** 抓回本地，
每条都配播放页，可离线循环播放、可复制嵌入代码。

> 说明：Originkit 的组件源码是付费内容，站上不公开。这里拿回的是**官方演示动效本身**
> （原始 mp4 + poster，非录屏、非压缩截图），名字、分类、简介全部对应官网条目。
> 需要源码时的正确路径是抄它的视觉与交互，用 04/07/10/11/21 里同类的 shadcn 源码改。

## 目录

```
19/
├── media/<slug>.mp4|.jpg      # 217 个文件：113 段演示视频 + 104 张封面
├── components/<slug>.html     # 113 个播放页（video autoplay loop + poster）
├── build/gallery.json
├── site/index.html            # 画廊：20 个分类，113 张卡片
└── README.md
```

## 分类

| 分类 | 数量 | 分类 | 数量 |
| --- | --- | --- | --- |
| 光标特效 | 20 | 特性版块 | 6 |
| 按钮交互 | 15 | 动画特效 | 6 |
| 加载动画 | 12 | 行动号召 | 4 |
| 小游戏 | 8 | 定价版块 | 4 |
| 文字动效 | 8 | 边框描边 | 4 |
| 首屏版块 | 8 | 图像特效 | 3 |
| 可交互 3D | 4 | 页脚版块 | 3 |
| 背景动效 | 2 | 画廊动效 | 2 |
| 联系表单 / 常见问题 / 用户评价 / 数据统计 | 各 1 | | |

## 重建

```bash
node tools/fetch19.mjs    # 解析首页内嵌 registry → 按分类配额下载 mp4+poster 到 19/media
node tools/gen19.mjs      # 生成 components/*.html 与 build/gallery.json（中文名+简介在 tools/desc-19.json）
node tools/build-gallery-generic.mjs 19
```

`fetch19.mjs` 的分类配额（`QUOTA`）按「小分类全收、大分类抽样」定的：
games/border/features/cta/pricing/footer 等 245 条里的小分类全拿，cursor/button/loader 各取前若干。

## 复制片段

```html
<video src="media/flap.mp4" poster="media/flap.jpg" autoplay muted loop playsinline></video>
```

全部视频为 muted + loop，可直接当卡片预览背景用。
