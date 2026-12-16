import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const outDir = path.join(root, 'src18/components');
fs.mkdirSync(outDir, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const dec = (s) => s
  .replace(/&#x3C;/g, '<').replace(/&lt;/g, '<')
  .replace(/&#x3E;/g, '>').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&amp;/g, '&');

const sm = fs.readFileSync(path.join(root, 'src18-sitemap.xml'), 'utf8');
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => /\/transitions\/[^/]+\/$/.test(u));
console.log('recipes:', urls.length);

const meta = [];
for (const u of urls) {
  const slug = u.match(/\/transitions\/([^/]+)\/$/)[1];
  let html = null;
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(u, { headers: { 'User-Agent': UA } }); if (r.ok) { html = await r.text(); break; } } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  if (!html) { console.log('MISS', slug); continue; }
  const blocks = [...html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)].map((m) => dec(m[1]));
  const react = blocks.find((b) => /React, self-contained/.test(b));
  const css = blocks.find((b) => /^\/\* Transitions\.dev/.test(b.trim()));
  const title = (html.match(/<h1[^>]*>([^<]+)<\/h1>/) || [, slug])[1].trim();
  if (!react) { console.log('NO REACT', slug); continue; }
  fs.writeFileSync(path.join(outDir, slug + '.tsx'), react, 'utf8');
  if (css) fs.writeFileSync(path.join(outDir, slug + '.css'), css, 'utf8');
  meta.push({ slug, title, url: u, cssLen: css ? css.length : 0 });
  console.log('ok', slug, react.length);
}
fs.writeFileSync(path.join(root, 'src18/meta.json'), JSON.stringify(meta, null, 1), 'utf8');
console.log('saved', meta.length);
