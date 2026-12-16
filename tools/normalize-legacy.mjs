// 把「整段 HTML 组件」类站点的 data.js 规整成通用画廊 schema
// 用法: node tools/normalize-legacy.mjs 08 09 14 24 25
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(ROOT, 'UI component library');
const DESC = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'desc-legacy.json'), 'utf8'));

const ids = process.argv.slice(2);
for (const id of ids) {
  const siteDir = path.join(LIB, id, 'site');
  const raw = fs.readFileSync(path.join(siteDir, 'data.js'), 'utf8')
    .replace(/^window\.GALLERY=/, '')
    .replace(/;\s*$/, '');
  const src = JSON.parse(raw);
  const descMap = DESC[id] || {};
  const notes = { '08': '共 14 个官方 GSAP 示例：滚动、拖拽、时间线、文字与 SVG 五组，源码为完整的 HTML + JS。',
    '09': '共 36 个 Animista 生成的纯 CSS 动画：加载、强调、入场、退场、文字五组。',
    '14': '共 66 个 Uiverse 社区组件：按钮、表单、单选框、复选框、加载、卡片、开关、提示、输入框、图案背景、消息提示。',
    '24': '共 14 个 Vanta.js 的 WebGL 背景：粒子、云雾、波浪、地球等，几行代码即可替换页面背景。',
    '25': '共 44 个 LDRS 加载动画：纯 SVG/CSS 的 Spinner，复制即可用，可调尺寸与颜色。' };

  const seen = new Set();
  const items = src.items.map((it) => {
    const base = String(it.file || it.name).replace(/\.html$/, '');
    let key = base;
    let n = 2;
    while (seen.has(key)) key = base + '-' + n++;
    seen.add(key);
    return {
      cat: it.cat,
      catCn: it.catCn,
      key,
      comp: it.author || id,
      name: it.name,
      compCn: it.name,
      descCn: descMap[base] || descMap[it.name] || '',
      url: 'components/' + it.cat + '/' + it.file,
      src: it.html || ''
    };
  });

  const missing = items.filter((i) => !i.descCn).map((i) => i.key);
  fs.mkdirSync(path.join(LIB, id, 'build'), { recursive: true });
  fs.writeFileSync(
    path.join(LIB, id, 'build', 'gallery.json'),
    JSON.stringify({ note: notes[id] || '', cats: src.cats, items }, null, 1),
    'utf8'
  );
  console.log(id + ': ' + items.length + ' items, 缺简介 ' + missing.length + (missing.length ? ' -> ' + missing.join(', ') : ''));
}
