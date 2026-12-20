import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('UI component library');
const MARK = 'om-pal-global';
let injected = 0, skipped = 0, failed = 0;
const skippedFolders = new Set(['28', '_shared', 'assets']);

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.toLowerCase().endsWith('.html')) continue;
    const rel = path.relative(ROOT, p);
    const top = rel.split(path.sep)[0];
    if (skippedFolders.has(top)) continue;
    let html = fs.readFileSync(p, 'utf8');
    if (html.includes(MARK)) { skipped++; continue; }
    const depth = rel.split(path.sep).length - 1;
    const src = '../'.repeat(depth) + '_shared/palette.js';
    const tag = `<script src="${src}" data-${MARK}></script>`;
    html = html.includes('</body>') ? html.replace(/<\/body>/i, tag + '\n</body>') : html + '\n' + tag;
    fs.writeFileSync(p, html, 'utf8');
    injected++;
  }
}
walk(ROOT);
console.log({ injected, skipped, failed });

