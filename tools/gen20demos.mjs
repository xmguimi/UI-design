// 20 · Pixel Perfect UI — 生成 demo 包装
import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/20');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'src20/meta.json'), 'utf8'));

const SKIP = /three|pixi|lil-gui/;
let made = 0;
const skipped = [];
for (const m of meta) {
  const comp = path.join(site, 'components', m.base + '.tsx');
  if (!fs.existsSync(comp)) { skipped.push(m.key + ' (no file)'); continue; }
  const src = fs.readFileSync(comp, 'utf8');
  if (SKIP.test(src)) { skipped.push(m.key + ' (3d)'); continue; }
  const demo = `import React from "react";
import * as M from "../components/${m.base}";

const mod: any = M as any;
const key = Object.keys(mod).find((k) => /^[A-Z]/.test(k));
const C: any = mod.default || (key ? mod[key] : null);

export function Demo() {
  if (!C) return null;
  return <C />;
}
`;
  fs.writeFileSync(path.join(site, 'demos', m.base + '.tsx'), demo, 'utf8');
  made++;
}
fs.writeFileSync(path.join(root, 'src20/demos.json'), JSON.stringify({ made, skipped }, null, 1));
console.log('demos', made, 'skipped', skipped.length);
