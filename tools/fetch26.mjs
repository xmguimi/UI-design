// 26 · ThreeUI — 抓取官网 3D 场景预览（webm）并整理成画廊素材
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('UI component library/26');
fs.mkdirSync(path.join(ROOT, 'media'), { recursive: true });
fs.mkdirSync('src26', { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const js = await (await fetch('https://threeui.com/assets/index-OvACAijO.js', { headers: { 'user-agent': UA } })).text();
const paths = [...new Set([...js.matchAll(/scene-images\/([a-z0-9]+)\/([a-z0-9\-\.]+)\.webm/g)].map((m) => m[1] + '/' + m[2]))];

const rules = [
  { key: '按钮', re: /button|pill|arrow|btn/ },
  { key: '材质', re: /material|glass|chrome|metal|hologram|gummy|frosted/ },
  { key: '文字', re: /text|type|letter|word|font/ },
  { key: '场景页', re: /landing-page|hero|site-of-the-year|certificate/ },
  { key: '物体', re: /cube|hexagon|pentagon|tetrahedron|triangle|paper|loft|disk|ring|orb/ },
];
const LIMIT = Number(process.argv[2] || 48);
const picked = [];
const used = new Set();
for (const r of rules) {
  const hits = paths.filter((p) => r.re.test(p) && !used.has(p)).slice(0, Math.ceil(LIMIT / rules.length) + 4);
  for (const p of hits) { const slug = p.split("/")[1]; if ([...used].some((u) => u.split("/")[1] === slug)) continue; used.add(p); picked.push({ path: p, cat: r.key }); }
}
const final = picked.slice(0, LIMIT);
console.log('candidates', paths.length, 'picked', final.length);

async function dl(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) return true;
  for (let t = 0; t < 3; t++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 60000);
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, signal: ac.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
      clearTimeout(timer);
      return true;
    } catch { clearTimeout(timer); await new Promise((x) => setTimeout(x, 700)); }
  }
  return false;
}

const base = 'https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/';
const meta = [];
let bytes = 0;
const queue = [...final];
async function worker() {
  while (queue.length) {
    const it = queue.shift();
    const slug = it.path.split('/')[1];
    const dest = path.join(ROOT, 'media', slug + '.webm');
    if (await dl(base + it.path + '.webm', dest)) {
      bytes += fs.statSync(dest).size;
      meta.push({ slug, cat: it.cat, path: it.path, kb: Math.round(fs.statSync(dest).size / 1024) });
    } else console.log('fail', it.path);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
meta.sort((a, b) => a.cat.localeCompare(b.cat) || a.slug.localeCompare(b.slug));
fs.writeFileSync('src26/meta.json', JSON.stringify(meta, null, 1));
console.log('got', meta.length, Math.round(bytes / 1048576) + 'MB');


