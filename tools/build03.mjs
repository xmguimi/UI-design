import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const siteDir = path.join(root, 'UI component library/03');
const esbuild = await import('file:///' + path.join(root, 'build03/node_modules/esbuild/lib/main.js').replace(/\\/g, '/'));

const gal = JSON.parse(fs.readFileSync(path.join(siteDir, 'build/gallery.json'), 'utf8'));
const entryFile = path.join(siteDir, 'build/entry.gen.tsx');
const outFile = path.join(siteDir, 'dist/app.js');
fs.mkdirSync(path.dirname(outFile), { recursive: true });

const allKeys = gal.items.filter((i) => fs.existsSync(path.join(siteDir, 'demos', i.key + '.tsx'))).map((i) => i.key);

function writeEntry(keys) {
  const imports = keys.map((k, i) => `import { Demo as D${i} } from "../demos/${k}";`);
  const map = keys.map((k, i) => `${JSON.stringify(k)}: D${i}`);
  return `import React from "react";
import { createRoot } from "react-dom/client";
${imports.join('\n')}

const MAP = { ${map.join(', ')} };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String((e && e.message) || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#8b8b93", fontSize: 13, padding: 24, textAlign: "center", lineHeight: 1.6 } }, "该示例需交互或外部资源才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP[${JSON.stringify(keys[0])}];
createRoot(document.getElementById("root")).render(
  React.createElement(Boundary, null, C ? React.createElement(C) : null)
);
`;
}

let keys = [...allKeys];
const gone = new Set();
const errors = [];
let ok = false;
for (let round = 0; round < 80 && !ok; round++) {
  fs.writeFileSync(entryFile, writeEntry(keys), 'utf8');
  try {
    await esbuild.build({
      entryPoints: [entryFile],
      bundle: true,
      outfile: outFile,
      minify: true,
      format: 'iife',
      target: ['chrome100'],
      loader: { '.tsx': 'tsx', '.ts': 'ts', '.jsx': 'jsx' },
      jsx: 'automatic',
      nodePaths: [path.join(root, 'build03/node_modules')],
      define: { 'process.env.NODE_ENV': '"production"' },
      logLevel: 'silent',
    });
    ok = true;
  } catch (e) {
    const msg = (e && e.message) || String(e);
    const hits = [...msg.matchAll(/(?:examples|demos)[\\/]([A-Za-z0-9_.-]+?)\.tsx/g)].map((m) => m[1]).filter((k) => keys.includes(k));
    const bad = [...new Set(hits)].slice(0, 1);
    if (!bad.length) { console.error('UNMAPPED:\n' + msg.slice(0, 800)); break; }
    gone.add(bad[0]);
    errors.push({ key: bad[0], err: msg.split('\n').slice(0, 3).join('\n') });
    keys = keys.filter((k) => !gone.has(k));
    console.log('drop', bad[0]);
  }
}

fs.writeFileSync(path.join(siteDir, 'build/alive.json'), JSON.stringify(keys), 'utf8');
fs.writeFileSync(path.join(siteDir, 'build/excluded.json'), JSON.stringify(errors, null, 1), 'utf8');
console.log('ok:', ok, 'alive:', keys.length, 'excluded:', errors.length, 'bundle:', (fs.statSync(outFile).size / 1024).toFixed(0) + 'KB');
