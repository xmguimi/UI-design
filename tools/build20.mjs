// 20 · Pixel Perfect UI — esbuild 打包 + 画廊数据
import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const site = path.join(root, 'UI component library/20');
const b20 = path.join(root, 'build20');
const esbuild = (await import('file:///' + b20.replace(/\\/g, '/') + '/node_modules/esbuild/lib/main.js')).default;

const meta = JSON.parse(fs.readFileSync(path.join(root, 'src20/meta.json'), 'utf8'));
const descsPath = path.join(root, 'tools/desc-20.json');
const descs = fs.existsSync(descsPath) ? JSON.parse(fs.readFileSync(descsPath, 'utf8')) : {};
const srcs = JSON.parse(fs.readFileSync(path.join(root, 'src20/srcs.json'), 'utf8'));

const utilTs = path.join(site, 'lib/utils.ts');
const compsDir = path.join(site, 'components');

const alias = {
  plugins: [{
    name: 'alias',
    setup(b) {
      b.onResolve({ filter: /^@\/lib\/utils$/ }, () => ({ path: utilTs }));
      b.onResolve({ filter: /^@\/components\/ui\/(.+)$/ }, (a) => {
        const name = a.path.replace('@/components/ui/', '');
        for (const c of [path.join(compsDir, name + '.tsx'), path.join(compsDir, name, 'index.tsx')]) {
          if (fs.existsSync(c)) return { path: c };
        }
        return { errors: [{ text: 'missing ' + a.path }] };
      });
      b.onResolve({ filter: /^@\/components\/(.+)$/ }, (a) => {
        const name = a.path.replace('@/components/', '');
        for (const c of [path.join(compsDir, name + '.tsx'), path.join(compsDir, name, 'index.tsx')]) {
          if (fs.existsSync(c)) return { path: c };
        }
        return { errors: [{ text: 'missing ' + a.path }] };
      });
    },
  }],
};

function writeEntry(list) {
  const imports = list.map((k, i) => `import { Demo as D${i} } from "../demos/${k}";`).join('\n');
  const map = list.map((k, i) => `"${k}": D${i}`).join(', ');
  return `import React from "react";
import { createRoot } from "react-dom/client";
${imports}

const MAP = { ${map} };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String((e && e.message) || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#8b8b93", fontSize: 13, padding: 24, textAlign: "center", lineHeight: 1.6 } }, "该示例需交互或外部资源才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP["${list[0]}"];
createRoot(document.getElementById("root")).render(React.createElement(Boundary, null, C ? React.createElement(C) : null));
`;
}

let alive = meta.map((m) => m.base).filter((b) => fs.existsSync(path.join(site, 'demos', b + '.tsx')));
const excluded = [];
for (let round = 0; round < 25 && alive.length; round++) {
  fs.writeFileSync(path.join(site, 'build/entry.gen.tsx'), writeEntry(alive), 'utf8');
  try {
    await esbuild.build({
      ...alias,
      entryPoints: [path.join(site, 'build/entry.gen.tsx')],
      bundle: true,
      format: 'iife',
      outfile: path.join(site, 'dist/app.js'),
      jsx: 'automatic',
      loader: { '.tsx': 'tsx', '.ts': 'ts' },
      nodePaths: [path.join(b20, 'node_modules')],
      define: { 'process.env.NODE_ENV': '"production"' },
      logLevel: 'silent',
      minify: true,
      absWorkingDir: b20,
    });
    console.log('build ok, alive', alive.length);
    break;
  } catch (e) {
    const msgs = (e.errors || []).map((x) => (x.location ? x.location.file : '') + ' :: ' + x.text);
    const bad = new Set();
    for (const m of msgs) {
      const fm = m.match(/demos[\\/]([^\\/]+)\.tsx/);
      const cm = m.match(/components[\\/]([^\\/]+)\.tsx/);
      if (fm) bad.add(fm[1]);
      else if (cm) bad.add(cm[1]);
    }
    if (!bad.size) { console.log('BUILD FAIL (no culprit):', msgs.slice(0, 5).join(' | ')); break; }
    for (const b of bad) { alive = alive.filter((k) => k !== b); excluded.push(b + ' :: ' + msgs.join(' | ').slice(0, 160)); }
    console.log('round', round, 'dropped', [...bad].join(','));
  }
}

fs.writeFileSync(path.join(site, 'build/alive.json'), JSON.stringify(alive, null, 1), 'utf8');
fs.writeFileSync(path.join(site, 'build/excluded.json'), JSON.stringify(excluded, null, 1), 'utf8');

const cats = [];
const items = [];
const seenKey = new Set();
for (const m of meta) {
  if (!alive.includes(m.base)) continue;
  if (seenKey.has(m.key)) continue;
  seenKey.add(m.key);
  const raw = descs[m.key];
  const d = Array.isArray(raw) ? { cn: raw[0], desc: raw[1], cat: raw[2] } : (raw || {});
  const catCn = d.cat || '组件';
  if (!cats.find((c) => c.key === catCn)) cats.push({ key: catCn, cn: catCn });
  items.push({
    key: m.key,
    name: m.title,
    compCn: d.cn || m.title,
    descCn: d.desc || m.descEn,
    cat: catCn,
    catCn,
    comp: 'pixelperfect',
    file: 'components/' + m.base + '.tsx',
    src: '// Pixel Perfect UI — ' + m.key + '\n// 官方注册表源码\n// 安装：npx shadcn@latest add https://www.pixel-perfect.space/r/' + m.key + '.json\n\n' + (srcs[m.key] || ''),
  });
}
fs.writeFileSync(path.join(site, 'build/gallery.json'), JSON.stringify({ cats, items }, null, 1), 'utf8');
console.log('gallery items', items.length, 'cats', cats.length);


