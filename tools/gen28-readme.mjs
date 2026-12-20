import fs from 'node:fs';
const g = JSON.parse(fs.readFileSync('UI component library/28/build/gallery.json','utf8'));
const order = ['空间与运镜','图片与转场','数字与图表','语义与结构','文字与标题'];
let body = '';
for (const cn of order) {
  const items = g.items.filter(i => i.catCn === cn);
  body += `\n**${cn}（${items.length}）**\n`;
  for (const i of items) body += `- ${i.name} — ${i.descCn.split('。')[0]}。\n`;
}
const md = `# 28 · OpenMotion 动效卡（HTML 复刻版）

把 OpenMotion 那套「96 张动效卡」全部重写成**可直接运行的 HTML 动效页**：56 张按卡名与「什么时候用」原创实现，其余沿用前两批。不是截图、不是外链、不依赖任何外部库——一个文件一张卡，双击就能播。

> 版权说明：OpenMotion 的技能包（Remotion 工程 + 授权文件）是罗璇 / 蔚柏科技的付费产品，这里**没有**使用它的任何素材、代码或授权文件。这 ${g.count} 个页面按公开的卡名与「什么时候用」说明，用原生 HTML/CSS 重新实现，仅作学习与结构参考。

## 目录结构

\`\`\`
28/
├── components/          # ${g.count} 个独立动效页，每个都能单独打开
├── build/gallery.json   # 名称 / 简介 / 分类 / 源码
├── site/
│   ├── index.html       # 画廊：筛选、搜索、预览、复制源码
│   └── data.js          # 画廊数据（构建产物）
└── README.md
\`\`\`

## 三种配色

每张卡右下角都有 **宝蓝 / 深橙 / 霓虹** 三个按钮，点一下整页换配色（CSS 变量驱动，动画逻辑不变）：

| 风格 | 底色 | 强调 |
|-|-|-|
| 宝蓝 | 浅蓝白 #F2F5FC | 宝蓝 #1B4BE0 + 橙 #F5A623 |
| 深橙 | 近黑 #101116 | 橙 #F5A623 |
| 霓虹 | 深靛 #07031A | 青 #3BE0FF + 品红 #FF45DB |

## ${g.count} 张卡
${body}
## 复现

\`\`\`bash
node tools/gen28.mjs                        # 生成 components 与 build/gallery.json
node tools/build-gallery-generic.mjs 28     # 生成画廊 site/index.html + data.js
node tools/gen28-readme.mjs                 # 重新生成本文件
\`\`\`

单页调试可以加 \`?freeze=0.45\`，会把所有动画冻结在该进度（0–1），方便截图和对齐。

## 已知限制

- 页面内是 CSS/JS 示意动效，不是 Remotion 渲染工程，导出视频仍需走 OpenMotion 官方技能包。
`;
fs.writeFileSync('UI component library/28/README.md', md);
console.log('readme', g.count);
