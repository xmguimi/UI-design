/* 生成 site/ 的静态画廊所需文件：
   - site-src/index.ts   把 43 个 block 和一个挂载函数打进一个 IIFE
   - site/manifest.js    43 条元信息（标题、简介、分类、文件、依赖）
   - site/sources.js     43 个区块的 TSX + CSS 源码（详情面板按需加载）
   - site/blocks.css     43 个区块的样式拼合（一次加载，避免 file:// 下的 @import）
   用法：node scripts/build-site.mjs .
   然后：npx vite build --config scripts/site.config.mjs
*/
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? ".");
const blocksDir = path.join(root, "blocks");
const srcDir = path.join(root, "site-src");
const siteDir = path.join(root, "site");

const ZH = {
  "action-node": ["动作节点", "自动化步骤卡片，控制项收进角落。"],
  "ascii-wake": ["ASCII 拖尾", "墨点砌成立方体，指针拖出一串字符尾迹：压过处加粗，过后冷却回点；按下泛起一圈涟漪。"],
  aspect: ["比例切换", "在 4:3、1:1、3:4 之间换裁切，每次保持面积不变。"],
  "asset-swap": ["资产兑换", "翻一下箭头反转兑换方向，点硬币换一种资产。"],
  "card-swap": ["卡片换位", "一叠有景深的照片卡，按前一张或把它甩出去，它就沉到最后、其余整体前移；开 Auto 会自己轮换。"],
  carousel: ["转盘卡组", "卡片立在转盘上漂移，随指针倾斜，可滑动转圈。"],
  checklist: ["清单勾选", "勾一项：方框填满、对勾描出、文字被划掉。"],
  "context-meter": ["上下文计量", "上下文窗口化作一根堆叠条或一片点阵，指向某类点亮它；Compact 带着音效把对话压小。"],
  dock: ["放大 Dock", "图标朝光标鼓起来，离得最近的涨得最多。"],
  "drag-ball": ["拖拽球", "抓住一颗球：指针下它胀起来，按住时被挤扁。"],
  "emoji-reactions": ["表情回应", "按下按钮，消息收成一枚表情胶囊；选一个飞落到回应标记上，计数滚动累加。"],
  "eye-tracker": ["视线追踪", "软立方体上一双眼，随着光标在区块里转。"],
  "folding-bill": ["折钞票", "能抓、能拖、能折的钞票，素面或带美元印样。"],
  generate: ["生成", "按 Generate，图片在玻璃下由粗到细解析出来。"],
  "glass-bubble": ["玻璃球", "拖一颗玻璃球掠过照片，底下的画面被折射弯折。"],
  "heat-word": ["热力点阵", "点阵在指针下融成热力图；按下换一种形状。"],
  huddle: ["语音房", "两个人的语音房：加入时你的蓝色球弹进来、其他人让位，谁在说话就有一道声波。"],
  "image-accordion": ["图片手风琴", "悬停的照片张开，邻居向两侧让开。"],
  "image-compare": ["图片对比", "拖动分割线比两张图，甩一下它自己滑到边缘。"],
  "label-input": ["浮动标签输入", "输入框聚焦时，标签升到顶边。"],
  like: ["点赞", "按心它爆开一簇粒子，计数进位滚动。"],
  "liq-create": ["创建菜单", "按一下胶囊，它摊开成本来就是的创建菜单。"],
  "liq-toggle": ["液态开关", "开关滑过轨道时，液滴被拉长。"],
  "magnet-select": ["磁性选项", "按下某项它胀大，其余被挤开让路。"],
  "one-time-code": ["验证码", "六个框其实是一个输入框：粘贴、自动填充、退格都正常。"],
  palette: ["调色板", "一组相配的颜色；按一下换一套。"],
  particles: ["粒子", "点阵从指针散开又弹回原位；按下炸出冲击波。"],
  picker: ["指派", "从名单里挑人，头像在胶囊里叠起来。"],
  pull: ["下拉刷新", "把卡片往下拉会拉伸，过线松手就刷新。"],
  "rolling-counter": ["滚动计数", "加减之间的数字像里程表滚动、逐列进位：点一下、按住加速、或拖着数字甩出去。"],
  seek: ["搜索", "按放大镜，它作为一个整体展开成搜索框。"],
  signature: ["签名板", "手写签名，墨迹随速度变细；Clear 一笔一笔倒着擦掉。"],
  "slide-confirm": ["滑动确认", "把滑块推过去，过了标线它就接管并自己走完。"],
  slingshot: ["弹弓", "把球往后拉，皮筋被拉长、到极限会咔哒发抖；松手它飞出去撞墙弹回。"],
  sound: ["正在播放", "播放条展开成完整播放器，再整体折叠回去。"],
  "stacked-bars": ["堆叠柱", "一个月的访问量做成堆叠柱，扫过某天被圈出、提示跟随滑动，Day / Week 让柱子重新长一遍。"],
  "step-player": ["步骤播放", "按播放，每一步填成一根条，再缓推到下一个点。"],
  tilt: ["倾斜卡", "照片卡随指针往下沉，而不是迎上来。"],
  "time-scrubber": ["时间刻度", "拖标尺定时间，甩一下滑到最近的刻度。"],
  "toast-stack": ["通知堆", "三条通知叠在边缘，后两条从前一条上方探出头；指过去它们弹开成列表。"],
  "todo-tower": ["待办塔", "待办清单像砖块堆叠，抽走一块其余的落下来。"],
  "voice-note": ["语音条", "按住录波形，往左滑丢弃，松手回放。"],
  "wake-slider": ["尾迹滑杆", "细条组成的无滑块滑杆；快速拖过，扫过的条在手下泛起尾迹。"],
};

const dirs = fs.readdirSync(blocksDir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => d.name).sort();

const items = dirs.map((slug, i) => {
  const dir = path.join(blocksDir, slug);
  const files = fs.readdirSync(dir);
  const tsx = files.find(f => f.endsWith(".tsx"));
  const css = files.find(f => f.endsWith(".css")) || null;
  const src = fs.readFileSync(path.join(dir, tsx), "utf8");
  const names = [...src.matchAll(/export function (\w+)/g)].map(m => m[1]);
  const exportName = names[names.length - 1];
  if (!exportName) throw new Error(`找不到导出组件：${slug}`);

  const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8").split(/\r?\n/);
  const title = readme[0].replace(/^#\s*/, "").trim();
  const descLine = readme.slice(1).find(l => l.trim() && !l.startsWith("#")) || "";
  const desc = descLine.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
  const catMatch = readme.join("\n").match(/·\s*([A-Za-z]+)/);
  const category = catMatch ? catMatch[1] : "Other";
  const deps = ["framer-motion", "lucide-react"].filter(d => src.includes(`"${d}"`));
  for (const d of ["liquid-gooey", "@outpacelabs/avatars", "@phosphor-icons/react"]) {
    if (src.includes(d)) deps.push(d);
  }
  const [titleZh, descZh] = ZH[slug] ?? [title, desc];

  return {
    i, slug, title, titleZh, desc, descZh, category, exportName, deps,
    file: `blocks/${slug}/${tsx}`,
    css: css ? `blocks/${slug}/${css}` : null,
    base: tsx.replace(/\.tsx$/, ""),
  };
});

/* ── 1. site-src/index.ts ────────────────────────────── */
const imports = items.map(it =>
  `import { ${it.exportName} as B${it.i} } from "../blocks/${it.slug}/${it.base}";`).join("\n");
const reg = items.map(it => `  "${it.slug}": B${it.i},`).join("\n");

const entry = `/* 自动生成，请勿手改 —— 由 scripts/build-site.mjs 生成。
   一次打包 react + framer-motion + 43 个区块，暴露 window.__BENCHO 给 site/app.js 用。 */
import * as React from "react";
import { createRoot } from "react-dom/client";
import { SOUND_NAMES, play } from "../sounds/sounds";
${imports}

const blocks: Record<string, React.ComponentType<any>> = {
${reg}
};

const w = window as any;
w.__BENCHO = {
  React,
  blocks,
  /** 把某个区块挂到元素上，返回 react root（卸载调 root.unmount()） */
  mount(el: HTMLElement, slug: string) {
    const root = createRoot(el);
    root.render(React.createElement(blocks[slug]));
    return root;
  },
  sounds: { names: SOUND_NAMES as string[], play: play as (n: string) => void },
};
`;

fs.mkdirSync(srcDir, { recursive: true });
fs.writeFileSync(path.join(srcDir, "index.ts"), entry, "utf8");

/* ── 2. site/manifest.js ─────────────────────────────── */
fs.mkdirSync(siteDir, { recursive: true });
const meta = items.map(it => ({
  slug: it.slug,
  title: it.title,
  titleZh: it.titleZh,
  desc: it.desc,
  descZh: it.descZh,
  category: it.category,
  file: it.file,
  css: it.css,
  deps: it.deps,
}));
fs.writeFileSync(path.join(siteDir, "manifest.js"),
  `window.__BENCHO_META = ${JSON.stringify(meta, null, 0)};\n`, "utf8");

/* ── 3. site/sources.js（详情面板首次打开时才加载） ───────── */
const sources = {};
for (const it of items) {
  const tsxText = fs.readFileSync(path.join(root, it.file), "utf8");
  const cssText = it.css ? fs.readFileSync(path.join(root, it.css), "utf8") : "";
  sources[it.slug] = {
    tsx: { name: path.basename(it.file), text: tsxText },
    css: it.css ? { name: path.basename(it.css), text: cssText } : null,
  };
}
fs.writeFileSync(path.join(siteDir, "sources.js"),
  `window.__BENCHO_SRC = ${JSON.stringify(sources)};\n`, "utf8");

/* ── 4. site/blocks.css（43 份样式拼成一个文件） ────────── */
const sheets = items.filter(it => it.css).map(it =>
  `/* ── ${it.slug} :: ${it.css} ─────────────────────────── */\n` +
  fs.readFileSync(path.join(root, it.css), "utf8").trim() + "\n").join("\n");
fs.writeFileSync(path.join(siteDir, "blocks.css"),
  `/* 自动生成，请勿手改 —— 43 个区块的样式，由 scripts/build-site.mjs 拼合。\n   每个区块的原始样式在 blocks/<slug>/ 下，改那边再重新生成。 */\n${sheets}`, "utf8");

const kb = f => (fs.statSync(path.join(siteDir, f)).size / 1024).toFixed(0) + " KB";
console.log(`blocks: ${items.length}`);
console.log(`manifest.js ${kb("manifest.js")} · sources.js ${kb("sources.js")} · blocks.css ${kb("blocks.css")}`);
console.log(items.map(it => `${it.category.padEnd(6)} ${it.slug.padEnd(16)} ${it.exportName}`).join("\n"));
