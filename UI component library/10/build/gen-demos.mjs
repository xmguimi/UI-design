import fs from 'node:fs';
import path from 'node:path';

const W = 'C:/Users/Administrator/AppData/Local/Doubao/User Data/Default/.doubao/agent_mode/workspace/.sessions/38459956009240834/agents/m_0cwreRWIUqf';
const SRC = W + '/src10';
const DEMO = SRC + '/demos';
fs.mkdirSync(DEMO, { recursive: true });

const cats = fs.readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'code' && d.name !== 'demos').map((d) => d.name);

// 组件索引：Cat/Name/Name.tsx
const index = new Map(); // `${cat}/${name}` -> rel path from src10
for (const cat of cats) {
  const dir = path.join(SRC, cat);
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    for (const f of ['tsx', 'ts']) {
      const p = path.join(dir, e.name, e.name + '.' + f);
      if (fs.existsSync(p)) { index.set(cat + '/' + e.name, cat + '/' + e.name + '/' + e.name); break; }
    }
  }
}

const readUsage = (file) => {
  const txt = fs.readFileSync(file, 'utf8');
  const key = txt.indexOf('usage:');
  if (key < 0) return null;
  const start = txt.indexOf('`', key);
  if (start < 0) return null;
  let i = start + 1;
  let out = '';
  while (i < txt.length) {
    const ch = txt[i];
    if (ch === '\\') { out += ch + (txt[i + 1] || ''); i += 2; continue; }
    if (ch === '`') break;
    out += ch; i++;
  }
  return out;
};

const stripImports = (s) => s.split('\n').filter((l) => !/^\s*import\s/.test(l)).join('\n');

const demos = [];
let skipped = [];

function makeDemo(cat, name, usage) {
  let body = stripImports(usage).replace(/^\s*export default\s+.*$/gm, '');
  const lines = body.split('\n');
  let jsxAt = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^<[A-Za-z]/.test(lines[i])) { jsxAt = i; break; }
  }
  const tags = [...new Set((body.match(/<([A-Z][A-Za-z0-9]*)/g) || []).map((t) => t.slice(1)))];
  if (!tags.length) return null;
  const imports = [];
  for (const t of tags) {
    let rel = index.get(cat + '/' + t);
    if (!rel) {
      // 在同类里按名字找
      for (const [k, v] of index) if (k.endsWith('/' + t)) { rel = v; break; }
    }
    if (!rel) return null;
    imports.push(`import ${t} from '../${rel}';`);
  }
  const head = `import React, { useState, useRef, useEffect, useMemo, useCallback, useLayoutEffect, useContext, createContext } from 'react';\n` + imports.join('\n') + '\n';
  let fn;
  if (jsxAt >= 0) {
    const stmts = lines.slice(0, jsxAt).join('\n');
    const jsx = lines.slice(jsxAt).join('\n');
    fn = `export default function Demo() {\n${stmts}\nreturn (<>\n${jsx}\n</>);\n}\n`;
  } else {
    fn = `export default function Demo() {\n${body}\nreturn null;\n}\n`;
  }
  const file = `${cat}__${name}.tsx`;
  fs.writeFileSync(path.join(DEMO, file), head + fn);
  return { key: cat + '/' + name, file, code: usage.trim() };
}

for (const cat of cats) {
  const dir = path.join(SRC, 'code', cat);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js')) continue;
    const usage = readUsage(path.join(dir, f));
    const base = f.replace(/Code\.js$/, '').replace(/\.js$/, '');
    if (!usage) continue;
    const name = base.charAt(0).toUpperCase() + base.slice(1);
    // 允许为某个组件准备多个示例：code 文件名形如 nameCode2.js 时归到主组件
    const m = base.match(/^(.*?)(\d*)$/);
    const cand = m[1].charAt(0).toUpperCase() + m[1].slice(1);
    const key = index.has(cat + '/' + cand) ? cand : (index.has(cat + '/' + name) ? name : null);
    if (!key) { skipped.push(cat + '/' + f + ' (无同名组件)'); continue; }
    const suffix = m[2] ? '_' + m[2] : '';
    const res = makeDemo(cat, key + suffix, usage);
    if (res) demos.push(res); else skipped.push(cat + '/' + key + ' (解析失败)');
  }
}

// 去重
const seen = new Set();
const uniq = [];
for (const d of demos) { if (seen.has(d.key)) continue; seen.add(d.key); uniq.push(d); }

fs.writeFileSync(path.join(SRC, 'demos.json'), JSON.stringify(uniq.map((d) => ({ key: d.key, file: d.file })), null, 1));
fs.writeFileSync(path.join(SRC, 'skip10.json'), JSON.stringify(skipped, null, 1));

const imports = uniq.map((d, i) => `import D${i} from './demos/${d.file.replace(/\.tsx$/, '')}';`).join('\n');
const map = uniq.map((d, i) => `  ${JSON.stringify(d.key)}: D${i},`).join('\n');

const entry = `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
${imports}

const DEMOS = {
${map}
};

class Boundary extends (await import('react')).Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: e }; }
  componentDidCatch(e) { console.error(e); }
  render() { return this.state.err ? <div style={{padding:16,font:'12px monospace',color:'#b00'}}>ERROR: {String(this.state.err && this.state.err.message || this.state.err)}</div> : this.props.children; }
}

const key = new URLSearchParams(location.search).get('c') || Object.keys(DEMOS)[0];
const C = DEMOS[key];
const root = createRoot(document.getElementById('root'));
if (!C) {
  document.getElementById('root').textContent = '未知示例: ' + key;
} else {
  root.render(<StrictMode><Boundary><C /></Boundary></StrictMode>);
}
`;

fs.writeFileSync(path.join(SRC, 'entry.tsx'), entry);
console.log('demos', uniq.length, 'skipped', skipped.length, 'components', index.size);
console.log('cats', cats.join(','));
