// 17 · Design Spells — 生成播放页 + gallery.json
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('UI component library/17');
const picked = JSON.parse(fs.readFileSync('src17/picked.json', 'utf8')).filter((p) => p.media);
const desc = JSON.parse(fs.readFileSync('tools/desc-17.json', 'utf8'));

function catOf(p) {
  const n = (p.name + ' ' + p.slug).toLowerCase();
  if (/easter egg|hidden|godzilla|minecraft|brainrot|wicked|let it snow|rainbow/.test(n)) return '彩蛋与隐藏玩法';
  if (/minigame|pinball|arcade|game|snake|tetris|invaders|rubber duck/.test(n)) return '小游戏';
  if (/skeuomorph|record player|calendar|timer|wallet|toolbar/.test(n)) return '拟物细节';
  if (/pull-to-refresh|long-press|swipe|drag|overscroll|hold|tap to|gesture/.test(n)) return '手势与拖拽';
  if (/morph|transition|sheet|modal|reveal|unwrapp|tear|open/.test(n)) return '转场与形变';
  if (/icon|toolbar|button|switch|caret|progress|indicator|puls/.test(n)) return '控件与指示器';
  if (/dashboard|carousel|picker|bracket|grid|postcard/.test(n)) return '组件与版块';
  return '页面细节';
}

fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });
const dmapCache = Object.fromEntries(Object.entries(desc).map(([k, v]) => [k.toLowerCase().replace(/[^a-z0-9]/g, ""), v]));
const items = [];
const missing = [];
for (const p of picked) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const dmap = dmapCache;
  let d = desc[p.slug] || dmap[norm(p.slug)];
  if (!d) { missing.push(p.slug); continue; }
  const [cn, line] = d;
  const cat = catOf(p);
  const page = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>${cn} · Design Spells</title>
<style>html,body{margin:0;height:100%;background:#0a0a0c}video{width:100%;height:100%;object-fit:contain;display:block}</style>
</head><body><video src="../media/${p.media}.mp4" poster="../media/${p.media}.jpg" autoplay muted loop playsinline></video></body></html>`;
  fs.writeFileSync(path.join(ROOT, 'components', p.slug + '.html'), page);
  items.push({
    key: p.slug,
    name: p.name,
    compCn: cn,
    descCn: line,
    cat,
    catCn: cat,
    comp: 'designspells',
    file: `components/${p.slug}.html`,
    url: `components/${p.slug}.html`,
    src: `<video src="media/${p.media}.mp4" poster="media/${p.media}.jpg" autoplay muted loop playsinline></video>`,
    poster: `media/${p.media}.jpg`,
  });
}
const cats = [...new Set(items.map((i) => i.cat))].sort((a, b) => items.filter((i) => i.cat === b).length - items.filter((i) => i.cat === a).length);
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify({ cats: cats.map((c) => ({ key: c, cn: c })), items }, null, 1));
console.log('17:', items.length, 'items,', cats.length, 'cats', missing.length ? 'missing: ' + missing.join(',') : '');

