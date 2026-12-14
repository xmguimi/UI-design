# 24 · Vanta.js

在线预览：<https://xmguimi.github.io/UI-design/24/>

Vanta 的 WebGL 背景效果，14 个效果全部离线落地：`vendor/` 里是 three.js r134 与 Vanta 官方 dist，`components/背景/` 里是每个效果的完整 HTML，页面里的卡片用 iframe 直接跑这些文件，源码可复制。

## 目录

```
24/
├── vendor/            three.min.js + vanta.<effect>.min.js（来自 npm vanta@0.5.24 / three@0.134.0）
├── components/背景/    14 个效果的单页 HTML（可直接双击打开）
└── site/              画廊页（发布到 /24/）
```

## 怎么用

`components/背景/vanta-waves.html` 就是完整用法：引 three → 引效果脚本 → `VANTA.WAVES({...})`。把 `vendor/` 两个文件复制进你的项目即可，无需构建。

## 效果

birds 飞鸟、cells 细胞、clouds 云层、clouds2 云海、dots 点阵、fog 迷雾、globe 地球网络、halo 光晕、net 网格、rings 圆环、ripple 涟漪、topology 拓扑、trunk 枝干、waves 波浪。

颜色与参数在各 HTML 里直接改，Vanta 的 `color`、`backgroundColor` 等都接收 0xRRGGBB。

## 许可

Vanta MIT，three.js MIT。
