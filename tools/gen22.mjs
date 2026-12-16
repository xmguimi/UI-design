// 为 Lightswind(22) 生成可运行 demo、gallery.json 与 entry
// node tools/gen22.mjs
import fs from 'node:fs';
import path from 'node:path';

const LIB = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui/UI component library';
const id = '22';
const root = path.join(LIB, id);
const uiDir = path.join(root, 'components', 'ui');
const demoDir = path.join(root, 'demos');
const buildDir = path.join(root, 'build');
fs.mkdirSync(demoDir, { recursive: true });
fs.mkdirSync(buildDir, { recursive: true });

const CN = fs.existsSync(path.join('tools', 'desc-22.json'))
  ? JSON.parse(fs.readFileSync(path.join('tools', 'desc-22.json'), 'utf8'))
  : {};

// 分类：按 registry.json 的 meta.category
const registry = JSON.parse(fs.readFileSync('src22/registry.json'.replace(/^/, ''), 'utf8'));
const catOf = new Map();
for (const it of registry.items) catOf.set(it.name, (it.meta && it.meta.category) || 'ui');
const CAT_CN = {
  ui: '基础 UI', '3d': '3D 与立体', background: '背景与图案', animation: '动画与动效',
  blocks: '页面区块', text: '文字效果', charts: '图表', forms: '表单', navigation: '导航',
  feedback: '反馈提示', media: '媒体', layout: '布局', cards: '卡片', data: '数据展示',
  effects: '视觉效果', button: '按钮', interactive: '交互', cursor: '光标',
  form: '表单', components: '组件', utility: '工具', effect: '视觉效果'
};

const files = fs.readdirSync(uiDir).filter((f) => f.endsWith('.tsx')).sort();
const items = [];
const demos = [];

for (const f of files) {
  const base = f.replace(/\.tsx$/, '');
  const src = fs.readFileSync(path.join(uiDir, f), 'utf8');
  // 找导出的组件名
  const names = [];
  const re = /export\s+(?:default\s+)?(?:function|const|class)\s+([A-Z][A-Za-z0-9_]*)/g;
  let m;
  while ((m = re.exec(src))) names.push(m[1]);
  const re2 = /export\s*\{([^}]+)\}/g;
  while ((m = re2.exec(src))) {
    m[1].split(',').forEach((s) => {
      const n = s.trim().split(/\s+as\s+/).pop().trim();
      if (/^[A-Z][A-Za-z0-9_]*$/.test(n) && !names.includes(n)) names.push(n);
    });
  }
  if (!names.length) {
    // 退路：匿名默认导出，按默认导入渲染
    if (/export\s+default/.test(src)) {
      const demoFile0 = path.join(demoDir, base + '.tsx');
      fs.writeFileSync(
        demoFile0,
        `import Comp from '../components/ui/${base}';\n\nexport default function Demo() {\n  return <Comp />;\n}\n`,
        'utf8'
      );
      const cat0 = catOf.get(base) || 'ui';
      const cn0 = CN[base] || {};
      items.push({ cat: cat0, catCn: CAT_CN[cat0] || cat0, key: base, comp: 'lightswind', name: base, compCn: cn0.cn || base, descCn: cn0.d || '', src: '', compSrc: src });
      demos.push({ key: base, exp: 'default', file: base });
      continue;
    }
    console.log('skip (no export): ' + base);
    continue;
  }
  const main = names[0];
  const demoFile = path.join(demoDir, base + '.tsx');
  fs.writeFileSync(
    demoFile,
    `import { ${main} } from '../components/ui/${base}';\n\nexport default function Demo() {\n  return <${main} />;\n}\n`,
    'utf8'
  );
  const cat = catOf.get(base) || 'ui';
  const cn = CN[base] || {};
  items.push({
    cat,
    catCn: CAT_CN[cat] || cat,
    key: base,
    comp: 'lightswind',
    name: base,
    compCn: cn.cn || base,
    descCn: cn.d || '',
    src: '',
    compSrc: src
  });
  demos.push({ key: base, exp: main, file: base });
}

const cats = [...new Set(items.map((i) => i.cat))].map((k) => ({ key: k, cn: CAT_CN[k] || k }));
fs.writeFileSync(
  path.join(buildDir, 'gallery.json'),
  JSON.stringify({
    note: `共 ${items.length} 个 Lightswind UI 组件，源码取自官方 registry（${files.length} 个 tsx），预览为组件无参数默认渲染。`,
    cats,
    items
  }, null, 1),
  'utf8'
);
fs.writeFileSync(path.join(buildDir, 'demos.json'), JSON.stringify(demos, null, 1), 'utf8');

const entry = `import React from 'react';
import { createRoot } from 'react-dom/client';
${demos.map((d, i) => `import D${i} from '../demos/${d.file}';`).join('\n')}

const MAP = {
${demos.map((d, i) => `  ${JSON.stringify(d.key)}: D${i},`).join('\n')}
};

class Boundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) {
      return React.createElement('div', { style: { font: '13px/1.7 -apple-system, sans-serif', color: '#666', maxWidth: 420, textAlign: 'center' } },
        React.createElement('div', { style: { fontWeight: 600, marginBottom: 6, color: '#111' } }, '该组件需要传入参数才能展示'),
        React.createElement('div', null, String(this.state.err && this.state.err.message || this.state.err).slice(0, 300)));
    }
    return this.props.children;
  }
}

const key = new URLSearchParams(location.search).get('c') || ${JSON.stringify(demos[0] && demos[0].key)};
const Cmp = MAP[key];
const root = createRoot(document.getElementById('root'));
root.render(React.createElement(Boundary, null, Cmp ? React.createElement(Cmp) : React.createElement('div', null, 'unknown demo: ' + key)));
`;
fs.writeFileSync(path.join(buildDir, 'entry.gen.tsx'), entry, 'utf8');
console.log('items:', items.length, 'cats:', cats.length);

