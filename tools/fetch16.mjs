import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const outDir = path.join(root, 'UI component library/16/assets');
fs.mkdirSync(outDir, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const CATS = [
  ['', '模板总览'],
  ['icons', '图标动画'],
  ['illustrations', '插画动画'],
  ['logos', 'Logo 动画'],
  ['mockups', '样机动画'],
  ['showreels', '展示片'],
  ['social-media', '社媒动效'],
];

const all = new Map();
for (const [slug, cn] of CATS) {
  const url = 'https://lottielab.com/templates' + (slug ? '/' + slug : '');
  let html = null;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.ok) { html = await r.text(); break; }
    } catch {}
    await new Promise((r) => setTimeout(r, 700));
  }
  if (!html) { console.log('MISS', url); continue; }
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) { console.log('no data', url); continue; }
  const j = JSON.parse(m[1]);
  const list = j.props?.pageProps?.templates || [];
  console.log(url, '=>', list.length);
  for (const t of list) {
    if (!all.has(t.slug)) all.set(t.slug, { ...t, catCn: cn, cat: slug || 'all' });
  }
}
console.log('unique templates:', all.size);

const items = [...all.values()];
let ok = 0, fail = 0;
async function dl(t) {
  const dest = path.join(outDir, t.slug + '.lottie');
  if (fs.existsSync(dest) && fs.statSync(dest).size > 200) { ok++; return; }
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(t.thumbnail_animation_url, { headers: { 'User-Agent': UA } });
      if (!r.ok) throw new Error(r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(dest, buf);
      ok++;
      return;
    } catch (e) { await new Promise((r) => setTimeout(r, 600)); }
  }
  fail++;
  console.log('FAIL', t.slug);
}
const chunks = Array.from({ length: 6 }, (_, k) => items.filter((_, i) => i % 6 === k));
await Promise.all(chunks.map(async (c) => { for (const t of c) await dl(t); }));

fs.writeFileSync(path.join(root, 'src16/templates.json'), JSON.stringify(items.map((t) => ({
  id: t.id, name: t.name, slug: t.slug, cat: t.cat, catCn: t.catCn, bg: t.thumbnail_background_color,
})), null, 1), 'utf8');
console.log('downloaded', ok, 'failed', fail);
