import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/23');
const compDir = path.join(site, 'components');
const demoDir = path.join(site, 'demos');
const libDir = path.join(site, 'lib');
fs.mkdirSync(libDir, { recursive: true });
fs.mkdirSync(demoDir, { recursive: true });

// shadcn cn helper (same as official registry component)
fs.writeFileSync(
  path.join(libDir, 'utils.ts'),
  `import { clsx, type ClassValue } from "clsx";\nimport { twMerge } from "tailwind-merge";\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}\n`,
  'utf8'
);

const reg = JSON.parse(fs.readFileSync(path.join(root, 'src23/registry.json'), 'utf8'));
const saved = JSON.parse(fs.readFileSync(path.join(root, 'src23/saved.json'), 'utf8'));

const files = fs.readdirSync(compDir).filter((f) => f.endsWith('.tsx'));
const byBase = new Map();
for (const f of files) byBase.set(f.replace(/\.tsx$/, ''), path.join(compDir, f));

function pickExport(src) {
  const def = src.match(/export\s+default\s+([A-Z][A-Za-z0-9_]*)/);
  if (def) return { name: def[1], def: true };
  const named = [...src.matchAll(/export\s+function\s+([A-Z][A-Za-z0-9_]*)/g)].map((m) => m[1]);
  if (named.length) return { name: named[0], def: false };
  const fn = src.match(/export\s+const\s+([A-Z][A-Za-z0-9_]*)/);
  if (fn) return { name: fn[1], def: false };
  return null;
}

const items = [];
const skipped = [];
for (const it of reg.items) {
  const base = saved.find((s) => s.name === it.name)?.base || it.name;
  const file = byBase.get(base) || byBase.get(it.name);
  if (!file) { skipped.push(it.name); continue; }
  const src = fs.readFileSync(file, 'utf8');
  const ex = pickExport(src);
  if (!ex) { skipped.push(it.name + '(no export)'); continue; }
  const key = base;
  const imp = ex.def
    ? `import Comp from "../components/${base}.tsx";`
    : `import { ${ex.name} as Comp } from "../components/${base}.tsx";`;
  const demo = `import React from "react";
${imp}

export function Demo() {
  return (
    <div className="w-full">
      <Comp>示例内容</Comp>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(demoDir, key + '.tsx'), demo, 'utf8');
  items.push({
    key,
    title: it.title || base,
    type: it.type,
    descEn: it.description || '',
    author: it.author || '',
    deps: it.dependencies || [],
    file: saved.find((s) => s.name === it.name)?.file || '',
    src,
  });
}

fs.writeFileSync(path.join(root, 'src23/meta.json'), JSON.stringify(items.map(({ src, ...r }) => r), null, 1), 'utf8');
fs.writeFileSync(path.join(root, 'src23/srcs.json'), JSON.stringify(Object.fromEntries(items.map((i) => [i.key, i.src])), null, 1), 'utf8');
console.log('items:', items.length, 'skipped:', skipped.join(', '));
