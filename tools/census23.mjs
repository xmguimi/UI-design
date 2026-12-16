import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const compDir = path.join(root, 'UI component library/23/components');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'src23/meta.json'), 'utf8'));

for (const m of meta) {
  const p = path.join(compDir, m.key + '.tsx');
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8');
  const line = s.split('\n').find((l) => l.includes('export function') || l.includes('export default function'));
  // required destructured props
  const sig = s.match(/export\s+(?:default\s+)?function\s+[A-Za-z0-9_]+\s*\(\s*\{([\s\S]*?)\}\s*(?::\s*[\s\S]{0,80}?)?\)/);
  let req = [];
  if (sig) {
    for (const part of sig[1].split(',')) {
      const t = part.trim();
      if (!t || t.includes('=') || t.includes('...')) continue;
      const name = t.split(':')[0].trim();
      if (name) req.push(name);
    }
  }
  console.log(m.key.padEnd(22), '| req:', req.join(',') || '-', '| ', (line || '').slice(0, 60));
}
