import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const exDir = path.join(root, 'src03/examples');
const siteDir = path.join(root, 'UI component library/03');
const buildDir = path.join(siteDir, 'build');
fs.mkdirSync(buildDir, { recursive: true });

const fileIds = fs.readdirSync(exDir).filter((f) => f.endsWith('.tsx')).map((f) => f.replace(/\.tsx$/, '')).sort();

// 分类：按文件名前缀
const CAT = [
  ['AnimatePresence', 'AnimatePresence', '出入场'],
  ['Animation', 'Animation', '基础动画'],
  ['Drag', 'Drag', '拖拽手势'],
  ['Events', 'Events', '事件与手势'],
  ['Benchmark', 'Benchmark', '性能对比'],
  ['variants', 'Variants', '变体'],
  ['use', 'Hooks', '动画钩子'],
  ['Layout', 'Layout', '布局动画'],
  ['Scroll', 'Scroll', '滚动动画'],
  ['SVG', 'SVG', 'SVG 路径'],
];
function catOf(id) {
  const hit = CAT.find((c) => id.toLowerCase().startsWith(c[0].toLowerCase()));
  return hit ? { cat: hit[1], catCn: hit[2] } : { cat: 'Other', catCn: '其他' };
}

const descFile = path.join(root, 'tools/desc-03.json');
const CN = fs.existsSync(descFile) ? JSON.parse(fs.readFileSync(descFile, 'utf8')) : {};

const items = [];
const code = {};
for (const id of fileIds) {
  const src = fs.readFileSync(path.join(exDir, id + '.tsx'), 'utf8');
  const c = catOf(id);
  const cn = CN[id] || {};
  code[id] = src;
  items.push({
    key: id,
    name: id,
    compCn: cn.cn || id,
    descCn: cn.d || '',
    cat: c.cat,
    catCn: c.catCn,
    comp: 'motion',
    file: 'examples/' + id + '.tsx',
    src: src,
  });
}

// 入口：为每个示例生成包装模块
const demosDir = path.join(siteDir, 'demos');
fs.mkdirSync(demosDir, { recursive: true });
const imports = [];
const map = [];
for (const it of items) {
  const id = it.key;
  const src = code[id];
  // 找导出组件名
  let name = 'App';
  if (!new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`).test(src)) {
    const m = src.match(/export\s+default\s+(?:function\s+)?([A-Z][A-Za-z0-9_]*)/) || src.match(/export\s+(?:const|function)\s+([A-Z][A-Za-z0-9_]*)/);
    name = m ? m[1] : null;
  }
  if (!name) { it.broken = 'no export'; continue; }
  const rel = path.relative(demosDir, path.join(exDir, id)).replace(/\\/g, '/');
  const f = path.join(demosDir, id + '.tsx');
  fs.writeFileSync(f, `export { ${name} as Demo } from "${rel}";\n`, 'utf8');
  imports.push(`import { Demo as D${map.length} } from "../demos/${id}";`);
  map.push([id, `D${map.length}`]);
}

const entry = `import React from "react";
import { createRoot } from "react-dom/client";
${imports.join('\n')}

const MAP = { ${map.map(([k, v]) => `${JSON.stringify(k)}: ${v}`).join(', ')} };

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: String(e && e.message || e) }; }
  render() {
    if (this.state.err) return React.createElement("div", { style: { color: "#888", fontSize: 13, padding: 24, textAlign: "center" } }, "该示例需要交互或外部数据才能展示：" + this.state.err);
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get("c");
const C = MAP[key] || MAP[${JSON.stringify(items[0] && items[0].key)}];
createRoot(document.getElementById("root")).render(
  React.createElement(Boundary, null, C ? React.createElement(C) : null)
);
`;
fs.writeFileSync(path.join(siteDir, 'build/entry.gen.tsx'), entry, 'utf8');

const cats = [...new Set(items.map((i) => i.cat))].map((k) => ({ key: k, cn: items.find((i) => i.cat === k).catCn }));
fs.writeFileSync(path.join(buildDir, 'gallery.json'), JSON.stringify({ cats, items }, null, 1), 'utf8');
console.log('items:', items.length, 'cats:', cats.length);
