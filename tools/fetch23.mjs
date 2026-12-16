import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/23');
const compDir = path.join(site, 'components');
const demoDir = path.join(site, 'demos');
fs.mkdirSync(compDir, { recursive: true });
fs.mkdirSync(demoDir, { recursive: true });
fs.mkdirSync(path.join(site, 'build'), { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const reg = JSON.parse(fs.readFileSync(path.join(root, 'src23/registry.json'), 'utf8'));

async function getJSON(name) {
  const r = await fetch('https://uibeats.com/r/' + name + '.json', { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(r.status + ' ' + name);
  return r.json();
}

const seen = new Set();
const saved = [];

async function pull(name) {
  if (seen.has(name)) return;
  seen.add(name);
  let j;
  for (let i = 0; i < 3; i++) {
    try { j = await getJSON(name); break; } catch (e) { await new Promise((r) => setTimeout(r, 500)); }
  }
  if (!j) { console.log('FAIL', name); return; }
  const deps = [];
  for (const f of j.files || []) {
    const base = path.basename(f.path).replace(/\.tsx?$/, '');
    const dst = path.join(compDir, base + '.tsx');
    fs.writeFileSync(dst, f.content, 'utf8');
    saved.push({ name, base, file: f.path, len: f.content.length, deps: j.dependencies || [] });
  }
  for (const d of j.registryDependencies || []) {
    const dn = d.split('/').pop().replace(/\.json$/, '');
    await pull(dn);
  }
  return j;
}

for (const it of reg.items) {
  await pull(it.name);
}
fs.writeFileSync(path.join(root, 'src23/saved.json'), JSON.stringify(saved, null, 1), 'utf8');
console.log('items:', reg.items.length, 'files saved:', saved.length);
