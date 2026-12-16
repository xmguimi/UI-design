// 19 · Originkit — 抓取官网组件演示视频与封面（registry 内嵌在首页 HTML）
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('UI component library/19');
const MEDIA = path.join(ROOT, 'media');
fs.mkdirSync(MEDIA, { recursive: true });
fs.mkdirSync('src19', { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const html = await (await fetch('https://originkit.dev/', { headers: { 'user-agent': UA } })).text();
const un = html.replace(/\\"/g, '"');
const start = un.indexOf('"registry":[');
if (start < 0) throw new Error('registry not found');
// 括号配平取出数组
let i = un.indexOf('[', start), depth = 0, end = -1;
for (let p = i; p < un.length; p++) {
  const ch = un[p];
  if (ch === '[') depth++;
  else if (ch === ']') { depth--; if (depth === 0) { end = p + 1; break; } }
}
const registry = JSON.parse(un.slice(i, end));
console.log('registry items:', registry.length);

const byCat = {};
for (const it of registry) (byCat[it.category] ||= []).push(it);
for (const k of Object.keys(byCat)) {
  byCat[k].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.copyCount || 0) - (a.copyCount || 0));
}

const QUOTA = {
  games: 99, border: 99, features: 99, cta: 99, pricing: 99, footer: 99, contact: 99, faq: 99, testimonials: 99, stats: 99,
  cursor: 20, button: 15, loader: 12, hero: 8, text: 8, animation: 6, 'interactive-elements': 4, 'background-animation': 2,
  image: 3, 'image-gallery': 2,
};
const picked = [];
for (const [cat, quota] of Object.entries(QUOTA)) {
  const list = byCat[cat] || [];
  picked.push(...list.slice(0, quota));
}
console.log('picked:', picked.length);

const ua = { 'user-agent': UA };
async function dl(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) return true;
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(url, { headers: ua });
      if (!r.ok) throw new Error('http ' + r.status);
      fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
      return true;
    } catch (e) {
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  return false;
}

const meta = [];
for (const it of picked) {
  const slug = it.name;
  const mp4 = path.join(MEDIA, slug + '.mp4');
  const jpg = path.join(MEDIA, slug + '.jpg');
  const ok = await dl(it.galleryMedia, mp4);
  const okp = it.galleryPoster ? await dl(it.galleryPoster, jpg) : false;
  if (!ok) { console.log('skip', slug); continue; }
  meta.push({ slug, name: it.displayName, cat: it.category, featured: !!it.featured, copyCount: it.copyCount || 0, poster: okp, kb: Math.round(fs.statSync(mp4).size / 1024) });
}
fs.writeFileSync('src19/meta.json', JSON.stringify(meta, null, 1));
const total = meta.reduce((a, b) => a + b.kb, 0);
console.log('downloaded', meta.length, 'videos,', Math.round(total / 1024), 'MB');
