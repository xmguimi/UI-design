import fs from 'fs';
import path from 'path';

const root = 'C:/Users/Administrator/Doubao/chats/2026-12-14/new-chat-1/dawnui';
const srcDir = path.join(root, 'src18/components');
const site = path.join(root, 'UI component library/18');
const demosDir = path.join(site, 'demos');
const compDir = path.join(site, 'components');
fs.mkdirSync(demosDir, { recursive: true });
fs.mkdirSync(compDir, { recursive: true });
fs.mkdirSync(path.join(site, 'build'), { recursive: true });

const CN = JSON.parse(fs.readFileSync(path.join(root, 'tools/desc-18.json'), 'utf8'));
const slugs = fs.readdirSync(srcDir).filter((f) => f.endsWith('.tsx')).map((f) => f.replace(/\.tsx$/, '')).sort();

const items = [];
for (const slug of slugs) {
  const src = fs.readFileSync(path.join(srcDir, slug + '.tsx'), 'utf8');
  const m = src.match(/export\s+default\s+(?:function\s+)?([A-Za-z0-9_]+)/) || src.match(/export\s+(?:function|const)\s+([A-Za-z0-9_]+)/);
  const name = m ? m[1] : null;
  if (!name) { console.log('no export', slug); continue; }
  fs.writeFileSync(path.join(compDir, slug + '.tsx'), src, 'utf8');
  fs.writeFileSync(path.join(demosDir, slug + '.tsx'), `export { ${name} as Demo } from "../components/${slug}";\n`, 'utf8');
  const cn = CN[slug] || {};
  items.push({
    key: slug,
    name,
    compCn: cn.cn || slug,
    descCn: cn.d || '',
    cat: cn.cat || '交互组件',
    catCn: cn.cat || '交互组件',
    comp: 'transitions',
    compSrc: src,
    src: `// Transitions.dev — ${slug}\n// 官方 React 版（自带样式注入，无需额外 CSS）\n// 用法：\n//   import { ${name} } from "./components/${slug}";\n//   <${name} />\n\n${src}`,
    file: 'components/' + slug + '.tsx',
  });
}

const cats = [...new Set(items.map((i) => i.cat))].map((c) => ({ key: c, cn: c }));
fs.writeFileSync(path.join(site, 'build/gallery.json'), JSON.stringify({ cats, items }, null, 1), 'utf8');
console.log('items:', items.length, 'cats:', cats.length);
