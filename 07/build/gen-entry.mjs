import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const demosDir = path.join(root, 'demos');

const entries = [];
for (const dir of fs.readdirSync(demosDir).sort()) {
  const full = path.join(demosDir, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.tsx')).sort()) {
    const src = fs.readFileSync(path.join(full, f), 'utf8');
    const named =
      src.match(/export\s+function\s+([A-Za-z0-9_]+)/) ||
      src.match(/export\s+const\s+([A-Za-z0-9_]+)\s*[:=]/) ||
      src.match(/export\s+default\s+function\s+([A-Za-z0-9_]+)/);
    const isDefault = !src.match(/export\s+(function|const)\s+[A-Za-z0-9_]+/) && /export\s+default/.test(src);
    if (!named && !isDefault) continue;
    entries.push({
      cat: dir,
      file: f,
      key: dir + '/' + f.replace(/\.tsx$/, ''),
      name: named ? named[1] : 'default',
      default: isDefault,
    });
  }
}

const imports = entries
  .map((e, i) =>
    e.default
      ? `import D${i} from '../demos/${e.cat}/${e.file.replace(/\.tsx$/, '')}';`
      : `import { ${e.name} as D${i} } from '../demos/${e.cat}/${e.file.replace(/\.tsx$/, '')}';`
  )
  .join('\n');
const regs = entries.map((e, i) => `  ${JSON.stringify(e.key)}: D${i},`).join('\n');

const code = `import React from 'react';
import { createRoot } from 'react-dom/client';
${imports}

const DEMOS: Record<string, React.ComponentType<any>> = {
${regs}
};

(window as any).__DEMOS = DEMOS;
(window as any).__DEMO_KEYS = Object.keys(DEMOS);

const mount = document.getElementById('root');
const key = new URLSearchParams(location.search).get('c');
if (mount) {
  const Comp = key ? DEMOS[key] : null;
  document.body.style.display = 'flex';
  document.body.style.alignItems = 'center';
  document.body.style.justifyContent = 'center';
  if (Comp) {
    createRoot(mount).render(React.createElement(Comp));
  } else {
    createRoot(mount).render(
      React.createElement('div', { className: 'text-sm text-neutral-400' }, '未知示例：' + key)
    );
  }
}
`;

fs.writeFileSync(path.join(root, 'build', 'entry.tsx'), code, 'utf8');
fs.writeFileSync(path.join(root, 'build', 'demos.json'), JSON.stringify(entries, null, 2), 'utf8');
console.log('demos: ' + entries.length + ' across ' + new Set(entries.map((e) => e.cat)).size + ' components');
