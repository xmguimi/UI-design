import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const LIB = path.join(ROOT, 'UI component library');
const sites = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/sites.json'), 'utf8'));
const out = path.join(LIB, 'assets', 'thumbs');
fs.mkdirSync(out, { recursive: true });

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const short = (s, n) => (s.length > n ? s.slice(0, n) + '…' : s);

for (const s of sites) {
  const title = s.title;
  const size = title.length > 20 ? 46 : title.length > 14 ? 58 : 76;
  const domain = String(s.url).replace(/^https?:\/\//, '').replace(/\/$/, '');
  const desc = short(s.desc || '', 34);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" width="1000" height="600" role="img" aria-label="${esc(title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbfbfc"/>
      <stop offset="1" stop-color="#ececed"/>
    </linearGradient>
  </defs>
  <rect width="1000" height="600" fill="url(#bg)"/>
  <g stroke="#dcdcdf" stroke-width="1">
    <line x1="0" y1="120" x2="1000" y2="120"/>
    <line x1="0" y1="480" x2="1000" y2="480"/>
  </g>
  <text x="72" y="86" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" letter-spacing="4" fill="#a1a1aa">UI DESIGN ARCHIVE</text>
  <text x="940" y="86" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" letter-spacing="4" fill="#a1a1aa">${s.id}</text>
  <text x="70" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="700" fill="#0f0f10">${esc(title)}</text>
  <text x="72" y="356" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24" fill="#71717a">${esc(domain)}</text>
  <line x1="72" y1="404" x2="212" y2="404" stroke="#0f0f10" stroke-width="3"/>
  <text x="72" y="452" font-family="'PingFang SC', 'Microsoft YaHei', sans-serif" font-size="24" fill="#52525b">${esc(desc)}</text>
  <text x="928" y="552" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="132" fill="#dedee1">${s.id}</text>
</svg>
`;
  fs.writeFileSync(path.join(out, s.id + '.svg'), svg, 'utf8');
}

console.log('covers written: ' + sites.length);
