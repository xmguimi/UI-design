// 19 · Originkit — 生成每条的播放页 + gallery.json
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('UI component library/19');
const meta = JSON.parse(fs.readFileSync('src19/meta.json', 'utf8'));
const desc = JSON.parse(fs.readFileSync('tools/desc-19.json', 'utf8'));

const CAT = {
  games: '小游戏',
  border: '边框描边',
  cursor: '光标特效',
  button: '按钮交互',
  loader: '加载动画',
  text: '文字动效',
  animation: '动画特效',
  'interactive-elements': '可交互 3D',
  'background-animation': '背景动效',
  image: '图像特效',
  'image-gallery': '画廊动效',
  hero: '首屏版块',
  features: '特性版块',
  cta: '行动号召',
  pricing: '定价版块',
  footer: '页脚版块',
  contact: '联系表单',
  faq: '常见问题',
  testimonials: '用户评价',
  stats: '数据统计',
};

fs.mkdirSync(path.join(ROOT, 'components'), { recursive: true });

const items = [];
const skipped = [];
for (const m of meta) {
  const d = desc[m.slug];
  if (!d) { skipped.push(m.slug); continue; }
  const [cn, line] = d;
  const catCn = CAT[m.cat] || m.cat;
  const snippet = `<video src="media/${m.slug}.mp4" autoplay muted loop playsinline></video>`;
  const page = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>${cn} · Originkit</title>
<style>
  html,body{margin:0;height:100%;background:#0d0d10;color:#e9e9ef;font:14px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
  .wrap{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0;box-sizing:border-box}
  video{width:100%;height:100%;object-fit:contain}
 
</style></head>
<body><div class="wrap">
  <video src="../media/${m.slug}.mp4" poster="../media/${m.slug}.jpg" autoplay muted loop playsinline></video>
</div></body></html>`;
  fs.writeFileSync(path.join(ROOT, 'components', m.slug + '.html'), page);
  items.push({
    key: m.slug,
    name: m.name,
    compCn: cn,
    descCn: line,
    cat: catCn,
    catCn,
    comp: 'originkit',
    file: `components/${m.slug}.html`,
    url: `components/${m.slug}.html`,
    src: snippet,
    poster: `media/${m.slug}.jpg`,
  });
}

const cats = [...new Set(items.map((i) => i.cat))];
const order = Object.values(CAT);
cats.sort((a, b) => order.indexOf(a) - order.indexOf(b));
const gallery = {
  cats: cats.map((c) => ({ key: c, cn: c })),
  items,
};
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'gallery.json'), JSON.stringify(gallery, null, 1));
console.log('19:', items.length, 'items,', cats.length, 'cats', skipped.length ? 'missing desc: ' + skipped.join(',') : '');

