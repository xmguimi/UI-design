// 17 · Design Spells — 整理抓取结果，挑 100 条并下载 mp4 + 首帧封面
import fs from 'fs';
import path from 'path';

const DIR = path.resolve('src17');
const ROOT = path.resolve('UI component library/17');
fs.mkdirSync(path.join(ROOT, 'media'), { recursive: true });

const recs = [];
for (const f of fs.readdirSync(DIR).filter((f) => /^batch_\d+\.json$/.test(f))) {
  for (const r of JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'))) {
    if (!r.ld) continue;
    let o;
    try { o = JSON.parse(r.ld); } catch { continue; }
    if (!o.contentUrl) continue;
    recs.push({ slug: r.s, name: o.name, desc: o.description, mp4: o.contentUrl, jpg: o.thumbnailUrl, date: o.uploadDate || '' });
  }
}
const seen = new Set();
const uniq = recs.filter((r) => (seen.has(r.mp4) ? false : (seen.add(r.mp4), true)));
uniq.sort((a, b) => (a.date < b.date ? 1 : -1));
console.log('unique spells:', uniq.length);

const LIMIT = Number(process.argv[2] || 100);
const picked = uniq.slice(0, LIMIT);
fs.writeFileSync('src17/picked.json', JSON.stringify(picked, null, 1));

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
let done = 0, fail = 0, bytes = 0;
async function dl(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) { bytes += fs.statSync(dest).size; return true; }
  for (let t = 0; t < 3; t++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 25000);
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, referer: 'https://designspells.com/' }, signal: ac.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      const b = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(dest, b);
      bytes += b.length;
      clearTimeout(timer);
      return true;
    } catch { clearTimeout(timer); await new Promise((r) => setTimeout(r, 800)); }
  }
  return false;
}

const queue = [...picked];
async function worker() {
  while (queue.length) {
    const it = queue.shift();
    const base = path.basename(it.mp4).replace(/\.mp4$/, '');
    const ok = await dl(it.mp4, path.join(ROOT, 'media', base + '.mp4'));
    const okp = it.jpg ? await dl(it.jpg, path.join(ROOT, 'media', base + '.jpg')) : false;
    if (!ok) { fail++; console.log('fail', base); }
    it.media = ok ? base : null;
    it.hasJpg = okp;
    done++;
    if (done % 20 === 0) console.log('progress', done, Math.round(bytes / 1048576) + 'MB');
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
fs.writeFileSync('src17/picked.json', JSON.stringify(picked, null, 1));
console.log('done', done, 'fail', fail, Math.round(bytes / 1048576) + 'MB');
