# 08 · GSAP Demos

在线预览：<https://xmguimi.github.io/UI-design/08/>

GSAP 官方案例里最常用的 14 种动画模式，全部用真实 GSAP 3.15 实现：`vendor/` 是官方 npm 包里的 dist（含 ScrollTrigger、SplitText、DrawSVG、MorphSVG、MotionPath、Flip、Draggable、Inertia、Physics2D、ScrambleText 等插件），`components/<分类>/` 是每个 demo 的完整单页 HTML，画廊卡片里跑的就是这些文件，源码可复制。

## 目录

```
08/
├── vendor/                 gsap.min.js + 14 个插件（来自 npm gsap@3.15.1 的 dist）
├── components/
│   ├── 时间线/              3 个：多段编排、无限往返、缓动对比
│   ├── 滚动/                2 个：固定擦除、列表逐条入场（ScrollTrigger）
│   ├── SVG/                3 个：路径绘制、沿路径运动、形状变形
│   ├── 文字/                3 个：逐字入场、数字滚动、乱码解码
│   └── 交互/                3 个：拖拽惯性、布局翻转、重力下落
└── site/                   画廊页（发布到 /08/）
```

## 怎么用

每个 HTML 都是完整可运行的，重点在最后一段 `<script>`：

1. `document.write` 按当前路径拼 `vendor/` 前缀——所以同一份文件既能被画廊 iframe 预览，也能双击直接打开。
2. `gsap.registerPlugin(...)` 注册用到的插件。
3. 下面就是时间线本身，复制这段到你的项目即可。

```js
const tl = gsap.timeline({ repeat: -1 });
tl.from('.row i', { y: 46, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out' })
  .to('.row i', { scaleY: 2.1, duration: .4, stagger: { each: .07, from: 'center' } }, '+=.25');
```

## 说明

- 卡片里的滚动类 demo（`scroll-pin-scrub`、`scroll-batch-in`）需要在卡片内或新窗口里滚动才有反应，这是 ScrollTrigger 的正常行为。
- 拖拽与翻转类 demo 需要鼠标交互：`drag-inertia` 拖方块，`flip-reorder` 会每 1.8 秒自动重排，也是 Flip 的标准用法。
- GSAP 3.13 起全部插件免费，`vendor/` 里的插件都可以直接在商业项目使用。

## 许可

GSAP 采用 GreenSock 标准「免版税」许可（no charge 版本），插件自 3.13 起不再区分会员。
