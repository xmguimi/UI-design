// 26 · ThreeUI — 生成场景播放页 + gallery.json
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('UI component library/26');
const meta = JSON.parse(fs.readFileSync('src26/meta.json', 'utf8'));
const desc = JSON.parse(fs.readFileSync('tools/desc-26.json', 'utf8'));

fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });
const items = [];
const missing = [];
for (const m of meta) {
  const d = desc[m.slug];
  if (!d) { missing.push(m.slug); continue; }
  const [cn, line, cat] = d;
  const page = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>${cn} · ThreeUI</title>
<style>html,body{margin:0;height:100%;background:#08080a}video{width:100%;height:100%;object-fit:contain;display:block}</style>
</head><body><video src="../media/${m.slug}.webm" autoplay muted loop playsinline></video></body></html>`;
  fs.writeFileSync(path.join(ROOT, 'components', m.slug + '.html'), page);
  items.push({
    key: m.slug,
    name: m.slug,
    compCn: cn,
    descCn: line,
    cat,
    catCn: cat,
    comp: 'threeui',
    file: `components/${m.slug}.html`,
    url: `components/${m.slug}.html`,
    src: `<video src="media/${m.slug}.webm" autoplay muted loop playsinline></video>`,
  });
}
const cats = [...new Set(items.map((i) => i.cat))];
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify({ cats: cats.map((c) => ({ key: c, cn: c })), items }, null, 1));
console.log('26:', items.length, 'items,', cats.length, 'cats', missing.length ? 'missing: ' + missing.join(',') : '');
