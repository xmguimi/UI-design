# 14 · Uiverse

66 个组件的离线归档，取自 MIT 许可的 [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy)。每个组件是原始 HTML 片段（含自带 style），不做改动。

## 在哪看

- 在线：<https://xmguimi.github.io/UI-design/14/>
- 本地：仓库根执行 `node tools/preview.mjs`，打开 <http://127.0.0.1:5180/14/>

不要直接双击 `site/index.html`——页面依赖上级的 `assets/gallery.css`，走服务器才对。

## 结构

```
14/
├── site/
│   ├── index.html        画廊页（脚本生成，勿手改）
│   └── data.js           组件数据，原始 HTML 内联在这里
└── components/           原始文件，按分类归档
    ├── Buttons/
    ├── Cards/
    ├── Checkboxes/
    ├── Forms/
    ├── Inputs/
    ├── Notifications/
    ├── Patterns/
    ├── Radio-buttons/
    ├── Toggle-switches/
    ├── Tooltips/
    └── loaders/
```

线上 `/14/` 对应的就是 `site/` 目录（部署时拷到站点根），`components/` 也一起发布，所以面板里的「新窗口打开」能直接跑原文件。

## 重建

往 `components/<分类>/` 添文件后执行：

```bash
node tools/build-gallery.mjs 14
```

组件命名沿用 galaxy 的 `作者_名字-编号.html`，画廊会拆成作者与名字显示。

## 许可

组件来自 uiverse-io/galaxy，MIT。作者名保留在文件名与面板的副标题里。
