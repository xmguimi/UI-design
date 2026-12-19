# 12 · Codrops — 官方 demo 全量落地

来源：<https://tympanus.net/codrops/>（GitHub 组织 <https://github.com/codrops>）　共 **53 个 demo**。

Codrops 的每个教程都是一个独立仓库，仓库里就是**能直接跑的整页 demo**（HTML + CSS + JS + 图片字体）。
这里把仓库原样拉到本地，连资源一起，所以点开就是当初官网那个效果，不是截图也不是仿写。

## 目录约定（对齐 02）

```
12/
├── components/<RepoName>/      # 每个 demo 完整目录（index.html + css/ + js/ + img/ + fonts/）
├── build/gallery.json          # 画廊数据（含源码摘要）
├── site/index.html             # 画廊页（左侧分类、搜索、55…53 张卡片）
├── site/data.js
└── README.md
```

卡片预览用的就是 `components/<RepoName>/index.html` 本身，弹层里 iframe 直接加载它，
所以「预览」和「本地打开这个目录」是同一份东西。

## 已收录的 53 个（8 类）

| 分类 | 数量 | 代表 |
| --- | --- | --- |
| 导航与菜单 | 11 | 动态边框菜单、全屏遮罩菜单、多级推入菜单、圆点导航 |
| 按钮与交互 | 7 | 按钮悬停样式、环形进度按钮、创意按钮、粒子按钮 |
| 卡片与悬停 | 12 | 方向感知悬停、倾斜悬停、卡片堆叠、散落宝丽来 |
| 文字与链接 | 7 | 故障文字、线条悬停、文字扭曲、文字样式悬停 |
| 输入与表单 | 6 | 形变搜索、展开搜索框、输入框效果、密码强度可视化 |
| 浮层与弹窗 | 5 | 模态窗效果、对话框效果、提示气泡样式/动效 |
| 加载与进度 | 4 | CSS 进度条、页面加载过渡、网格加载动画/效果 |
| 页面区块 | 1 | 价格表灵感 |

## 抓取方式

```powershell
# tools/fetch12.ps1：按仓库名列表拉 zip → 解压 → 清理 README/LICENSE/font-awesome 冗余
# 仓库分支来自 https://api.github.com/orgs/codrops/repos（355 个仓库全表）
```

清理规则：删 `README*`、`LICENSE*`、`.git*`、`fonts/font-awesome-*`（各版本，体积大头）、`img/thumbs`
（官网底部「更多 demo」广告图，与组件无关）。原始体积 32MB → 18.5MB，文件数 1463 → 1235。

## 没有收的

- **MagneticButtons / DistortedLinkEffects / ElasticProgress / ExpandingRoundedMenu / TypeShuffleAnimation / RepetitionHoverEffect**：
  仓库里没有根级 `index.html`（打包产物在 `dist/` 或 `src/`，需要构建），已排除。
- **HoverGrid**：唯一资源是 5.7MB 背景视频，体积不划算，已排除。
- WebGL / three.js 类（如 WebGLBlobs、InfiniteTubes）：本地能跑但需要显卡上下文，与「组件」定位不符，未收。

## 重建

```bash
node tools/gen12.mjs                     # 读 components/ 生成 build/gallery.json（含源码摘要）
node tools/build-gallery-generic.mjs 12  # 生成 site/index.html 与 data.js
```
