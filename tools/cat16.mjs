import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const CATS = [['icons', '图标动画'], ['illustrations', '插画动画'], ['logos', 'Logo 动画'], ['mockups', '样机动画'], ['showreels', '展示片'], ['social-media', '社媒动效']];

const map = {};
for (const [slug, cn] of CATS) {
  const r = await fetch('https://lottielab.com/templates/' + slug, { headers: { 'User-Agent': UA } });
  const html = await r.text();
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) continue;
  const list = JSON.parse(m[1]).props?.pageProps?.templates || [];
  for (const t of list) map[t.slug] = cn;
  console.log(slug, list.length);
}
const tpls = JSON.parse(fs.readFileSync(path.join(root, 'src16/templates.json'), 'utf8'));
for (const t of tpls) t.catCn = map[t.slug] || '其他模板';
fs.writeFileSync(path.join(root, 'src16/templates.json'), JSON.stringify(tpls, null, 1), 'utf8');
const byCat = {};
for (const t of tpls) byCat[t.catCn] = (byCat[t.catCn] || 0) + 1;
console.log(byCat);
