# 25 · LDRS

44 个加载动画，来自 MIT 许可的 [ldrs](https://github.com/GriffinJohnston/ldrs)（v1.1.9）。npm 包的 `dist` 整份归档，页面里的 loader 直接跑这份代码，不依赖 CDN。

## 在哪看

- 在线：<https://xmguimi.github.io/UI-design/25/>
- 本地：仓库根执行 `node tools/preview.mjs`，打开 <http://127.0.0.1:5180/25/>

不要直接双击 `site/index.html`——页面依赖上级的 `assets/gallery.css`，走服务器才对。

## 结构

```
25/
├── site/
│   ├── index.html        画廊页（脚本生成，勿手改）
│   └── data.js           组件数据 + 片段源码
├── components/loaders/   44 个 loader 片段，各含 <l-xxx> 与模块引用
└── ldrs-dist/            npm 包 dist 原样归档
    ├── auto/             单文件注册入口
    ├── elements/         各 loader 的 CustomElement 实现
    ├── lib/              共用基类与工具
    ├── LICENSE
    └── README.md
```

片段里用 `<script type="module" src="./ldrs-dist/auto/<name>.js">`，所以线上 `/25/` 与本地预览路径一致。

## 重建

```bash
node tools/build-gallery.mjs 25
```

新增 loader 时，把它加到 `ldrs-dist/auto/` 与 `components/loaders/`（命名用 kebab-case，与 `l-xxx` 标签对应），再跑一次上面的命令。

## 许可

ldrs 为 MIT，版权归原作者；`ldrs-dist/LICENSE` 为原始许可文件。
