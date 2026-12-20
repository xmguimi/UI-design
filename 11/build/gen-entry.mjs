import fs from 'node:fs';
import path from 'node:path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library/11';
const exDir = path.join(root, 'registry/example');
const skipFile = path.join(root, 'build/skip.json');
const skip = fs.existsSync(skipFile) ? JSON.parse(fs.readFileSync(skipFile, 'utf8')) : [];

const entries = [];
for (const f of fs.readdirSync(exDir).filter((x) => x.endsWith('.tsx')).sort()) {
  if (skip.includes(f)) continue;
  const src = fs.readFileSync(path.join(exDir, f), 'utf8');
  const isDefault = /export\s+default/.test(src);
  const named =
    src.match(/export\s+default\s+function\s+([A-Za-z0-9_]+)/) ||
    src.match(/export\s+function\s+([A-Za-z0-9_]+)/) ||
    src.match(/export\s+const\s+([A-Za-z0-9_]+)\s*[:=]/);
  if (!isDefault && !named) continue;
  const cat = f.replace(/-demo.*$/, '').replace(/\.tsx$/, '');
  entries.push({
    cat,
    file: f,
    key: f.replace(/\.tsx$/, ''),
    name: named ? named[1] : 'default',
    isDefault,
  });
}

const imports = entries
  .map((e, i) =>
    e.isDefault
      ? `import D${i} from '../registry/example/${e.key}';`
      : `import { ${e.name} as D${i} } from '../registry/example/${e.key}';`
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
  if (Comp) {
    createRoot(mount).render(React.createElement(Comp));
  } else {
    createRoot(mount).render(
      React.createElement('div', { style: { font: '13px system-ui', color: '#999' } }, '未知示例：' + key)
    );
  }
}
`;

fs.writeFileSync(path.join(root, 'build/entry.tsx'), code, 'utf8');
fs.writeFileSync(
  path.join(root, 'build/demos.json'),
  JSON.stringify(entries.map(({ key, cat }) => ({ key, cat })), null, 2),
  'utf8'
);
console.log('demos: ' + entries.length + ' across ' + new Set(entries.map((e) => e.cat)).size + ' components');
