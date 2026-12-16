// 20 · Pixel Perfect UI — 抓 shadcn registry 全部源码
import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/20');
const compDir = path.join(site, 'components');
const demoDir = path.join(site, 'demos');
for (const d of [compDir, demoDir, path.join(site, 'build'), path.join(root, 'src20')]) fs.mkdirSync(d, { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BASE = 'https://www.pixel-perfect.space';

async function getJSON(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } catch { await new Promise((x) => setTimeout(x, 500)); }
  }
  return null;
}

const reg = await getJSON(BASE + '/r/registry.json');
fs.writeFileSync(path.join(root, 'src20/registry.json'), JSON.stringify(reg, null, 1));
console.log('registry items', reg.items.length);

const seen = new Set();
const meta = [];
const srcs = {};
const npmDeps = new Set();

async function pull(name, isRoot) {
  if (seen.has(name)) return;
  seen.add(name);
  const j = await getJSON(BASE + '/r/' + name + '.json');
  if (!j) { console.log('FAIL', name); return; }
  for (const dep of j.dependencies || []) npmDeps.add(dep);
  for (const f of j.files || []) {
    if (!/\.tsx?$/.test(f.path)) continue;
    const base = path.basename(f.path).replace(/\.tsx?$/, '');
    fs.writeFileSync(path.join(compDir, base + '.tsx'), f.content, 'utf8');
    if (isRoot) {
      meta.push({ key: name, base, title: j.title || name, descEn: j.description || '', files: (j.files || []).length });
      srcs[name] = f.content;
    }
  }
  for (const d of j.registryDependencies || []) {
    const dn = d.split('/').pop().replace(/\.json$/, '');
    if (/^https?:/.test(d)) continue;
    await pull(dn, false);
  }
}

for (const it of reg.items) await pull(it.name, true);
fs.writeFileSync(path.join(root, 'src20/meta.json'), JSON.stringify(meta, null, 1));
fs.writeFileSync(path.join(root, 'src20/srcs.json'), JSON.stringify(srcs, null, 1));
console.log('items saved', meta.length, 'files', fs.readdirSync(compDir).length, 'npm deps:', [...npmDeps].join(', '));

