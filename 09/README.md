# 09 · Animista

在线预览：<https://xmguimi.github.io/UI-design/09/>

Animista 的核心产出就是一段纯 CSS：`@keyframes` + 一个 `animation` 声明。这里把它常用的 36 个预设按官方命名全部落成单页 HTML，`components/<分类>/` 每个文件自带 keyframes，不依赖任何库，画廊卡片里跑的就是这些文件，源码可复制。

## 目录

```
09/
├── components/
│   ├── 入场/   12 个：slide-in-*、scale-in-*、fade-in-*、bounce-in、slit-in-vertical …
│   ├── 退场/    6 个：slide-out-top、scale-out-center、fade-out、puff-out-center …
│   ├── 强调/    9 个：shake-*、wobble、jello、heartbeat、swing、vibrate、bounce、pulsate
│   ├── 文字/    6 个：tracking-in-expand、text-focus-in、text-pop-up-top、kenburns-top …
│   └── 加载/    3 个：loader-spin、loader-pulse、loader-bar
└── site/       画廊页（发布到 /09/）
```

## 怎么用

每个 HTML 的 `<style>` 里就是完整代码，三个部分：

```css
@keyframes jello-horizontal {
  0%, 100% { transform: scale3d(1, 1, 1); }
  30% { transform: scale3d(1.25, .75, 1); }
  /* … */
}

.box { animation: jello-horizontal 1.1s cubic-bezier(.25, .8, .25, 1) infinite both; }
```

把 `@keyframes` 和 `animation` 复制到你的样式表，给元素加上类名即可。`both` 让动画结束后停在最后一帧，`infinite` 是为了在画廊里一直看得见——真实项目里通常只播一次，把 `infinite` 换成 `forwards` 就行。

## 参数

- 时长：入场 1.2–1.6s，强调 0.6–1.4s，加载 0.9–1.4s，都在各文件里可直接改。
- 缓动：统一 `cubic-bezier(.25,.8,.25,1)`，Animista 默认的平滑曲线；抖动类可换 `linear`。
- 触发：改成 `animation-play-state: paused` 配合 JS 加类，就是滚动进视口再播放的常见做法。

## 许可

这些是 CSS 动画的通用写法（Animista 站内的预设实现），无第三方库依赖，可直接商用。
