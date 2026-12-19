# 17 · Design Spells — 97 个真实产品里的交互细节

来源：<https://www.designspells.com>
站点对脚本请求返回 429（Cloudflare 限流），全部数据是用浏览器同源请求抓的：
`sitemap.xml` 列出 356 个 detail 页，逐页取 `VideoObject` JSON-LD，拿到标题、原始描述、
`contentUrl`（mp4）与首帧封面，再回本地直连 `cdn.designspells.com` 下载。

## 这里有什么

```
17/
├── media/<name>.mp4|.jpg        # 194 个文件：97 段演示视频 + 97 张首帧封面（约 94MB）
├── components/<slug>.html       # 97 个播放页（video autoplay loop）
├── build/gallery.json
├── site/index.html              # 画廊：8 类，97 张卡片
└── README.md
```

每条都是一个**真实上线产品里的设计细节**：Instagram 长按点赞、Notion 日历更新引导、
Google 搜索彩蛋、Claude 下拉刷新、Linear 进度条、Spotify 贡献者轮播……

## 分类

| 分类 | 数量 |
| --- | --- |
| 页面细节 | 30 |
| 转场与形变 | 17 |
| 彩蛋与隐藏玩法 | 13 |
| 控件与指示器 | 10 |
| 手势与拖拽 | 9 |
| 组件与版块 | 7 |
| 拟物细节 | 7 |
| 小游戏 | 4 |

（原库共 356 条，这里挑了最近更新的 97 条；`shopify-4`、`stripe-4` 两段各 16–20MB 的
整站演示因体积过大剔除，其余单条 0.2–2.5MB。）

## 重建

```bash
# 1. 拿清单（站点 429，必须在浏览器里同源 fetch）
#    sitemap.xml → /spells/<slug> 列表 → 逐页抓 JSON-LD → POST 到本地 sink
node tools/sink17.mjs 5191          # 本地接收服务：POST /save、GET /file
node tools/fetch17.mjs 100          # 挑 100 条并下载 mp4+封面（8 并发，带 25s 超时）
node tools/gen17.mjs                # 生成 components/*.html 与 gallery.json
node tools/build-gallery-generic.mjs 17
```

浏览器侧脚本（在 designspells.com 页面里执行，把结果 POST 给 sink）：

```js
window.__slugs = await (await fetch('http://localhost:5191/file?name=slugs.json')).json();
const out = [];
for (const s of window.__slugs.slice(A, B)) {
  const t = await (await fetch('/spells/' + s)).text();
  out.push({ s, ld: (t.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '' });
}
await fetch('http://localhost:5191/save?name=batch_' + A + '.json', { method: 'POST', body: JSON.stringify(out) });
```

## 复制片段

```html
<video src="media/<name>.mp4" poster="media/<name>.jpg" autoplay muted loop playsinline></video>
```
